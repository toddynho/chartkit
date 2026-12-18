#!/usr/bin/env node
/**
 * Re-check the rival-library cells of catalog/data/matrix/matrix.json against
 * the latest npm release of each library.
 *
 *   node catalog/scripts/matrix-verify.mjs            report only
 *   node catalog/scripts/matrix-verify.mjs --check    exit 1 when the matrix disagrees
 *   node catalog/scripts/matrix-verify.mjs --fix      rewrite versions, dates and pointers
 *
 * Options: --pkgs <dir> reuse an install, --keep keep the temp install,
 * --offline skip the npm registry and doc URL checks, --report <file>,
 * --date YYYY-MM-DD (the checked date written by --fix; default today),
 * --no-baseline skip installing the previously recorded releases,
 * --pinned install the versions matrix.json and verify-report.json record instead of @latest,
 * --skip-web do not look up plugin packages on npm or request cited docs URLs (CI uses this,
 * so that a docs site being down does not fail a build).
 *
 * --pinned --check answers "is the committed matrix true of the releases it names?" and
 * does not change when a library ships a new release, so it is the mode to run in CI.
 * Without --pinned the same check also reports every library that has moved on.
 *
 * When a library has a newer release than the one recorded in matrix.json, the
 * recorded release is installed as well (<pkgs>/baseline) and each cited file is
 * diffed against its current version. A pointer on an unchanged line moves with
 * the diff. Only pointers on changed lines fall back to matching by name.
 *
 * What this establishes
 *   - the release that was checked, per library
 *   - that a cited file exists and the cited identifier is on the cited line
 *   - that a "none" cell's absence probe still matches nothing in shipped .d.ts
 *   - that a dts-grep line shows the identifier as a name, not inside a comment
 *     or as a fragment of a longer unrelated name
 *   - that plugin packages exist on npm and doc URLs answer
 *
 * What it does not establish
 *   - that an option does what the feature says. Nothing is rendered or run.
 *   - that a type-checked path still resolves. The original extractor used the
 *     TypeScript checker; this script matches identifiers by text. A dts-path
 *     cell it passes means "the name is still declared there".
 *   - that a probe hit is real support. Hits are candidates for a person.
 *   - anything about ChartKit's own column, which is skipped.
 *
 * Packages are installed with --ignore-scripts into a directory outside the
 * repository and only read as text. No package code is executed.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { PASSING, gradePointer } from "./matrix-grep-grade.mjs";
import { resolveTypePath } from "./matrix-resolve.mjs";

const catalogRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const matrixPath = join(catalogRoot, "data/matrix/matrix.json");

const NIVO = [
  "core", "line", "bar", "stream", "scatterplot", "bump", "marimekko", "pie", "radial-bar", "polar-bar", "radar",
  "bullet", "waffle", "heatmap", "calendar", "treemap", "sunburst", "icicle", "circle-packing", "sankey", "chord",
  "funnel", "network", "tree", "boxplot", "geo", "swarmplot", "scales", "voronoi", "static", "generators", "axes",
  "legends", "polar-axes", "grid", "parallel-coordinates",
].map((name) => `@nivo/${name}`);

/**
 * version: the package whose version is recorded in matrix.libraries[].version.
 * install: packages installed at @latest.
 * roots: package directories, or prefixes ending in "*", whose .d.ts files are the probe corpus.
 * single: the file that legacy "<line>: <snippet>" pointers refer to.
 * extra: packages that pointers may cite but that are not part of the probe corpus.
 */
export const LIBS = {
  chartjs: { version: "chart.js", install: ["chart.js"], roots: ["chart.js"] },
  recharts: { version: "recharts", install: ["recharts", "@types/react"], roots: ["recharts"], extra: ["@types/react"] },
  echarts: { version: "echarts", install: ["echarts"], roots: ["echarts"] },
  highcharts: { version: "highcharts", install: ["highcharts"], roots: ["highcharts"] },
  plotly: { version: "plotly.js-dist-min", install: ["plotly.js-dist-min", "@types/plotly.js"], roots: [], extra: ["@types/plotly.js"], schema: true },
  nivo: { version: "@nivo/core", install: NIVO, roots: ["@nivo/*"] },
  victory: { version: "victory", install: ["victory"], roots: ["victory", "victory-*"] },
  visx: { version: "@visx/visx", install: ["@visx/visx", "@visx/stats", "@types/react"], roots: ["@visx/*"], extra: ["@types/react"] },
  apexcharts: { version: "apexcharts", install: ["apexcharts"], roots: ["apexcharts"] },
  tremor: { version: "@tremor/react", install: ["@tremor/react"], roots: ["@tremor/react"] },
  plot: { version: "@observablehq/plot", install: ["@observablehq/plot"], roots: ["@observablehq/plot"] },
  vegalite: { version: "vega-lite", install: ["vega-lite"], roots: ["vega-lite"], single: "vega-lite/build/vega-lite-schema.json", json: ["vega-lite/build/vega-lite-schema.json"] },
  agcharts: { version: "ag-charts-community", install: ["ag-charts-community", "ag-charts-enterprise", "ag-charts-types"], roots: ["ag-charts-community", "ag-charts-enterprise", "ag-charts-types"], extra: ["ag-charts-core"] },
  amcharts: { version: "@amcharts/amcharts5", install: ["@amcharts/amcharts5"], roots: ["@amcharts/amcharts5"] },
  googlecharts: { version: "@types/google.visualization", install: ["@types/google.visualization"], roots: ["@types/google.visualization"] },
  uplot: { version: "uplot", install: ["uplot"], roots: ["uplot"], single: "uplot/dist/uPlot.d.ts" },
  lightweight: { version: "lightweight-charts", install: ["lightweight-charts"], roots: ["lightweight-charts"], single: "lightweight-charts/dist/typings.d.ts" },
  muix: { version: "@mui/x-charts", install: ["@mui/x-charts", "@mui/x-charts-pro", "@mui/x-charts-premium"], roots: ["@mui/x-charts", "@mui/x-charts-pro", "@mui/x-charts-premium"] },
  mermaid: { version: "mermaid", install: ["mermaid"], roots: ["mermaid"] },
  g2: { version: "@antv/g2", install: ["@antv/g2"], roots: ["@antv/g2"], extra: ["@antv/scale", "@antv/g-lite"] },
};

/** The original extractor's absence probe: the row regex, limited to identifier and literal contexts. */
export function absenceRegex(probe) {
  return `['"\`](?:${probe})['"\`]|(?:^|[\\s{,;])\\w*(?:${probe})\\w*\\??\\s*[:(]|(?:class|interface|type|const|function|enum)\\s+\\w*(?:${probe})`;
}

/** matrix.json is two-space JSON with non-ASCII characters escaped, as the original extract wrote it. */
export function serializeMatrix(matrix) {
  return `${JSON.stringify(matrix, null, 2).replace(/[\u0080-\uffff]/g, (char) => `\\u${char.charCodeAt(0).toString(16).padStart(4, "0")}`)}\n`;
}

function parseArgs(argv) {
  const out = { check: false, fix: false, keep: false, offline: false, pinned: false, baseline: true, pkgs: null, report: join(catalogRoot, "data/matrix/verify-report.json"), date: new Date().toISOString().slice(0, 10) };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--check") out.check = true;
    else if (arg === "--fix") out.fix = true;
    else if (arg === "--keep") out.keep = true;
    else if (arg === "--offline") out.offline = true;
    else if (arg === "--no-baseline") out.baseline = false;
    else if (arg === "--pinned") out.pinned = true;
    else if (arg === "--skip-web") out.skipWeb = true;
    else if (arg === "--pkgs") out.pkgs = argv[(i += 1)];
    else if (arg === "--report") out.report = argv[(i += 1)];
    else if (arg === "--date") out.date = argv[(i += 1)];
    else throw new Error(`unknown argument ${arg}`);
  }
  return out;
}

/**
 * The exact packages the committed matrix was checked against: each library at
 * libraries[].version, and every companion package at the version the last report recorded.
 */
export function pinnedPackages(matrix, report) {
  const pins = new Map();
  for (const library of matrix.libraries) {
    const lib = LIBS[library.id];
    if (!lib) continue;
    pins.set(lib.version, library.version);
    for (const [name, version] of Object.entries(report?.versions?.[library.id]?.packages ?? {})) if (version && !pins.has(name)) pins.set(name, version);
    // Packages published together share the library's version (ag-charts-*, @mui/x-charts-*).
    for (const name of lib.install) if (!pins.has(name) && !(lib.extra || []).includes(name)) pins.set(name, library.version);
  }
  return [...pins].map(([name, version]) => `${name}@${version}`);
}

function install(dir, pins = null) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "package.json"), `${JSON.stringify({ name: "matrix-verify-pkgs", private: true })}\n`);
  const names = pins ?? [...new Set(Object.values(LIBS).flatMap((lib) => lib.install))].map((name) => `${name}@latest`);
  execFileSync("npm", ["install", "--ignore-scripts", "--legacy-peer-deps", "--no-audit", "--no-fund", ...names], { cwd: dir, stdio: ["ignore", "ignore", "inherit"] });
}

/** Install the recorded release of each library that has moved on. Returns the ids that installed. */
function installBaseline(dir, matrix, versions) {
  mkdirSync(dir, { recursive: true });
  if (!existsSync(join(dir, "package.json"))) writeFileSync(join(dir, "package.json"), `${JSON.stringify({ name: "matrix-verify-baseline", private: true })}\n`);
  const done = [];
  for (const library of matrix.libraries) {
    const lib = LIBS[library.id];
    const info = versions[library.id];
    if (!lib || !info || info.same || lib.schema) continue;
    const marker = join(dir, "node_modules", lib.version, "package.json");
    if (existsSync(marker) && JSON.parse(readFileSync(marker, "utf8")).version === info.recorded) {
      done.push(library.id);
      continue;
    }
    const names = lib.install.filter((name) => !(lib.extra || []).includes(name)).map((name) => `${name}@${info.recorded}`);
    try {
      execFileSync("npm", ["install", "--ignore-scripts", "--legacy-peer-deps", "--no-audit", "--no-fund", ...names], { cwd: dir, stdio: ["ignore", "ignore", "ignore"] });
      done.push(library.id);
    } catch {
      console.error(`baseline: ${names.join(" ")} did not install; ${library.id} pointers fall back to name matching`);
    }
  }
  return done;
}

const diffCache = new Map();

/**
 * Map a line of the old file to the new file with diff(1).
 * Returns { line } for an unchanged line, { lo, hi } for a line inside a changed hunk, or null.
 */
function mapLine(oldPath, newPath, line) {
  const key = `${oldPath}\n${newPath}`;
  let hunks = diffCache.get(key);
  if (!hunks) {
    let out = "";
    try {
      out = execFileSync("diff", [oldPath, newPath], { encoding: "utf8", maxBuffer: 1 << 30 });
    } catch (error) {
      if (error.status !== 1) return null;
      out = error.stdout;
    }
    hunks = [];
    for (const row of out.split("\n")) {
      const match = /^(\d+)(?:,(\d+))?([acd])(\d+)(?:,(\d+))?$/.exec(row);
      if (!match) continue;
      hunks.push({ o1: Number(match[1]), o2: Number(match[2] ?? match[1]), op: match[3], n1: Number(match[4]), n2: Number(match[5] ?? match[4]) });
    }
    diffCache.set(key, hunks);
  }
  let offset = 0;
  for (const hunk of hunks) {
    if (hunk.op === "a") {
      if (line <= hunk.o1) break;
      offset += hunk.n2 - hunk.n1 + 1;
    } else if (hunk.op === "d") {
      if (line < hunk.o1) break;
      if (line <= hunk.o2) return { lo: hunk.n1 - 2, hi: hunk.n1 + 3 };
      offset -= hunk.o2 - hunk.o1 + 1;
    } else {
      if (line < hunk.o1) break;
      if (line <= hunk.o2) return { lo: hunk.n1 - 2, hi: hunk.n2 + 2 };
      offset += hunk.n2 - hunk.n1 - (hunk.o2 - hunk.o1);
    }
  }
  return { line: line + offset };
}

async function fetchText(url) {
  const response = await fetch(url, { redirect: "follow", headers: { "user-agent": "matrix-verify" } });
  return { status: response.status, text: response.ok ? await response.text() : "" };
}

export class Corpus {
  constructor(pkgsDir) {
    this.nm = join(pkgsDir, "node_modules");
    this.files = new Map();
    this.lists = new Map();
  }

  version(pkg) {
    const path = join(this.nm, pkg, "package.json");
    return existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : null;
  }

  has(file) {
    return existsSync(join(this.nm, file));
  }

  lines(file) {
    let lines = this.files.get(file);
    if (!lines) {
      lines = readFileSync(join(this.nm, file), "utf8").split("\n");
      this.files.set(file, lines);
    }
    return lines;
  }

  expand(roots) {
    const out = [];
    for (const root of roots) {
      if (!root.endsWith("*")) {
        if (existsSync(join(this.nm, root))) out.push(root);
        continue;
      }
      const scoped = root.startsWith("@");
      const base = scoped ? root.slice(0, root.indexOf("/")) : "";
      const prefix = scoped ? root.slice(root.indexOf("/") + 1, -1) : root.slice(0, -1);
      const dir = join(this.nm, base);
      if (!existsSync(dir)) continue;
      for (const name of readdirSync(dir)) {
        if (name.startsWith(prefix) && !name.startsWith(".")) out.push(scoped ? `${base}/${name}` : name);
      }
    }
    return [...new Set(out)].sort();
  }

  /**
   * Where a cited file lives now: the same path, the hoisted copy of a nested
   * node_modules path, or the one declaration file in the same package with the same name.
   */
  locate(libId, file) {
    if (this.has(file)) return file;
    const nested = file.lastIndexOf("/node_modules/");
    if (nested >= 0 && this.has(file.slice(nested + "/node_modules/".length))) return file.slice(nested + "/node_modules/".length);
    const parts = file.split("/");
    const pkg = parts[0].startsWith("@") ? `${parts[0]}/${parts[1]}` : parts[0];
    const stem = parts[parts.length - 1].replace(/\.d\.[cm]?ts$/, "");
    let same = this.dts(libId).filter((item) => item.startsWith(`${pkg}/`) && item.split("/").pop().replace(/\.d\.[cm]?ts$/, "") === stem);
    // Several files share the name: keep those whose parent directories match, innermost first.
    for (let depth = 2; same.length > 1 && depth < parts.length; depth += 1) {
      const dir = parts[parts.length - depth];
      const narrowed = same.filter((item) => item.split("/").at(-depth) === dir);
      if (!narrowed.length) break;
      same = narrowed;
    }
    return same.length === 1 ? same[0] : null;
  }

  /** Every declaration file under the library's roots, relative to node_modules. */
  dts(libId) {
    let list = this.lists.get(libId);
    if (list) return list;
    list = [];
    const walk = (dir) => {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        if (entry.name === "node_modules") continue;
        const path = join(dir, entry.name);
        if (entry.isDirectory()) walk(path);
        else if (/\.d\.[cm]?ts$/.test(entry.name)) found.push(relative(this.nm, path).split(sep).join("/"));
      }
    };
    const found = [];
    for (const root of this.expand(LIBS[libId].roots)) walk(join(this.nm, root));
    // A package may ship the same declarations as .d.ts, .d.cts and .d.mts. Read each once.
    const all = new Set(found);
    for (const file of found) {
      const stem = file.replace(/\.d\.[cm]?ts$/, "");
      if (file.endsWith(".d.ts")) list.push(file);
      else if (file.endsWith(".d.cts") && !all.has(`${stem}.d.ts`)) list.push(file);
      else if (file.endsWith(".d.mts") && !all.has(`${stem}.d.ts`) && !all.has(`${stem}.d.cts`)) list.push(file);
    }
    list.sort();
    this.lists.set(libId, list);
    return list;
  }
}

const KEYWORDS = new Set(["type", "interface", "class", "enum", "function", "const", "export", "declare", "namespace", "default", "extends", "in", "of", "is", "as", "readonly", "static", "new", "import", "from"]);
const COMMENT = /^\s*(\*|\/\/|\/\*)/;

function isComment(line) {
  return COMMENT.test(line);
}

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** A whole identifier. Bundled declaration files rename clashes to "Name$1", which still counts. */
function nameRegex(name) {
  return new RegExp(`(?<![\\w$])${escapeRegex(name)}(?:\\$\\d+)?(?![\\w$])`);
}

/**
 * The name a dts-path pointer should show. The extractor cited the line that declares the
 * property, so "series.type=line" points at the "type" declaration, not at the literal.
 */
export function pathNeedle(path) {
  const eq = path.indexOf("=");
  const literal = eq >= 0 ? path.slice(eq + 1).trim() : null;
  const segment = (eq >= 0 ? path.slice(0, eq) : path).split(".").pop().replace(/\[\]|\?|<.*>$/g, "").trim();
  if (!segment) return null;
  const parents = (eq >= 0 ? path.slice(0, eq) : path).split(".").slice(0, -1).map((part) => part.replace(/\[\]|\?|<.*>$/g, "").trim()).filter((part) => part.length >= 3);
  return { text: segment, literal, parents, regex: nameRegex(segment) };
}

const DECLARES = (name) => new RegExp(`(?:^|[\\s{,;(|])['"\`]?${escapeRegex(name)}['"\`]?\\??\\s*[:(<=]|(?:class|interface|type|const|let|var|function|enum|namespace|export|declare)\\s+${escapeRegex(name)}(?![\\w$])|['"\`]${escapeRegex(name)}['"\`]`);

/**
 * How well a line shows a grep identifier.
 * 0 no match, 1 comment or fragment of a longer name, 2 prefix or suffix of a name,
 * 3 the whole name, 4 the whole name in a declaration or as a quoted literal.
 */
export function grepScore(line, regex) {
  const match = regex.exec(line);
  if (!match || !match[0]) return 0;
  if (isComment(line)) return 1;
  const text = match[0];
  if (/[^\w$-]/.test(text)) return 3;
  let start = match.index;
  let end = start + text.length;
  while (start > 0 && /[\w$-]/.test(line[start - 1])) start -= 1;
  while (end < line.length && /[\w$-]/.test(line[end])) end += 1;
  const token = line.slice(start, end);
  const before = line.slice(0, start);
  const after = line.slice(end);
  if (token.length === text.length) {
    const declared = /^\s*\??\s*[:(<=]/.test(after) || /(?:class|interface|type|const|let|var|function|enum|namespace)\s+$/.test(before) || (/['"`]$/.test(before) && /^['"`]/.test(after));
    return declared ? 4 : 3;
  }
  const prefix = match.index === start && /[A-Z_\d-]/.test(line[match.index + text.length] || "");
  const suffix = match.index + text.length === end && (/[A-Z]/.test(text[0]) || /[_-]/.test(line[match.index - 1] || ""));
  return prefix || suffix ? 2 : 1;
}

/** Is the matched name what the line declares, rather than something mentioned along the way? */
export function isSubject(line, regex) {
  if (isComment(line)) return false;
  const match = regex.exec(line);
  if (!match) return false;
  const lead = line.slice(0, match.index);
  return /^\s*(?:\|\s*)?(?:(?:export|declare|default|abstract|readonly|static|public|protected|private|get|set|async|class|interface|type|const|let|var|function|enum|namespace)\s+)*['"`]?$/.test(lead);
}

function parseLoc(loc, lib) {
  if (loc.startsWith("plot-schema.json#")) return { schema: loc.slice("plot-schema.json#".length) };
  const legacy = /^(\d+):\s?([\s\S]*)$/.exec(loc);
  if (legacy) return { file: lib.single, line: Number(legacy[1]), snippet: legacy[2].trim(), legacy: true };
  const withLine = /^(.+?):(\d+)$/.exec(loc);
  if (withLine && withLine[1].endsWith("package.json")) return { file: withLine[1], line: null };
  if (withLine) return { file: withLine[1], line: Number(withLine[2]) };
  return { file: loc, line: null };
}

/**
 * anchors: [old line, new line] pairs for names declared exactly once in a file.
 * Returns the range a pointer at "line" should now fall in, from the anchors on either side.
 */
function driftRange(anchors) {
  const sorted = [...anchors].sort((a, b) => a[0] - b[0]);
  return (line) => {
    if (!sorted.length) return null;
    let below = null;
    let above = null;
    for (const anchor of sorted) {
      if (anchor[0] <= line) below = anchor;
      else if (!above) above = anchor;
    }
    const offsets = [below, above].filter(Boolean).map((anchor) => anchor[1] - anchor[0]);
    return { lo: line + Math.min(...offsets) - 2, hi: line + Math.max(...offsets) + 2 };
  };
}

function indentOf(text) {
  return text.length - text.trimStart().length;
}

/** How many of a path's parent names appear in the declarations that enclose a line. */
function contextScore(lines, n, parents) {
  let indent = indentOf(lines[n - 1]);
  const chain = [];
  for (let i = n - 2; i >= 0 && indent > 0; i -= 1) {
    const text = lines[i];
    if (!text.trim() || isComment(text)) continue;
    const here = indentOf(text);
    if (here < indent) {
      chain.push(text.toLowerCase());
      indent = here;
    }
  }
  let score = 0;
  parents.forEach((parent, index) => {
    const name = parent.toLowerCase();
    const depth = chain.findIndex((text) => text.includes(name));
    // The nearest enclosing declaration should match the nearest parent.
    if (depth >= 0) score += depth === parents.length - 1 - index ? 3 : 1;
  });
  return score;
}

/**
 * Only the library's own version is recorded, so a file from a companion package
 * (@types/react, a nested d3 type package) is never assumed unchanged.
 */
function unchangedPackage(file) {
  const parts = file.split("/");
  const pkg = parts[0].startsWith("@") ? `${parts[0]}/${parts[1]}` : parts[0];
  return !pkg.startsWith("@types/") || pkg === "@types/google.visualization";
}

const literalIndex = new Map();

/** Lines of the form `prop: "literal"` or `prop?: 'literal'`, alone on the line, across the library's types. */
function literalDeclarations(corpus, libId, prop, literal) {
  let index = literalIndex.get(libId);
  if (!index) {
    index = new Map();
    const shape = /^\s*['"]?([\w$]+)['"]?\??:\s*['"]([^'"]+)['"]\s*[;,]?\s*$/;
    for (const file of corpus.dts(libId)) {
      const lines = corpus.lines(file);
      for (let i = 0; i < lines.length; i += 1) {
        const match = shape.exec(lines[i]);
        if (!match) continue;
        const key = `${match[1]}\n${match[2]}`;
        const list = index.get(key) || [];
        list.push({ file, line: i + 1 });
        index.set(key, list);
      }
    }
    literalIndex.set(libId, index);
  }
  const hits = index.get(`${prop}\n${literal}`) || [];
  // A package may ship each declaration file twice (name.d.ts and name.src.d.ts). Count it once.
  const files = new Set(hits.map((hit) => hit.file));
  // Only a file named after the literal counts (options/networkgraph.d.ts, rangeBarOptions.d.ts):
  // a generic property such as mark: "line" also turns up in unrelated internals.
  const plain = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, "");
  const named = (file) => plain(file.split("/").pop().replace(/\.d\.[cm]?ts$/, "").replace(/\.src$/, "").replace(/(Options|Series)$/, "")) === plain(literal);
  return hits.filter((hit) => named(hit.file) && !(hit.file.includes(".src.") && files.has(hit.file.replace(".src.", "."))));
}

const aliasCache = new Map();

/** The local name behind an exported alias ("Local as Name"), "default", or null. */
function aliasOf(corpus, libId, name) {
  const key = `${libId}\n${name}`;
  if (aliasCache.has(key)) return aliasCache.get(key);
  const regex = new RegExp(`(?<![\\w$])([\\w$]+)\\s+as\\s+${escapeRegex(name)}(?![\\w$])`);
  let found = null;
  for (const file of corpus.dts(libId)) {
    for (const text of corpus.lines(file)) {
      const match = regex.exec(text);
      if (match) {
        found = match[1];
        break;
      }
    }
    if (found) break;
  }
  aliasCache.set(key, found);
  return found;
}

/**
 * Find where a dts-path name is declared now. Returns { outcome, file, line }.
 * trust: the library version and file are unchanged, so a cited line that shows the name stands.
 * Otherwise a line is only named when one declaration is singled out by the "=literal", by the
 * path's parent names, or by sitting within a few lines of the old pointer. Anything else
 * becomes a file-only pointer rather than a guess.
 */
export function relocatePath(corpus, libId, file, line, needle, snippet, trust = true, drift = null) {
  const lines = corpus.lines(file);
  const at = (n) => (n >= 1 && n <= lines.length ? lines[n - 1] : "");
  if (!needle.local && !(needle.parents || []).length) {
    // A bundled file may export "AreaChart$1 as AreaChart": the declaration carries the local name.
    const exported = new RegExp(`(?<![\\w$])([\\w$]+)\\s+as\\s+${escapeRegex(needle.text)}(?![\\w$])`);
    const local = lines.map((text) => (/^\s*(export\s*\{.*)?[\w$]+\s+as\s+[\w$]+\s*,?\s*(\}.*)?$/.test(text) || /^\s*export\s*\{/.test(text) ? exported.exec(text)?.[1] : null)).find(Boolean);
    if (local && local !== "default") needle = { ...needle, local, regex: new RegExp(`(?<![\\w$])${escapeRegex(local)}(?![\\w$])`), text: local };
    else needle = { ...needle, local: needle.text };
  }
  const shows = (n) => n && needle.regex.test(at(n)) && !isComment(at(n)) && (!KEYWORDS.has(needle.text) || DECLARES(needle.text).test(at(n)));
  if (needle.literal && !(shows(line) && at(line).includes(needle.literal))) {
    // "series.type=networkgraph": the extractor cited the first member of the type union, which
    // names another series. If exactly one line in the library declares this property with
    // this literal, that line shows the claim and is the better pointer.
    const hits = literalDeclarations(corpus, libId, needle.text, needle.literal);
    if (hits.length === 1) return { outcome: hits[0].file === file && hits[0].line === line ? "ok" : "moved", file: hits[0].file, line: hits[0].line };
  }
  if (trust && shows(line)) return { outcome: "ok", file, line };
  const cited = line;
  if (snippet && snippet.length >= 8 && !at(line).trim().startsWith(snippet)) {
    // A legacy pointer carries the start of the cited line. Follow it if it is still unique.
    const hits = [];
    for (let i = 0; i < lines.length; i += 1) if (lines[i].trim().startsWith(snippet)) hits.push(i + 1);
    if (hits.length === 1) line = hits[0];
  }
  if (line && isComment(at(line))) {
    // The extractor cited the first line of a doc comment. Point at the declaration under it.
    for (let n = line + 1; n <= Math.min(lines.length, line + 60); n += 1) {
      if (isComment(at(n)) || !at(n).trim()) continue;
      if (needle.regex.test(at(n))) return { outcome: n === cited ? "ok" : "moved", file, line: n };
      break;
    }
  }
  const declares = DECLARES(needle.text);
  const declared = [];
  const plain = [];
  for (let i = 0; i < lines.length; i += 1) {
    if (!needle.regex.test(lines[i]) || isComment(lines[i])) continue;
    plain.push(i + 1);
    if (declares.test(lines[i])) declared.push(i + 1);
  }
  // "type" and friends are also keywords: only a declaration of the name counts.
  let pool = declared.length || KEYWORDS.has(needle.text) ? declared : plain;
  if (!pool.length) {
    // The name may be an export alias: "export { default as PatternLines } from './patterns/Lines'".
    const alias = aliasOf(corpus, libId, needle.text);
    if (alias === "default") {
      const at0 = lines.findIndex((text) => /^\s*export\s+default\b/.test(text));
      return at0 >= 0 ? { outcome: at0 + 1 === cited ? "ok" : "moved", file, line: at0 + 1 } : { outcome: "file-only", file, line: null };
    }
    if (alias && alias !== needle.text) return relocatePath(corpus, libId, file, cited, { ...needle, text: alias, regex: nameRegex(alias) }, snippet, trust, drift);
    return { outcome: "gone", file, line: null };
  }
  const pick = (n) => ({ outcome: n === cited ? "ok" : "moved", file, line: n });
  if (pool.length === 1) return { ...pick(pool[0]), unique: true };
  if (needle.literal) {
    const quoted = new RegExp(`['"\`]${escapeRegex(needle.literal)}['"\`]`);
    const withLiteral = pool.filter((n) => quoted.test(at(n)));
    if (withLiteral.length === 1) return pick(withLiteral[0]);
    if (withLiteral.length > 1) pool = withLiteral;
  }
  // Several declarations share the name. Prefer the one nested under the path's parent names.
  const parents = needle.parents || [];
  if (parents.length) {
    const scored = pool.map((n) => ({ n, score: contextScore(lines, n, parents) }));
    const top = Math.max(...scored.map((item) => item.score));
    const best = scored.filter((item) => item.score === top);
    if (top > 0 && best.length === 1) return pick(best[0].n);
  }
  if (line !== cited && shows(line)) return pick(line);
  // Names that are declared once in this file show how far the lines around them moved.
  const range = line && drift ? drift(line) : null;
  if (range) {
    const inside = pool.filter((n) => n >= range.lo && n <= range.hi);
    if (inside.length === 1) return pick(inside[0]);
  }
  return { outcome: "file-only", file, line: null };
}

/** Find the line that best shows a grep identifier. */
function relocateGrep(corpus, libId, file, line, regex, snippet, trust = true, drift = null) {
  const lines = corpus.lines(file);
  const at = (n) => (n >= 1 && n <= lines.length ? lines[n - 1] : "");
  const here = line ? grepScore(at(line), regex) : 0;
  if (here >= 2 && trust) return { outcome: "ok", file, line, score: here };
  const range = line && drift && !trust ? drift(line) : null;
  if (range) {
    const inside = [];
    for (let n = range.lo; n <= range.hi; n += 1) if (grepScore(at(n), regex) >= 4 || (grepScore(at(n), regex) >= 2 && isSubject(at(n), regex))) inside.push(n);
    if (inside.length === 1) return { outcome: inside[0] === line ? "ok" : "moved", file, line: inside[0], score: grepScore(at(inside[0]), regex) };
  }
  if (snippet && snippet.length >= 8) {
    const hits = [];
    for (let i = 0; i < lines.length; i += 1) if (lines[i].trim().startsWith(snippet)) hits.push(i + 1);
    const kept = hits.filter((n) => grepScore(at(n), regex) >= 2);
    if (kept.length === 1) return { outcome: "moved", file, line: kept[0], score: grepScore(at(kept[0]), regex) };
  }
  // Otherwise name a line only when exactly one line in the file declares the name as its subject.
  const subjects = [];
  let any = false;
  for (let i = 0; i < lines.length; i += 1) {
    const score = grepScore(lines[i], regex);
    if (score > 0) any = true;
    if (score >= 3 && isSubject(lines[i], regex)) subjects.push(i + 1);
  }
  if (subjects.length === 1) return { outcome: subjects[0] === line ? "ok" : "moved", file, line: subjects[0], score: 4 };
  if (!subjects.length) {
    // The cited file never declared it. One declaration anywhere in the library's types is a better pointer.
    const found = findElsewhere(corpus, libId, (text) => grepScore(text, regex) >= 3 && isSubject(text, regex));
    if (found.length === 1) return { outcome: "moved", file: found[0].file, line: found[0].line, score: 4 };
  }
  if (any) return { outcome: "file-only", file, line: null, score: here };
  return { outcome: "gone", file, line: null, score: 0 };
}

const literalCache = new Map();

/** Is the "=literal" of a path still a quoted literal in the cited file, or anywhere in the library's types? */
function literalPresent(corpus, libId, file, literal) {
  const key = `${libId}\n${literal}`;
  if (literalCache.has(key)) return literalCache.get(key);
  const regex = new RegExp(`['"\`]${escapeRegex(literal)}['"\`]|(?<![\\w$-])${escapeRegex(literal)}(?![\\w$-])`);
  let found = corpus.lines(file).some((line) => regex.test(line));
  if (!found) found = corpus.dts(libId).some((item) => corpus.lines(item).some((line) => regex.test(line)));
  literalCache.set(key, found);
  return found;
}

function findElsewhere(corpus, libId, test) {
  const hits = [];
  for (const file of corpus.dts(libId)) {
    const lines = corpus.lines(file);
    for (let i = 0; i < lines.length; i += 1) {
      if (test(lines[i])) {
        hits.push({ file, line: i + 1 });
        if (hits.length > 1) return hits;
      }
    }
  }
  return hits;
}

/** Resolve "traces.{a,b,…}.attributes.x.y" in plot-schema.json. */
function resolveSchema(schema, path) {
  const brace = /\{([^}]*)\}/.exec(path);
  const variants = brace ? brace[1].split(",").map((part) => part.trim()).filter((part) => part && part !== "…").map((part) => path.replace(brace[0], part)) : [path];
  for (const variant of variants) {
    let node = schema;
    for (const key of variant.split(".")) {
      node = node && typeof node === "object" ? node[key] : undefined;
      if (node === undefined) break;
    }
    if (node !== undefined) return node;
  }
  // Trace-specific layout attributes (barmode, bargap, …) live under traces.<type>.layoutAttributes.
  const layout = /^layout\.layoutAttributes\.(.+)$/.exec(path);
  if (layout) {
    for (const trace of Object.values(schema.traces || {})) {
      let node = trace.layoutAttributes;
      for (const key of layout[1].split(".")) node = node && typeof node === "object" ? node[key] : undefined;
      if (node !== undefined) return node;
    }
  }
  return undefined;
}

export function probeHits(corpus, libId, probe, limit = 6) {
  const lib = LIBS[libId];
  const source = absenceRegex(probe);
  const hits = [];
  let count = 0;
  const scan = (file, lines) => {
    const regex = new RegExp(source, "i");
    for (let i = 0; i < lines.length; i += 1) {
      if (!regex.test(lines[i])) continue;
      count += 1;
      if (hits.length < limit) hits.push(`${file}:${i + 1}: ${lines[i].trim().slice(0, 110)}`);
    }
  };
  for (const file of corpus.dts(libId)) scan(file, corpus.lines(file));
  for (const file of lib.json || []) if (corpus.has(file)) scan(file, corpus.lines(file));
  if (lib.schema && corpus.schemaLines) scan("plot-schema.json", corpus.schemaLines);
  return { count, hits };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const matrix = JSON.parse(readFileSync(matrixPath, "utf8"));
  let pkgsDir = args.pkgs;
  let temp = null;
  if (!pkgsDir || !existsSync(join(pkgsDir, "node_modules"))) {
    // --pkgs names a directory to reuse. If nothing is installed there yet, install into it and keep it.
    if (!pkgsDir) {
      temp = mkdtempSync(join(tmpdir(), "chartkit-matrix-verify-"));
      pkgsDir = temp;
    }
    const reportPath = join(catalogRoot, "data/matrix/verify-report.json");
    const pins = args.pinned ? pinnedPackages(matrix, existsSync(reportPath) ? JSON.parse(readFileSync(reportPath, "utf8")) : null) : null;
    console.error(`installing ${Object.keys(LIBS).length} libraries into ${pkgsDir}${pins ? " at the versions matrix.json records" : " at @latest"}`);
    install(pkgsDir, pins);
  }
  const corpus = new Corpus(pkgsDir);

  const versions = {};
  const findings = [];
  const flag = (kind, feature, library, detail) => findings.push({ kind, feature, library, ...detail });

  for (const library of matrix.libraries) {
    const lib = LIBS[library.id];
    if (!lib) continue;
    const pkg = corpus.version(lib.version);
    if (!pkg) throw new Error(`${lib.version} is not installed in ${pkgsDir}`);
    const packages = {};
    for (const root of [...corpus.expand(lib.roots), ...(lib.extra || [])]) packages[root] = corpus.version(root)?.version ?? null;
    versions[library.id] = { package: lib.version, recorded: library.version, checked: pkg.version, same: library.version === pkg.version, licenseField: typeof pkg.license === "string" ? pkg.license : JSON.stringify(pkg.license ?? null), packages };
    if (library.version !== pkg.version) flag("version", null, library.id, { recorded: library.version, checked: pkg.version });
    if (library.licenseField && typeof pkg.license === "string" && library.licenseField !== pkg.license) flag("license-field", null, library.id, { recorded: library.licenseField, checked: pkg.license });
  }

  const baselineDir = join(pkgsDir, "baseline");
  const baselined = args.baseline ? new Set(installBaseline(baselineDir, matrix, versions)) : new Set();
  const baseNm = join(baselineDir, "node_modules");

  let schema = null;
  const plotlyVersion = versions.plotly?.checked;
  if (plotlyVersion) {
    const schemaPath = join(pkgsDir, `plot-schema-${plotlyVersion}.json`);
    if (!existsSync(schemaPath) && !args.offline) {
      const { status, text } = await fetchText(`https://unpkg.com/plotly.js@${plotlyVersion}/dist/plot-schema.json`);
      if (status === 200) writeFileSync(schemaPath, text);
    }
    if (existsSync(schemaPath)) {
      schema = JSON.parse(readFileSync(schemaPath, "utf8"));
      corpus.schemaLines = JSON.stringify(schema, null, 1).split("\n");
    } else {
      flag("schema-missing", null, "plotly", { detail: `plot-schema.json for plotly.js ${plotlyVersion} could not be fetched` });
    }
  }

  const counts = { cells: 0, pointers: 0, typeChecked: 0, mappedByDiff: 0, changedByDiff: 0, ok: 0, moved: 0, fileOnly: 0, alreadyFileOnly: 0, gone: 0, fileMissing: 0, schemaOk: 0, schemaGone: 0, noneChecked: 0, noneHit: 0, noneReviewed: 0, grepChecked: 0, grepBadLine: 0, grepGraded: 0, grepFailing: 0, unknown: 0 };
  const edits = [];
  const unknownCells = [];
  const npmNames = new Map();
  const docUrls = new Map();

  // Paths that were resolved with the TypeScript checker carry the file that was loaded
  // (evidence.entry). Resolve them again the same way, one entry file at a time.
  const typed = new Map();
  const byEntry = new Map();
  for (const feature of matrix.features) {
    for (const [libId, cell] of Object.entries(feature.cells)) {
      if (!LIBS[libId]) continue;
      for (const evidence of cell.evidence || []) {
        if (evidence.kind !== "dts-path" || !evidence.entry) continue;
        if (!byEntry.has(evidence.entry)) byEntry.set(evidence.entry, []);
        byEntry.get(evidence.entry).push(evidence);
      }
    }
  }
  for (const [entry, list] of byEntry) {
    for (const evidence of list) {
      let result;
      try {
        result = corpus.has(entry) ? resolveTypePath(corpus.nm, entry, evidence.path) : { error: `${entry} is not in this release` };
      } catch (error) {
        result = { error: String(error.message || error) };
      }
      typed.set(evidence, result);
    }
  }

  // Pass 1: names declared once in a file are anchors that show how far its lines moved.
  const anchors = new Map();
  for (const feature of matrix.features) {
    for (const [libId, cell] of Object.entries(feature.cells)) {
      const lib = LIBS[libId];
      if (!lib) continue;
      for (const evidence of cell.evidence || []) {
        if (evidence.kind !== "dts-path" || !evidence.loc) continue;
        const loc = parseLoc(evidence.loc, lib);
        if (loc.schema !== undefined || !loc.line || loc.file.endsWith("package.json")) continue;
        const cited = loc.file;
        const located = corpus.locate(libId, loc.file);
        const needle = pathNeedle(evidence.path);
        if (!located || !needle) continue;
        const result = relocatePath(corpus, libId, located, loc.line, needle, loc.snippet, false);
        if (!result.unique || !result.line) continue;
        const list = anchors.get(located) || [];
        list.push([loc.line, result.line]);
        anchors.set(located, list);
      }
    }
  }
  const drifts = new Map([...anchors].map(([file, list]) => [file, driftRange(list)]));

  for (const feature of matrix.features) {
    for (const [libId, cell] of Object.entries(feature.cells)) {
      const lib = LIBS[libId];
      if (!lib) continue;
      counts.cells += 1;
      if (cell.status === "unknown") {
        counts.unknown += 1;
        const hit = cell.verified === "conflict" && feature.probe ? probeHits(corpus, libId, feature.probe, 1) : null;
        unknownCells.push({ feature: feature.id, library: libId, assessed: cell.assessed ?? null, verified: cell.verified, probeHits: hit?.count ?? null, firstHit: hit?.hits[0]?.replace(/^(\S+?:\d+): .*$/, "$1") ?? null });
      }

      for (const evidence of cell.evidence || []) {
        if (evidence.kind === "npm") {
          const list = npmNames.get(evidence.path) || [];
          list.push({ feature: feature.id, library: libId });
          npmNames.set(evidence.path, list);
        }
        if ((evidence.kind === "doc" || evidence.kind === "doc-cited") && evidence.url) {
          const list = docUrls.get(evidence.url) || [];
          list.push({ feature: feature.id, library: libId });
          docUrls.set(evidence.url, list);
        }
        if (!evidence.loc) continue;
        if (typed.has(evidence)) {
          // Type-checked: the checker's answer is the pointer. No text matching.
          const resolved = typed.get(evidence);
          counts.pointers += 1;
          counts.typeChecked += 1;
          if (resolved.error) {
            counts.gone += 1;
            flag("path-unresolved", feature.id, libId, { path: evidence.path, entry: evidence.entry, loc: evidence.loc, error: resolved.error });
          } else if (`${resolved.file}:${resolved.line}` !== evidence.loc) {
            counts.moved += 1;
            flag("pointer-moved", feature.id, libId, { verified: cell.verified, path: evidence.path, loc: evidence.loc, now: `${resolved.file}:${resolved.line}` });
            edits.push({ evidence, loc: `${resolved.file}:${resolved.line}` });
          } else counts.ok += 1;
          continue;
        }
        const loc = parseLoc(evidence.loc, lib);
        if (loc.schema !== undefined) {
          if (!schema) continue;
          const node = resolveSchema(schema, loc.schema.replace(/\.$/, ""));
          const literal = evidence.path.includes("=") ? evidence.path.slice(evidence.path.indexOf("=") + 1) : null;
          let good = node !== undefined;
          if (good && literal && Array.isArray(node?.values)) good = node.values.map(String).includes(literal);
          if (good) counts.schemaOk += 1;
          else {
            counts.schemaGone += 1;
            flag("schema-gone", feature.id, libId, { path: evidence.path, loc: evidence.loc });
          }
          continue;
        }
        if (evidence.kind === "pkg-license" || loc.file.endsWith("package.json")) {
          if (!corpus.has(loc.file)) flag("file-missing", feature.id, libId, { loc: evidence.loc });
          continue;
        }
        const cited = loc.file;
        const located = corpus.locate(libId, loc.file);
        const fileChanged = located !== null && located !== loc.file;
        if (located) loc.file = located;
        let trusted = versions[libId].same && !fileChanged && unchangedPackage(loc.file);
        let drift = drifts.get(loc.file);
        let hint = loc.line;
        if (!trusted && located && loc.line && baselined.has(libId) && existsSync(join(baseNm, cited))) {
          // The recorded release is installed: follow the cited line through the diff.
          const mapped = mapLine(join(baseNm, cited), join(corpus.nm, located), loc.line);
          if (mapped?.line) {
            hint = mapped.line;
            trusted = true;
            counts.mappedByDiff += 1;
          } else if (mapped) {
            drift = () => mapped;
            counts.changedByDiff += 1;
          }
        }
        counts.pointers += 1;
        const isGrep = evidence.kind === "dts-grep";
        let regex = null;
        let needle = null;
        if (isGrep) {
          try {
            regex = new RegExp(evidence.path, "i");
          } catch {
            flag("bad-regex", feature.id, libId, { path: evidence.path });
            continue;
          }
          counts.grepChecked += 1;
        } else {
          needle = pathNeedle(evidence.path);
          if (!needle) continue;
        }
        let result;
        if (!located) {
          const test = isGrep ? (line) => grepScore(line, regex) >= 3 : (line) => needle.regex.test(line) && !isComment(line) && DECLARES(needle.text).test(line);
          const found = findElsewhere(corpus, libId, test);
          result = found.length === 1 ? { outcome: "moved", file: found[0].file, line: found[0].line, fileChanged: true } : { outcome: "file-missing", file: loc.file, line: null };
        } else if (isGrep) {
          result = relocateGrep(corpus, libId, loc.file, hint, regex, loc.snippet, trusted, drift);
          if (result.outcome !== "ok" && loc.line) counts.grepBadLine += 1;
        } else {
          result = relocatePath(corpus, libId, loc.file, hint, needle, loc.snippet, trusted, drift);
        }
        if (result.line) result.outcome = result.line === loc.line && !fileChanged ? "ok" : "moved";
        if (needle?.literal && located && !literalPresent(corpus, libId, loc.file, needle.literal)) {
          flag("literal-gone", feature.id, libId, { path: evidence.path, loc: evidence.loc });
        }
        if (loc.line === null && result.outcome === "file-only") {
          counts.alreadyFileOnly += 1;
          if (!evidence.fileOnly) {
            flag("file-only-unmarked", feature.id, libId, { path: evidence.path, loc: evidence.loc });
            edits.push({ evidence, loc: evidence.loc, fileOnly: true });
          }
          continue;
        }
        const next = result.line ? `${result.file}:${result.line}` : result.file;
        // A name-matched pointer must cite a line that declares the name, and carry that line's text.
        let lineText = null;
        if (isGrep && result.line) {
          const graded = gradePointer(libId, result.file, result.line, corpus.lines(result.file), regex);
          lineText = (graded.text ?? "").trim().slice(0, 200);
          counts.grepGraded += 1;
          if (!PASSING.has(graded.grade)) {
            counts.grepFailing += 1;
            flag("grep-grade", feature.id, libId, { path: evidence.path, loc: next, grade: graded.grade, text: lineText.slice(0, 120) });
          } else if (result.outcome === "ok" && evidence.text !== lineText) {
            flag("grep-text", feature.id, libId, { path: evidence.path, loc: next, recorded: evidence.text ?? null, text: lineText.slice(0, 120) });
            edits.push({ evidence, loc: next, text: lineText });
          }
        }
        if (result.outcome === "ok") {
          counts.ok += 1;
          if (loc.legacy) edits.push({ evidence, loc: next });
          continue;
        }
        if (result.outcome === "moved") counts.moved += 1;
        else if (result.outcome === "file-only") counts.fileOnly += 1;
        else if (result.outcome === "gone") counts.gone += 1;
        else counts.fileMissing += 1;
        flag(`pointer-${result.outcome}`, feature.id, libId, { verified: cell.verified, path: evidence.path, loc: evidence.loc, now: result.outcome === "gone" || result.outcome === "file-missing" ? null : next });
        if (result.outcome === "moved") edits.push({ evidence, loc: next, text: lineText });
        // A pointer that loses its line is marked, never left looking like a line pointer. For a
        // name-matched pointer the static test then fails until a person finds the line.
        else if (result.outcome === "file-only") edits.push({ evidence, loc: next, fileOnly: true });
      }

      if (cell.status === "none" && feature.probe && (cell.verified === "dts-absence" || cell.verified === "probe-review")) {
        counts.noneChecked += 1;
        const { count, hits } = probeHits(corpus, libId, feature.probe);
        if (cell.verified === "probe-review") {
          // A reviewed "none": flag it again only when the number of probe hits has changed.
          const reviewed = (cell.evidence || []).find((item) => item.kind === "probe-review");
          if (reviewed && reviewed.hits === count) counts.noneReviewed += 1;
          else flag("none-probe-changed", feature.id, libId, { probe: feature.probe, reviewedHits: reviewed?.hits ?? null, count, hits });
        } else if (count > 0) {
          counts.noneHit += 1;
          flag("none-probe-hit", feature.id, libId, { probe: feature.probe, count, hits });
        }
      }
    }
  }

  const registry = {};
  const urls = {};
  if (!args.offline && !args.skipWeb) {
    for (const [name, cells] of npmNames) {
      const { status, text } = await fetchText(`https://registry.npmjs.org/${name.replace("/", "%2F")}/latest`);
      let info = null;
      try {
        info = text ? JSON.parse(text) : null;
      } catch {
        info = null;
      }
      registry[name] = { status, version: info?.version ?? null, deprecated: info?.deprecated ?? null };
      if (status !== 200) for (const cell of cells) flag("npm-missing", cell.feature, cell.library, { package: name, status });
    }
    for (const [url, cells] of docUrls) {
      let status = 0;
      try {
        status = (await fetch(url, { redirect: "follow", headers: { "user-agent": "matrix-verify" } })).status;
      } catch {
        status = 0;
      }
      urls[url] = status;
      if (status !== 200) for (const cell of cells) flag("doc-url", cell.feature, cell.library, { url, status });
    }
  }

  const byKind = {};
  for (const finding of findings) byKind[finding.kind] = (byKind[finding.kind] || 0) + 1;
  const report = {
    tool: "catalog/scripts/matrix-verify.mjs",
    date: args.date,
    matrixDateChecked: matrix.dateChecked,
    limits: "Text checks against shipped .d.ts files, plot-schema.json and the vega-lite JSON schema. Nothing is rendered, executed or type-checked. Probe hits are candidates for review, not proof of support.",
    versions,
    counts,
    findingsByKind: byKind,
    npm: registry,
    docUrls: urls,
    unknownCells,
    findings,
  };

  if (args.fix) {
    for (const edit of edits) {
      edit.evidence.loc = edit.loc;
      if (typeof edit.text === "string") edit.evidence.text = edit.text;
      if (edit.fileOnly) {
        edit.evidence.fileOnly = true;
        delete edit.evidence.text;
      } else delete edit.evidence.fileOnly;
    }
    for (const library of matrix.libraries) {
      const info = versions[library.id];
      if (!info) continue;
      library.version = info.checked;
      library.dateChecked = args.date;
    }
    matrix.dateChecked = args.date;
    writeFileSync(matrixPath, serializeMatrix(matrix));
    console.error(`--fix wrote ${edits.length} pointer edits and ${Object.keys(versions).length} library versions`);
  }

  writeFileSync(args.report, `${JSON.stringify(report, null, 1)}\n`);
  console.log(JSON.stringify({ versionsChanged: Object.values(versions).filter((item) => !item.same).length, counts, findingsByKind: byKind }, null, 1));
  if (temp && !args.keep) rmSync(temp, { recursive: true, force: true });
  if (args.check && findings.length) {
    console.error(`matrix:verify found ${findings.length} disagreements. See ${args.report}`);
    process.exit(1);
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
