#!/usr/bin/env node
/**
 * Resolve a type path in a library's shipped declaration file with the TypeScript checker.
 *
 *   node catalog/scripts/matrix-resolve.mjs <pkgs dir> <file under node_modules> <Type.member.member[=literal]>
 *
 * "XYChartConfig.showLegend" in mermaid/dist/config.type.d.ts resolves to the declaration of
 * showLegend, wherever it is declared (the interface itself, a base interface, another file).
 * The root may be an interface, type alias, class, namespace, or a declared const or function;
 * for a component (a const or function taking props) the path continues into its first
 * parameter. Unions and arrays are transparent. With =literal, the member's type must
 * include that string literal.
 *
 * A path that resolves here is what the matrix calls dts-path. Only declaration files are
 * read; no package code runs.
 */
import { existsSync, readFileSync, realpathSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const programs = new Map();

function programFor(abs) {
  let entry = programs.get(abs);
  if (!entry) {
    const program = ts.createProgram([abs], { noEmit: true, skipLibCheck: true, types: [], allowJs: false, strict: false, moduleResolution: ts.ModuleResolutionKind.Bundler, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ESNext, jsx: ts.JsxEmit.Preserve });
    entry = { program, checker: program.getTypeChecker(), source: program.getSourceFile(abs) };
    // A program for a large declaration file holds hundreds of megabytes. Keep only the most recent few.
    if (programs.size >= 4) programs.delete(programs.keys().next().value);
    programs.set(abs, entry);
  }
  return entry;
}

function unalias(checker, symbol) {
  return symbol && symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
}

function findRoot(checker, source, name) {
  const module = checker.getSymbolAtLocation(source);
  const exported = module ? checker.getExportsOfModule(module).find((symbol) => symbol.name === name) : null;
  if (exported) return unalias(checker, exported);
  const scoped = checker.getSymbolsInScope(source, ts.SymbolFlags.Type | ts.SymbolFlags.Value | ts.SymbolFlags.Namespace | ts.SymbolFlags.Alias).find((symbol) => symbol.name === name);
  return unalias(checker, scoped) ?? null;
}

/** The types a path may continue into from a symbol: its own type, and for a component its props. */
function typesOf(checker, symbol, source) {
  const out = [];
  if (symbol.flags & (ts.SymbolFlags.Interface | ts.SymbolFlags.Class | ts.SymbolFlags.TypeAlias | ts.SymbolFlags.Enum)) out.push(checker.getDeclaredTypeOfSymbol(symbol));
  if (symbol.flags & (ts.SymbolFlags.Value | ts.SymbolFlags.Property | ts.SymbolFlags.Method)) {
    const type = checker.getTypeOfSymbolAtLocation(symbol, source);
    out.push(type);
    for (const signature of [...type.getCallSignatures(), ...type.getConstructSignatures()]) {
      const first = signature.getParameters()[0];
      if (first) out.push(checker.getTypeOfSymbolAtLocation(first, source));
    }
  }
  return out;
}

function expand(checker, type, seen = new Set()) {
  if (!type || seen.has(type)) return [];
  seen.add(type);
  const base = checker.getNonNullableType(type);
  if (base.isUnionOrIntersection()) return base.types.flatMap((part) => expand(checker, part, seen));
  const out = [checker.getApparentType(base)];
  if (checker.isArrayType(base) || checker.isTupleType(base)) for (const arg of checker.getTypeArguments(base)) out.push(...expand(checker, arg, seen));
  return out;
}

function member(checker, symbol, source, name) {
  if (symbol.flags & (ts.SymbolFlags.Module | ts.SymbolFlags.Namespace)) {
    const found = checker.getExportsOfModule(symbol).find((item) => item.name === name);
    if (found) return unalias(checker, found);
  }
  for (const type of typesOf(checker, symbol, source).flatMap((item) => expand(checker, item))) {
    const found = checker.getPropertyOfType(type, name);
    if (found) return found;
  }
  return null;
}

function hasLiteral(checker, symbol, source, literal) {
  const walk = (type, depth = 0) => {
    if (!type || depth > 4) return false;
    if (type.isStringLiteral() && type.value === literal) return true;
    if (type.isNumberLiteral() && String(type.value) === literal) return true;
    if (type.isUnionOrIntersection()) return type.types.some((part) => walk(part, depth + 1));
    if (checker.isArrayType(type)) return checker.getTypeArguments(type).some((part) => walk(part, depth + 1));
    return false;
  };
  return typesOf(checker, symbol, source).some((type) => walk(checker.getNonNullableType(type)));
}

/**
 * Returns { file, line, text } for the declaration the path resolves to (file relative to
 * node_modules), or { error } saying which segment did not resolve.
 */
export function resolveTypePath(nodeModulesDir, file, path) {
  // Work on real paths: a temp directory is often a symlink (macOS /var -> /private/var), and
  // the compiler reports real file names for resolved imports.
  const nodeModules = existsSync(nodeModulesDir) ? realpathSync(nodeModulesDir) : nodeModulesDir;
  const abs = join(nodeModules, file);
  const { checker, source } = programFor(abs);
  if (!source) return { error: `cannot read ${file}` };
  const eq = path.indexOf("=");
  const literal = eq >= 0 ? path.slice(eq + 1) : null;
  const segments = (eq >= 0 ? path.slice(0, eq) : path).split(".").filter(Boolean);
  let symbol = findRoot(checker, source, segments[0]);
  if (!symbol) return { error: `no type or value named ${segments[0]} in ${file}` };
  for (const name of segments.slice(1)) {
    const next = member(checker, symbol, source, name);
    if (!next) return { error: `${name} is not a member of ${symbol.name}` };
    symbol = next;
  }
  if (literal !== null && !hasLiteral(checker, symbol, source, literal)) return { error: `${symbol.name} does not accept the literal ${literal}` };
  const declaration = symbol.declarations?.[0];
  if (!declaration) return { error: `${symbol.name} has no declaration` };
  const where = declaration.getSourceFile();
  const node = ts.getNameOfDeclaration(declaration) ?? declaration;
  const line = where.getLineAndCharacterOfPosition(node.getStart(where)).line + 1;
  const rel = relative(nodeModules, existsSync(where.fileName) ? realpathSync(where.fileName) : where.fileName).split(sep).join("/");
  if (rel.startsWith("..")) return { error: `${path} resolves outside the install (${where.fileName})` };
  return { file: rel, line, text: where.text.split("\n")[line - 1].trim() };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const [pkgs, file, path] = process.argv.slice(2);
  if (!path) {
    console.error(readFileSync(fileURLToPath(import.meta.url), "utf8").split("*/")[0]);
    process.exit(2);
  }
  const result = resolveTypePath(join(pkgs, "node_modules"), file, path);
  console.log(result.error ? `NOT RESOLVED: ${result.error}` : `${result.file}:${result.line}: ${result.text}`);
  process.exit(result.error ? 1 : 0);
}
