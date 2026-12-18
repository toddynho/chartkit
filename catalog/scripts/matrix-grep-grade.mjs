/**
 * Grade a name-matched (dts-grep) source pointer: does the cited line declare the name,
 * or does it only happen to contain it?
 *
 * This is a structural check. It can tell a declaration from an import line, a re-export,
 * a comment, a private member, a parameter that mentions the name, or a file outside the
 * library's public option types. It cannot tell whether the declaration is the feature the
 * row describes; that takes a person reading it.
 */

const COMMENT = /^\s*(\*|\/\/|\/\*)/;
const MODIFIERS = /^\s*(?:\|\s*)?(?:(?:export|declare|default|abstract|readonly|static|public|get|set|async|class|interface|type|const|let|var|function|enum|namespace)\s+)*['"`]?$/;

/** Grades that count as showing a declaration of the name. */
export const PASSING = new Set(["declares", "declares-part", "literal"]);

/**
 * Files that are part of a library's public option surface. A pointer into any other file
 * of the package fails as "internal". Libraries not listed have no restriction beyond
 * "a declaration file".
 */
const SURFACE = {
  // Options live in ag-charts-types; -community and -enterprise ship engine internals.
  agcharts: (file) => file.startsWith("ag-charts-types/") && !/\/main(-scene)?\.d\.ts$/.test(file),
  apexcharts: (file) => file === "apexcharts/types/apexcharts.d.ts",
  // amCharts' public classes all live under .internal; only the bundled vendor types and the JSON class map are not API.
  amcharts: (file) => !file.includes("/.internal/bundled/") && !file.includes("/plugins/json/") && !file.endsWith("/index.d.ts"),
  recharts: (file) => !/\/types\/(state|synchronisation|zIndex|context|animation)\//.test(file) && !file.endsWith("/types/index.d.ts"),
  echarts: (file) => /\/types\/dist\/(shared|echarts|option)\.d\.ts$/.test(file) || /\/ssr\/client\//.test(file) || /\/types\/src\/(chart|component)\/[^/]+\/[A-Za-z]+(Series|Option|Model)\.d\.ts$/.test(file) || /\/types\/src\/(export|util\/types|coord\/[^/]+\/[A-Za-z]+Option)/.test(file),
  // Mermaid is scored on its chart-like diagrams only.
  mermaid: (file) => /^mermaid\/dist\/(mermaid|mermaidAPI|config\.type|types)\.d\.ts$/.test(file) || /^mermaid\/dist\/diagrams\/(pie|xychart|sankey|quadrant-chart|gantt|timeline|venn|user-journey)\//.test(file),
  muix: (file) => !/\/hooks\/useAxisTicksProps\.d\.ts$/.test(file) && !/\/node_modules\//.test(file),
  vegalite: (file) => file.endsWith("vega-lite-schema.json") || (/^vega-lite\/build\//.test(file) && !/\/build\/(compile|log|normalize)\//.test(file)),
  g2: (file) => /^@antv\/g2\/lib\/(spec\/|index\.d\.ts$|exports\.d\.ts$|api\/)/.test(file) || /^@antv\/(scale|g-lite)\//.test(file),
  nivo: (file) => !/\/dist\/types\/(hooks|compute)\.d\.ts$/.test(file),
  highcharts: (file) => !file.includes(".src."),
};

/** Mermaid's config file holds every diagram's options. Only these sections describe charts. */
const MERMAID_CONFIG_SECTIONS = /^(MermaidConfig|BaseDiagramConfig|FontConfig|Pie|QuadrantChart|XYChart|Gantt|Journey|Timeline|Sankey|Venn)/;

export function isDeclarationFile(file) {
  return /\.d\.[cm]?ts$/.test(file) || file.endsWith("vega-lite-schema.json");
}

export function onSurface(libId, file) {
  const rule = SURFACE[libId];
  return rule ? rule(file) : true;
}

function indentOf(text) {
  return text.length - text.trimStart().length;
}

/** Names of the declarations that enclose a line, innermost first. */
export function enclosing(lines, lineNumber) {
  let indent = indentOf(lines[lineNumber - 1] ?? "");
  const chain = [];
  for (let i = lineNumber - 2; i >= 0 && indent > 0; i -= 1) {
    const text = lines[i];
    if (!text.trim() || COMMENT.test(text)) continue;
    const here = indentOf(text);
    if (here >= indent) continue;
    indent = here;
    const name = /(?:interface|class|type|namespace|enum|function|const)\s+([\w$]+)/.exec(text)?.[1] ?? /^\s*['"]?([\w$-]+)['"]?\??\s*[:(]/.exec(text)?.[1] ?? null;
    if (name) chain.push(name);
  }
  return chain;
}

/**
 * Grade one line against the pointer's regex.
 * Returns { grade, token } where grade is one of:
 *   declares       the line declares exactly the matched name (a member, option key, type, class or function)
 *   declares-part  the line declares a longer name that starts or ends with the match (showTable for "table")
 *   literal        the match is a quoted literal value on the line ('symlog' in a union)
 *   comment        the line is a comment
 *   import         an import statement
 *   reexport       an export list or "export * from"
 *   private        a private, protected or underscore-prefixed member
 *   mention        the name appears as a parameter, a type reference or inside another name
 *   no-match       the regex does not match the line
 */
export function gradeLine(line, regex) {
  const text = line ?? "";
  // JSON schema lines: a "description" is documentation, a "$ref" only points elsewhere.
  if (/^\s*"description"\s*:/.test(text)) return { grade: regex.test(text) ? "comment" : "no-match", token: null };
  if (/^\s*"\$ref"\s*:/.test(text)) return { grade: regex.test(text) ? "mention" : "no-match", token: null };
  if (/^\s*import\b/.test(text)) return { grade: "import", token: null };
  if (/^\s*export\s*(\*|\{)/.test(text) && !/^\s*export\s*\{\s*\}/.test(text)) return { grade: "reexport", token: null };
  if (/^\s*[\w$]+(\s+as\s+[\w$]+)?,\s*$/.test(text)) return { grade: "reexport", token: null };
  const global = new RegExp(regex.source, regex.flags.includes("g") ? regex.flags : `${regex.flags}g`);
  let best = { grade: "no-match", token: null };
  const rank = { "no-match": 0, mention: 1, comment: 1, private: 2, literal: 3, "declares-part": 4, declares: 5 };
  for (const match of text.matchAll(global)) {
    if (!match[0]) continue;
    let grade;
    let start = match.index;
    let end = start + match[0].length;
    while (start > 0 && /[\w$-]/.test(text[start - 1])) start -= 1;
    while (end < text.length && /[\w$-]/.test(text[end])) end += 1;
    const token = text.slice(start, end);
    let lead = text.slice(0, start);
    const after = text.slice(end);
    // A quoted registry key such as 'scale.band' declares the last segment.
    const dotted = /^(\s*['"`])[\w$.-]+\.$/.exec(lead);
    if (dotted && /^['"`]\s*:/.test(after)) lead = dotted[1];
    const whole = token.length === match[0].length || /[^\w$-]/.test(match[0]);
    const camelPart = !whole && ((match.index === start && /[A-Z_\d-]/.test(text[match.index + match[0].length] || "")) || (match.index + match[0].length === end && (/[A-Z]/.test(match[0][0]) || /[_-]/.test(text[match.index - 1] || "") || /[a-z]/.test(text[match.index - 1] || "") && /[A-Z]/.test(match[0][0]))));
    const subject = MODIFIERS.test(lead) && (/^['"`]?\s*\??\s*[:(<=;,{]|^['"`]?\s*$|^['"`]?\s+(extends|implements)\b/.test(after) || /(?:class|interface|type|enum|function|namespace|const)\s+['"`]?$/.test(lead));
    if (COMMENT.test(text)) grade = "comment";
    else if (/^\s*(private|protected)\b/.test(text) || /^_/.test(token)) grade = "private";
    else if (subject && whole) grade = "declares";
    else if (subject && camelPart) grade = "declares-part";
    else if (whole && /['"`]$/.test(lead) && /^['"`]/.test(after)) grade = "literal";
    else grade = "mention";
    if (rank[grade] > rank[best.grade]) best = { grade, token };
  }
  return best;
}

/**
 * Grade a pointer. file is relative to node_modules; lineNumber is null for a file-only pointer.
 * Returns { grade, text, scope } with the extra grades:
 *   file-only   no line is cited
 *   not-types   the file is not a declaration file (a .js bundle, package.json, an example config)
 *   internal    the file, or for Mermaid the config section, is outside the library's public chart options
 */
export function gradePointer(libId, file, lineNumber, lines, regex) {
  if (!lineNumber) return { grade: "file-only", text: null, scope: [] };
  const text = lines[lineNumber - 1] ?? "";
  const scope = enclosing(lines, lineNumber);
  if (!isDeclarationFile(file)) return { grade: "not-types", text, scope };
  if (!onSurface(libId, file)) return { grade: "internal", text, scope };
  if (libId === "mermaid" && file.endsWith("config.type.d.ts")) {
    const section = scope[scope.length - 1] ?? /(?:interface|type)\s+([\w$]+)/.exec(text)?.[1] ?? "";
    if (!MERMAID_CONFIG_SECTIONS.test(section)) return { grade: "internal", text, scope };
  }
  const { grade } = gradeLine(text, regex);
  return { grade, text, scope };
}
