/**
 * Publish catalog/data/matrix/matrix.json as features.json and per-feature Markdown.
 * Spec snippets are included only after validate() and render() succeed.
 *
 * --rivals-only republishes the matrix cells, versions and check dates of the 20 other
 * libraries and leaves the rest exactly as it is in the committed files: each feature's
 * ChartKit cell, badge and spec snippet, the ChartKit library entry, chartkitCommit and
 * chartkitRechecked, every library's bundleGzip, and the part of each Markdown file above
 * "## Other libraries". Use it when only rival matrix data changed.
 */
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { validate } from "@chartkitdev/core/validate";
import { validatePhase4 } from "@chartkitdev/core/validate/phase4";
import { render } from "@chartkitdev/core/extra";

const docsRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const matrixPath = join(docsRoot, "data/matrix/matrix.json");
const measuredPath = join(docsRoot, "data/measured-sizes.json");

const BENCH_VERSION_KEY = {
  chartjs: "chart.js",
  recharts: "recharts",
  echarts: "echarts",
  nivo: "@nivo/line",
  plot: "@observablehq/plot",
  uplot: "uplot",
};

function lineRows(measured) {
  const rows = new Map();
  for (const row of measured.bench.rows) {
    if (row.chart === "line" && row.status === "ok") rows.set(row.id, row);
  }
  return rows;
}

function publishLibraries(libraries, matrixDate) {
  if (!existsSync(measuredPath)) throw new Error("catalog/data/measured-sizes.json is missing. Run node catalog/scripts/capture-sizes.mjs");
  const measured = JSON.parse(readFileSync(measuredPath, "utf8"));
  if (typeof measured.sizeScript?.measured?.line !== "number") throw new Error("measured-sizes.json has no size-script line");
  const lines = lineRows(measured);
  return libraries.map((library) => {
    const prior = library.bundleGzip;
    const priorExtract = prior
      ? {
          minimalLine: prior.minimalLine ?? null,
          fullEntry: prior.fullEntry ?? null,
          measured: matrixDate,
          note: "Matrix extract. Not a substitute for a later measurement.",
        }
      : null;
    if (library.id === "chartkit") {
      const harness = lines.get("chartkit-minimal");
      return {
        ...library,
        bundleGzip: {
          minimalLine: measured.sizeScript.measured.line,
          fullEntry: null,
          sizeScriptAll: measured.sizeScript.measured.all,
          harnessLine: harness?.gzipBytes ?? null,
          source: measured.sizeScript.command,
          commit: measured.commit,
          coreCommit: measured.coreCommit,
          measured: measured.sizeScript.measuredAt.slice(0, 10),
          method: measured.sizeScript.method,
          note: "minimalLine is the current scripts/size.mjs line. sizeScriptAll is scripts/size.mjs all.ts. harnessLine is the bench browser line bundle. priorExtract is the older matrix figure and is not the current line. fullEntry is null because the matrix full entry used a different entry than all.ts.",
          priorExtract,
        },
      };
    }
    const bench = lines.get(library.id);
    if (bench) {
      const reactExternal = bench.reactExternalGzipBytes != null;
      return {
        ...library,
        bundleGzip: {
          minimalLine: reactExternal ? bench.reactExternalGzipBytes : bench.gzipBytes,
          fullEntry: prior?.fullEntry ?? null,
          jsGzipBytes: bench.gzipBytes,
          cssGzipBytes: bench.cssGzipBytes ?? null,
          reactExternal,
          source: measured.bench.command,
          commit: measured.commit,
          measured: measured.bench.measuredAt.slice(0, 10),
          method: measured.bench.method,
          packageVersion: measured.bench.versions[BENCH_VERSION_KEY[library.id]] ?? null,
          note: prior?.fullEntry != null
            ? "minimalLine is the bench remeasure. fullEntry is still the matrix extract; the bench did not remeasure the full public entry."
            : "minimalLine is the bench remeasure.",
          priorExtract,
        },
      };
    }
    if (!prior) return { ...library, bundleGzip: null };
    return {
      ...library,
      bundleGzip: {
        ...prior,
        source: "catalog/data/matrix/matrix.json",
        measured: matrixDate,
        note: "Not in the bench bundle set. This is the matrix extract, not a new measurement.",
      },
    };
  });
}
const publicDir = join(docsRoot, "public");
const featureDir = join(publicDir, "features");
const PHASE4 = new Set(["gantt", "timeline", "quadrant", "venn", "journey"]);

const TYPE_FOR = {
  "type.line": "line",
  "type.line.step": "line",
  "type.line.smooth": "line",
  "type.area": "line",
  "type.area.stacked": "stacked-area",
  "type.area.percent": "stacked-area",
  "type.bar.vertical": "bar",
  "type.bar.horizontal": "bar",
  "type.bar.grouped": "bar",
  "type.bar.stacked": "bar",
  "type.bar.percent": "bar",
  "type.bar.waterfall": "waterfall",
  "type.combo": "combo",
  "type.scatter": "scatter",
  "type.bubble": "scatter",
  "type.slope": "line",
  "type.pie": "pie",
  "label.pie": "pie",
  "mark.color.conditional": "line",
  "type.donut": "donut",
  "type.pie.semi": "donut",
  "type.polar.radialbar": "radial-bar",
  "type.polar.area": "rose",
  "layout.polar.coords": "radial-bar",
  "type.radar": "radar",
  "type.gauge": "gauge",
  "type.gauge.linear": "bullet",
  "type.kpi": "kpi",
  "type.sparkline": "sparkline",
  "type.bullet": "bullet",
  "type.progress.ring": "progress-ring",
  "type.heatmap": "heatmap",
  "type.heatmap.calendar": "heatmap",
  "type.treemap": "treemap",
  "type.sankey": "sankey",
  "type.funnel": "funnel",
  "type.pyramid": "funnel",
  "type.histogram": "histogram",
  "type.area.range": "area-range",
  "type.bar.range": "bar-range",
  "type.errorbar": "errorbar",
  "type.sunburst": "sunburst",
  "data.hierarchy": "treemap",
  "type.boxplot": "boxplot",
  "type.candlestick": "candlestick",
  "type.finance.volume": "candlestick",
  "type.gantt": "gantt",
  "type.timeline": "timeline",
  "type.quadrant": "quadrant",
  "type.venn": "venn",
  "type.journey": "journey",
  "type.table": "line",
  "label.show": "bar",
  "label.format": "line",
  "label.total": "stacked-area",
  "mark.bar.radius": "bar",
  "mark.bar.width": "bar",
  "mark.color.point": "bar",
  "scale.color.sequential": "heatmap",
  "legend.continuous": "heatmap",
  "type.regression": "scatter",
  "data.sort": "bar",
  "data.timezone": "line",
  "data.transform": "line",
};

function hostType(feature) {
  if (TYPE_FOR[feature.id]) return TYPE_FOR[feature.id];
  if (feature.id.startsWith("mark.point.")) return "scatter";
  return "line";
}

function badgeOf(cell) {
  const note = cell.note || "";
  if (cell.status === "native" || cell.status === "partial" || cell.status === "unknown") return cell.status;
  if (cell.status === "plugin" || cell.status === "manual") return cell.status;
  if (cell.status === "none" && /CK3012/.test(note) && /accepted|warns|ignored/.test(note) && !/interaction\.select warns/.test(note)) {
    return "warns";
  }
  return cell.status || "unknown";
}

const POLAR_BASES = {
  "radial-bar": {
    version: "1",
    type: "radial-bar",
    data: [
      { desk: "Music", weeknight: 186, saturday: 210 },
      { desk: "Talk", weeknight: 74, saturday: 48 },
      { desk: "News", weeknight: 36, saturday: 22 },
      { desk: "Sky", weeknight: 18, saturday: 16 },
    ],
    encoding: { x: "desk", y: ["weeknight", "saturday"] },
    layout: { coordinate: "polar" },
    a11y: { alt: "Saturday music runs longer, and talk shrinks." },
  },
  rose: {
    version: "1",
    type: "rose",
    data: [
      { place: "Hale", listeners: 4200 },
      { place: "Mill", listeners: 3100 },
      { place: "Quay", listeners: 5600 },
      { place: "Ridge", listeners: 1800 },
    ],
    encoding: { x: "place", y: "listeners" },
    layout: { coordinate: "polar" },
    a11y: { alt: "Quay is the largest share of the evening audience." },
  },
};

function loadBases() {
  const text = readFileSync(join(publicDir, "llms.txt"), "utf8");
  const bases = {};
  for (const match of text.matchAll(/```json\n([\s\S]*?)```/g)) {
    const spec = JSON.parse(match[1]);
    bases[spec.type] = spec;
  }
  return { ...POLAR_BASES, ...bases };
}

function setPath(root, parts, value) {
  let cur = root;
  for (let i = 0; i < parts.length - 1; i++) {
    const key = parts[i];
    const next = cur[key];
    if (typeof next === "string") cur[key] = { field: next };
    else if (next == null || typeof next !== "object" || Array.isArray(next)) cur[key] = {};
    cur = cur[key];
  }
  const leaf = parts[parts.length - 1];
  if (typeof cur[leaf] === "string" && value && typeof value === "object" && !Array.isArray(value)) {
    cur[leaf] = { field: cur[leaf], ...value };
  } else {
    cur[leaf] = value;
  }
}

function addField(spec, field) {
  if (!Array.isArray(spec.data)) return;
  spec.data.forEach((row, index) => {
    if (row && typeof row === "object" && !(field in row)) row[field] = index % 2 === 0 ? "A" : "B";
  });
}

function demoValue(id, parts, literal) {
  if (literal != null) {
    if (literal === "true") return true;
    if (literal === "false") return false;
    if (/^-?\d+(\.\d+)?$/.test(literal)) return Number(literal);
    return literal;
  }
  const leaf = parts[parts.length - 1];
  if (id === "scale.nice" || leaf === "nice") return false;
  if (id === "annotation.trendline") return [{ type: "trendline", method: "mean", label: "Mean" }];
  if (id === "annotation.marker") return [{ type: "marker", x: "Q2", label: "Peak" }];
  if (id === "type.regression") return [{ type: "regression", method: "linear", band: true, label: "Fit" }];
  if (id === "axis.bands" || (leaf === "bands" && parts[0] === "axes")) return [{ from: "Q1", to: "Q2", label: "Window" }];
  if (id.startsWith("annotation.") || leaf === "annotations") {
    const axis = id.includes(".x") ? "x" : "y";
    return [{ type: "rule", axis, value: axis === "x" ? "Q2" : 50, label: "Mark" }];
  }
  if (id === "scale.domain" || id === "scale.domain.partial" || leaf === "domain") return [0, 80];
  if (id === "axis.ticks.values") return [20, 50];
  if (id === "axis.ticks.count" || leaf === "ticks") return 3;
  if (leaf === "padding" && parts.includes("scale")) return 0.08;
  if (leaf === "clamp" && parts.includes("scale")) return true;
  if (id === "layout.margin" || leaf === "padding") return { left: 48, right: 16, top: 12, bottom: 28 };
  if (leaf === "title") return parts.includes("x") ? "Quarter" : "Units";
  if (leaf === "subtitle") return "Two quarters";
  if (leaf === "rotate") return -40;
  if (leaf === "description") return "Units rose from Q1 to Q2.";
  if (leaf === "position" && parts.includes("legend")) return "bottom";
  if (leaf === "position") return parts.includes("y") ? "right" : "top";
  if (["labels", "values", "show", "reverse", "zero", "grid", "interactive", "crosshair", "keyboard", "dataTable", "connectNulls", "area", "gradient", "glow", "pan"].includes(leaf)) {
    return true;
  }
  if (leaf === "duration") return 200;
  if (leaf === "opacity" || leaf === "fillOpacity") return 0.7;
  if (leaf === "gap") return 0.35;
  if (leaf === "strokeWidth" || leaf === "pointSize" || leaf === "cornerRadius") return 4;
  if (leaf === "innerRadius" || leaf === "startAngle") return 0;
  if (leaf === "bins") return 4;
  if (leaf === "export") return ["png", "svg", "csv"];
  if (leaf === "maxRows") return 1;
  if (leaf === "scheme") return "teal";
  if (leaf === "midpoint") return 0;
  if (leaf === "thresholds") return [1, 3];
  if (leaf === "hide") return ["units"];
  if (leaf === "symbol") return "circle";
  if (leaf === "anchor") return "top-right";
  if (leaf === "align") return "center";
  if (leaf === "orient") return "vertical";
  if (leaf === "aspectRatio") return 2;
  if (leaf === "width" && parts.includes("size")) return 640;
  if (leaf === "locale") return "en-US";
  if (leaf === "timezone") return "America/New_York";
  if (leaf === "sort") return { by: "value", order: "descending" };
  if (id === "data.transform" || leaf === "transform") return [{ type: "window", field: "units", size: 2, op: "mean", as: "roll" }];
  if (leaf === "format") return "compact";
  if (leaf === "titlePosition") return "end";
  if (leaf === "titleRotate") return -20;
  if (leaf === "autoSkip") return false;
  if (leaf === "labelWidth") return 48;
  if (leaf === "labelLines") return 2;
  if (leaf === "tickMarks") return "outside";
  if (leaf === "tickLength") return 6;
  if (leaf === "line" && parts[0] === "axes") return { show: true, dash: "dashed", width: 1.5 };
  if (leaf === "width" && parts.includes("line")) return 2;
  if (leaf === "color" && parts[0] === "axes") return "#5c6b7a";
  if (leaf === "pointShape") return "diamond";
  if (id === "label.pie" && leaf === "labelPosition") return "outside";
  if (leaf === "labelPosition") return "top";
  if (leaf === "colorRules") return [{ color: "accent", gt: 0 }];
  if (leaf === "labelFormat") return "integer";
  if (leaf === "stackTotal") return true;
  if (leaf === "dash") return "dashed";
  if (leaf === "series" && parts.includes("tokens")) return ["#0066cc", "#c45c26"];
  if (leaf === "series") return "group";
  if (leaf === "color" && parts[0] === "encoding" && parts.length === 2) return "group";
  if (leaf === "range") return ["#d6e4f0", "#0066cc"];
  if (leaf === "stack") return "stack";
  if (leaf === "orientation") return "horizontal";
  if (leaf === "curve") return "monotone";
  if (leaf === "points") return "always";
  if (leaf === "sampling") return "lttb";
  if (leaf === "render") return "canvas";
  if (leaf === "layout") return "calendar";
  if (leaf === "shape") return "trapezoid";
  if (leaf === "linecap") return "round";
  if (leaf === "hover") return true;
  if (leaf === "navigator") return true;
  if (leaf === "sync") return "sales";
  if (leaf === "fields" && parts[0] === "tooltip") return ["units"];
  if (leaf === "crosshairLabel") return true;
  if (leaf === "select") return literal || "point";
  if (leaf === "zoom" || leaf === "brush") return "x";
  if (leaf === "animation") return { duration: 200 };
  if (leaf === "legend") return { show: true, position: "bottom" };
  if (leaf === "tooltip") return { show: true };
  if (parts[0] === "axes" && parts.length === 2) return { title: parts[1] === "x" ? "Quarter" : "Units" };
  if (leaf === "preset") return "midnight";
  if (leaf === "tokens") return { axis: "#5c6b7a" };
  if (["background", "surface", "negative", "axis"].includes(leaf)) return "#5c6b7a";
  if (leaf === "alt") return "Units rose in Q2.";
  if (leaf === "version") return "1";
  if (leaf === "volume") return "volume";
  if (leaf === "size" && parts[0] === "encoding") return "units";
  return null;
}

function concretePath(cell) {
  return (cell.apiPaths || []).find((path) => path && !path.startsWith("~"));
}

function applyFeature(spec, feature) {
  if (feature.id === "tooltip.custom") return false;
  if (feature.id === "mark.zindex") {
    spec.data = [
      { quarter: "Q1", units: 40, other: 22 },
      { quarter: "Q2", units: 55, other: 18 },
    ];
    spec.encoding = { x: "quarter", y: [{ field: "units", z: 2 }, { field: "other", z: 0 }] };
    spec.annotations = [{ type: "rule", axis: "y", value: 30, z: -1, label: "Floor" }];
    spec.a11y = { alt: "Units stay above the other series." };
    return true;
  }
  if (feature.id === "scale.symlog") {
    spec.encoding = { x: "quarter", y: { field: "units", scale: { type: "symlog", constant: 1 } } };
    spec.a11y = { alt: "Units rose in Q2, on a signed log." };
    return true;
  }
  if (feature.id === "scale.quantize") {
    spec.type = "heatmap";
    spec.data = [
      { bay: "Ash", bell: "02", kiln: -12 },
      { bay: "Elm", bell: "14", kiln: 80 },
      { bay: "Oak", bell: "14", kiln: 420 },
    ];
    spec.encoding = { x: "bell", y: "bay", color: { field: "kiln", scale: { type: "quantize", bins: 4 } } };
    spec.a11y = { alt: "Oak is the hottest bay." };
    return true;
  }
  if (feature.id === "axis.ticks.minor") {
    spec.axes = { y: { minorTicks: 1 } };
    return true;
  }
  if (feature.id === "axis.breaks") {
    spec.axes = { y: { breaks: [{ from: 45, to: 52 }] } };
    return true;
  }
  if (feature.id === "axis.offset") {
    spec.axes = { x: { crosses: 0, line: true }, y: { offset: 12 } };
    return true;
  }
  if (feature.id === "tooltip.format") {
    spec.encoding = { x: "quarter", y: { field: "units", format: { specifier: ",.0f" } } };
    spec.tooltip = {
      template: "{name} {value} {unit}",
      fields: [{ field: "units", format: { specifier: ",.0f" }, unit: "u" }],
    };
    return true;
  }
  if (feature.id === "tooltip.touch") {
    spec.tooltip = { pin: true, hit: 28 };
    return true;
  }
  if (feature.id === "animation.duration") {
    spec.animation = { duration: 280, easing: "spring" };
    return true;
  }
  if (feature.id === "interaction.drilldown") {
    const x = spec.encoding?.x;
    const key = typeof x === "string" ? x : x?.field || "quarter";
    const sample = Array.isArray(spec.data) ? spec.data.find((row) => row && row[key] != null)?.[key] : "Q1";
    spec.interaction = {
      ...(spec.interaction && typeof spec.interaction === "object" ? spec.interaction : {}),
      drilldown: {
        key,
        children: {
          [String(sample ?? "Q1")]: {
            version: "1",
            type: "bar",
            data: [
              { name: "East", units: 12 },
              { name: "West", units: 9 },
            ],
            encoding: { x: "name", y: "units" },
            a11y: { alt: "East leads West in this category." },
          },
        },
      },
    };
    return true;
  }
  if (feature.id === "layout.facet") {
    spec.data = [
      { quarter: "Q1", region: "North", units: 40 },
      { quarter: "Q2", region: "North", units: 55 },
      { quarter: "Q1", region: "South", units: 22 },
      { quarter: "Q2", region: "South", units: 31 },
    ];
    spec.encoding = { x: "quarter", y: ["units", "cost"] };
    spec.data.forEach((row, index) => {
      row.cost = 10 + index;
    });
    spec.layout = { facet: { field: "region", columns: 2, scales: "shared", legend: "shared" } };
    spec.a11y = { alt: "North stays above South in both quarters." };
    return true;
  }
  if (feature.id === "layout.concat") {
    spec.layout = {
      concat: {
        direction: "vertical",
        views: [
          {
            version: "1",
            type: "bar",
            title: "Units",
            data: [
              { quarter: "Q1", units: 40 },
              { quarter: "Q2", units: 55 },
            ],
            encoding: { x: "quarter", y: "units" },
            a11y: { alt: "Units rose in Q2." },
          },
          {
            version: "1",
            type: "line",
            title: "Cost",
            data: [
              { quarter: "Q1", cost: 18 },
              { quarter: "Q2", cost: 14 },
            ],
            encoding: { x: "quarter", y: "cost" },
            a11y: { alt: "Cost fell in Q2." },
          },
        ],
      },
    };
    spec.a11y = { alt: "Units rose while cost fell." };
    return true;
  }
  if (feature.id === "layout.breakpoints") {
    spec.size = { width: 320, height: 220 };
    spec.encoding = { ...(spec.encoding || {}), y: ["units", "cost"] };
    if (Array.isArray(spec.data)) {
      spec.data.forEach((row, index) => {
        if (row && typeof row === "object") row.cost = 12 + index * 3;
      });
    }
    spec.layout = { breakpoints: [{ maxWidth: 480, legend: false }] };
    spec.a11y = { alt: "The legend hides below 480px." };
    return true;
  }
  if (feature.id === "layout.polar.coords") {
    spec.layout = { ...(spec.layout && typeof spec.layout === "object" ? spec.layout : {}), coordinate: "polar" };
    return true;
  }
  if (feature.id === "format.rtl") {
    spec.title = "الوحدات";
    spec.layout = { direction: "rtl" };
    spec.a11y = { alt: "Units rose in Q2, laid out right to left." };
    return true;
  }
  if (feature.id === "data.hierarchy") {
    spec.type = "treemap";
    spec.data = [{ name: "Ads", value: 40, children: [{ name: "Search", value: 25 }, { name: "Social", value: 15 }] }];
    spec.encoding = { x: "name", y: "value" };
    spec.a11y = { alt: "Search is most of Ads." };
    return true;
  }
  const path = concretePath(feature.cells.chartkit);
  if (!path) return feature.id.startsWith("type.");
  if (path === "ChartKitChartSpecV1") return false;
  let body = path.replace(/^ChartKitChartSpecV1\./, "");
  let literal = null;
  const eq = body.indexOf("=");
  if (eq !== -1) {
    literal = body.slice(eq + 1);
    body = body.slice(0, eq);
  }
  const parts = body.split(".").filter(Boolean);
  if (parts.length === 0) return false;
  if (parts[0] === "annotations") {
    spec.annotations = demoValue(feature.id, ["annotations"], null);
    return true;
  }
  const value = demoValue(feature.id, parts, literal);
  if (value == null) return false;
  setPath(spec, parts, value);
  if (value === "group") addField(spec, "group");
  if (feature.id === "type.finance.volume") addField(spec, "volume");
  if (feature.id === "type.bubble") {
    spec.data.forEach((row, index) => {
      row.size = 4 + index * 6;
    });
    spec.encoding.size = "size";
  }
  if (parts[0] === "axes" && (parts.includes("titlePosition") || parts.includes("titleRotate"))) {
    const axis = spec.axes?.[parts[1]];
    if (axis && typeof axis === "object") axis.title = parts[1] === "x" ? "Quarter" : "Units";
  }
  if (parts.includes("axis") && (value === "y2" || spec.encoding?.y?.axis === "y2")) {
    spec.axes = { ...spec.axes, y2: { title: "Other" } };
  }
  if (parts[0] === "encoding" && parts[1] === "color" && parts.includes("range")) {
    const color = spec.encoding.color;
    if (color && typeof color === "object" && !color.field) color.field = "units";
  }
  if (feature.id === "data.columns") {
    spec.data = { columns: { quarter: ["Q1", "Q2"], units: [40, 55] } };
  }
  if (feature.id === "data.large") {
    spec.render = "canvas";
    spec.data = { columns: { quarter: ["Q1", "Q2"], units: [40, 55] }, sampling: "lttb" };
  }
  if (feature.id === "data.timezone") {
    spec.data = [
      { t: "2026-03-08T05:00:00Z", load: 40 },
      { t: "2026-03-08T06:00:00Z", load: 42 },
      { t: "2026-03-08T07:00:00Z", load: 48 },
      { t: "2026-03-08T08:00:00Z", load: 45 },
    ];
    spec.encoding = { x: { field: "t", type: "temporal" }, y: "load" };
    spec.timezone = "America/New_York";
    spec.a11y = { alt: "Load stepped across the New York spring-forward." };
  }
  if (feature.id === "data.transform") {
    spec.data = [
      { day: "2026-02-01", units: 10 },
      { day: "2026-02-02", units: 14 },
      { day: "2026-02-03", units: 12 },
      { day: "2026-02-04", units: 18 },
    ];
    spec.encoding = { x: { field: "day", type: "temporal" }, y: ["units", "roll"] };
    spec.transform = [{ type: "window", field: "units", size: 2, op: "mean", as: "roll" }];
    spec.a11y = { alt: "Units with a two-day rolling mean." };
  }
  if (feature.id === "data.sort") {
    spec.sort = { by: "value", order: "descending" };
  }
  return true;
}

function accept(spec) {
  const type = typeof spec.type === "string" ? spec.type : "";
  const result = PHASE4.has(type) ? validatePhase4(spec) : validate(spec);
  if (!result.ok) return result.errors?.map((error) => error.message).join("; ") || "invalid";
  if ((result.warnings || []).some((warning) => warning.code === "CK3012")) return "CK3012";
  let svg = "";
  try {
    svg = render(spec);
  } catch (error) {
    return error instanceof Error ? error.message : "render threw";
  }
  if (!svg || svg.includes("ck-chart-error")) return "ck-chart-error";
  return null;
}

function buildSpec(feature, bases) {
  const badge = badgeOf(feature.cells.chartkit);
  if (String(feature.id).startsWith("type.map.")) return null;
  if (badge !== "native" && badge !== "partial") return null;
  const type = hostType(feature);
  const base = bases[type];
  if (!base) return null;
  const spec = feature.id === "type.heatmap.calendar"
    ? {
        version: "1",
        type: "heatmap",
        data: [
          { date: "2026-01-01", value: 1 },
          { date: "2026-01-02", value: 4 },
          { date: "2026-01-03", value: 2 },
        ],
        encoding: { x: { field: "date", type: "temporal" }, color: { field: "value" } },
        mark: { layout: "calendar" },
        a11y: { alt: "Activity peaked on January 2." },
        size: { width: 640, height: 260 },
      }
    : structuredClone(base);
  if (!spec.size) spec.size = { width: 640, height: 260 };
  const applied = feature.id === "type.heatmap.calendar" ? true : applyFeature(spec, feature);
  if (!applied && !feature.id.startsWith("type.")) return null;
  const problem = accept(spec);
  if (problem) return problem;
  return spec;
}

function publishPaths(paths) {
  return (paths || []).filter((path) => path && !path.startsWith("~[") && path.length < 180);
}

function publishCell(cell) {
  const out = {
    status: cell.status,
    tier: cell.tier ?? null,
    apiPaths: publishPaths(cell.apiPaths),
    verified: cell.verified,
    strength: cell.strength,
    source: (cell.evidence || []).map((item) => item.loc).filter(Boolean),
  };
  // A source with no line number is a pointer to the file as a whole. Say so, so a page can link to the file.
  const fileOnly = (cell.evidence || []).filter((item) => item.fileOnly && item.loc).map((item) => item.loc);
  if (fileOnly.length) out.fileOnly = fileOnly;
  // An evidence entry with no citable line: the claim rests on the cell's other evidence.
  if ((cell.evidence || []).some((item) => item.noSource)) out.noSource = (cell.evidence || []).filter((item) => item.noSource).map((item) => item.path);
  if (cell.note) out.note = cell.note;
  if (cell.assessed) out.assessed = cell.assessed;
  return out;
}

function addSynonym(index, name, id) {
  const key = String(name || "").trim();
  if (key.length < 2 || key.length > 140) return;
  if (/^[~\\^$]|[\[\]()*+?]/.test(key)) return;
  const list = index.get(key) || [];
  if (!list.includes(id)) list.push(id);
  index.set(key, list);
}

function pathKeys(path) {
  if (!path || path.startsWith("~[")) return [];
  if (path.startsWith("~")) {
    const body = path.slice(1);
    if (/[\\[(]/.test(body)) return [];
    return body.split("|").map((part) => part.trim()).filter((part) => /^[A-Za-z_][\w.-]*$/.test(part) && part.length >= 3);
  }
  const noEq = path.split("=")[0];
  const stripped = noEq
    .replace(/^ChartKitChartSpecV1\./, "")
    .replace(/^ChartConfiguration\.options\./, "")
    .replace(/^ChartConfiguration\./, "")
    .replace(/^Options\./, "");
  const keys = [noEq, stripped];
  const parts = stripped.split(".");
  if (parts.length >= 2) keys.push(parts.slice(-2).join("."), parts.slice(-3).join("."));
  const stop = new Set(["type", "data", "show", "text", "value", "label", "name", "line", "bar", "size", "color", "axis", "mark", "true", "false", "options"]);
  return keys.filter((key) => {
    if (!key || key.length < 3 || key.length > 140) return false;
    const last = key.split(".").pop();
    if (key.includes(".")) return true;
    return !stop.has(last);
  });
}

function probeTokens(probe) {
  if (!probe || typeof probe !== "string") return [];
  return probe
    .replace(/\\[bBdDwWsS]/g, " ")
    .split("|")
    .map((part) => part.replace(/[\\^$.*+?()[\]{}]/g, "").trim())
    .filter((part) => /^[A-Za-z][A-Za-z0-9 _./-]{1,48}$/.test(part));
}

const chartkitCommit = execSync("git rev-parse --short=12 HEAD", { cwd: join(docsRoot, "..") }).toString().trim();

const rivalsChecked = JSON.parse(readFileSync(matrixPath, "utf8")).dateChecked;

function markdown(feature, libraries, commit = chartkitCommit) {
  const lines = [`# ${feature.label}`, "", `ChartKit: **${feature.badge}**`, "", feature.desc, ""];
  const cell = feature.cells.chartkit;
  lines.push(`Matrix status: \`${cell.status}\`. Verification: \`${cell.verified}\` (${cell.strength}).`);
  if (cell.note) lines.push("", cell.note);
  if (cell.source?.length) lines.push("", `Source: ${cell.source.join(", ")}`);
  if (feature.spec) {
    lines.push("", "## ChartKit spec", "", "```json", JSON.stringify(feature.spec, null, 2), "```", "", "This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.");
  } else if (feature.id === "type.map.tiles") {
    lines.push("", "No spec snippet. `@chartkitdev/geo` draws choropleth and point maps. It does not draw a tile or slippy base layer.");
  } else if (feature.id === "type.map.choropleth" || feature.id === "type.map.points") {
    lines.push("", "No spec snippet from core `validate()`. `@chartkitdev/geo` renders this type. Install it with `npm install @chartkitdev/geo`. It is not in the line or all bundles. Its own `validate()` reports CK3050–CK3056.");
  } else if (feature.badge === "warns") {
    lines.push("", "No spec snippet. The option is accepted and `validate()` warns. It is not drawn.");
  } else if (feature.badge === "none") {
    lines.push("", "No spec snippet. ChartKit does not support this feature.");
  } else if (feature.badge === "unknown") {
    lines.push("", "No spec snippet. This ChartKit cell is unknown.");
  } else {
    lines.push("", "No spec snippet. This row is not a single option that `validate()` can show.");
  }
  lines.push("", "## Other libraries", "", "| Library | Status | Option | Verification | Source |", "|---|---|---|---|---|");
  for (const library of libraries) {
    if (library.id === "chartkit") continue;
    const other = feature.cells[library.id];
    const option = (other.apiPaths || []).slice(0, 2).join(", ").replaceAll("|", "\\|") || "—";
    const source = (other.source || []).slice(0, 2).join(", ").replaceAll("|", "\\|") || "—";
    const note = other.note ? ` ${other.note.replaceAll("|", "\\|")}` : "";
    lines.push(`| ${library.name} | ${other.status}${other.tier ? ` (${other.tier})` : ""} | ${option} | ${other.verified} (${other.strength}) | ${source}${note} |`);
  }
  lines.push("", `Other libraries were checked on ${rivalsChecked} against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against ${commit}.`, "", "https://chartkit.dev/features.json", "");
  return lines.join("\n");
}

function main() {
  const matrix = JSON.parse(readFileSync(matrixPath, "utf8"));
  const bases = loadBases();
  const synonyms = new Map();
  const skipped = [];
  const features = matrix.features.map((feature) => {
    const cells = {};
    for (const [id, cell] of Object.entries(feature.cells)) cells[id] = publishCell(cell);
    const built = buildSpec(feature, bases);
    const spec = built && typeof built === "object" ? built : null;
    if (typeof built === "string") skipped.push(`${feature.id}: ${built}`);
    const published = {
      id: feature.id,
      category: feature.category,
      label: feature.label,
      desc: feature.desc,
      agentRelevance: feature.agentRelevance,
      badge: badgeOf(feature.cells.chartkit),
      spec,
      cells,
    };
    addSynonym(synonyms, feature.label, feature.id);
    addSynonym(synonyms, feature.label.toLowerCase(), feature.id);
    for (const part of feature.label.split("/")) addSynonym(synonyms, part.trim().toLowerCase(), feature.id);
    for (const token of probeTokens(feature.probe)) addSynonym(synonyms, token, feature.id);
    for (const cell of Object.values(feature.cells)) {
      for (const path of cell.apiPaths || []) {
        for (const key of pathKeys(path)) addSynonym(synonyms, key, feature.id);
      }
    }
    return published;
  });

  const axisTitle = features.find((feature) => feature.id === "axis.title");
  if (axisTitle?.cells.chartjs?.status === "native") {
    for (const name of ["scales.x.title", "scales.y.title", "options.scales.x.title", "options.scales.x.title.text"]) {
      addSynonym(synonyms, name, "axis.title");
    }
  }

  const synonymObject = Object.fromEntries([...synonyms.entries()].sort(([a], [b]) => a.localeCompare(b)));
  const payload = {
    schemaVersion: "1.0.0",
    generated: matrix.dateChecked,
    methodology: "https://chartkit.dev/features#method",
    chartkitCommit,
    chartkitRechecked: "2026-10-19",
    dateChecked: matrix.dateChecked,
    synonymsNote:
      "Keys are feature labels, absence-probe tokens, and recorded api paths. Regex absence probes are omitted. scales.x.title and scales.y.title are conventional Chart.js names for axis.title; that cell's recorded evidence is a grep (~title), not a type-checked path.",
    schema: matrix.schema,
    libraries: publishLibraries(matrix.libraries, matrix.dateChecked),
    notScored: matrix.notScored,
    taxonomy: matrix.taxonomy,
    features,
    dashboards: JSON.parse(readFileSync(join(docsRoot, "data/dashboards.json"), "utf8")),
    synonyms: synonymObject,
    coverage: matrix.coverage,
    converters: {
      package: "@chartkitdev/convert",
      published: false,
      sources: ["chartjs", "recharts", "echarts"],
      demo: "https://chartkit.dev/convert",
      guides: [
        "https://chartkit.dev/docs/migrate/chartjs",
        "https://chartkit.dev/docs/migrate/recharts",
        "https://chartkit.dev/docs/migrate/echarts",
      ],
      note: "Chart.js, Recharts, and ECharts configs convert to a ChartKit spec. Output is passed through validate() and repair(). Unsupported options return structured warnings.",
    },
  };

  const rivalsOnly = process.argv.includes("--rivals-only");
  const kept = new Map();
  if (rivalsOnly) {
    const previous = JSON.parse(readFileSync(join(publicDir, "features.json"), "utf8"));
    const before = new Map(previous.features.map((feature) => [feature.id, feature]));
    for (const feature of features) {
      const old = before.get(feature.id);
      if (!old) throw new Error(`--rivals-only: ${feature.id} is not in the published features.json`);
      feature.badge = old.badge;
      feature.spec = old.spec;
      feature.cells.chartkit = old.cells.chartkit;
      const path = join(featureDir, `${feature.id}.md`);
      const text = readFileSync(path, "utf8");
      const cut = text.indexOf("\n## Other libraries\n");
      if (cut < 0) throw new Error(`--rivals-only: ${path} has no "## Other libraries" section`);
      kept.set(feature.id, text.slice(0, cut));
    }
    payload.chartkitCommit = previous.chartkitCommit;
    payload.chartkitRechecked = previous.chartkitRechecked;
    payload.libraries = payload.libraries.map((library) => {
      const old = previous.libraries.find((item) => item.id === library.id);
      if (!old) throw new Error(`--rivals-only: ${library.id} is not in the published features.json`);
      // Bundle bytes come from measured-sizes.json, not from the matrix. They are not republished here.
      return library.id === "chartkit" ? old : { ...library, bundleGzip: old.bundleGzip };
    });
  }

  mkdirSync(featureDir, { recursive: true });
  for (const file of readdirSync(featureDir)) {
    if (file.endsWith(".md")) rmSync(join(featureDir, file));
  }
  const json = `${JSON.stringify(payload)}\n`;
  writeFileSync(join(publicDir, "features.json"), json);
  for (const feature of features) {
    const text = markdown(feature, matrix.libraries, rivalsOnly ? payload.chartkitCommit : chartkitCommit);
    const head = kept.get(feature.id);
    writeFileSync(join(featureDir, `${feature.id}.md`), head === undefined ? text : head + text.slice(text.indexOf("\n## Other libraries\n")));
  }

  const withSpec = features.filter((feature) => feature.spec).length;
  const stale = features.filter((feature) => /createRenderer\(\[line\]\) ignores/.test(feature.cells.chartkit.note || ""));
  if (stale.length) {
    console.error(stale.map((feature) => feature.id).join("\n"));
    throw new Error("ChartKit notes still say createRenderer([line]) ignores an option");
  }
  const labels = features.find((feature) => feature.id === "label.show");
  if (labels?.badge !== "native" || labels.cells.chartkit.status !== "native") {
    throw new Error("label.show must be native");
  }
  if (!synonymObject["xAxis.name"]?.includes("axis.title") || !synonymObject["scales.x.title"]?.includes("axis.title")) {
    throw new Error("synonyms missing axis title lookups");
  }
  const chartkitLib = payload.libraries.find((library) => library.id === "chartkit");
  const measured = JSON.parse(readFileSync(measuredPath, "utf8"));
  if (rivalsOnly) {
    console.log(`features.json ${json.length} bytes, ${features.length} features, rivals only: ChartKit cells, badges, specs and library entry kept as published`);
    return;
  }
  if (chartkitLib?.bundleGzip?.minimalLine !== measured.sizeScript.measured.line) {
    throw new Error("features.json ChartKit line gzip was not taken from the size measurement");
  }
  if (chartkitLib.bundleGzip.minimalLine === chartkitLib.bundleGzip.priorExtract?.minimalLine) {
    throw new Error("features.json ChartKit line gzip still matches the older matrix extract");
  }
  console.log(`features.json ${json.length} bytes, ${features.length} features, ${withSpec} specs, ${Object.keys(synonymObject).length} synonyms`);
  if (skipped.length) console.log(`snippets omitted: ${skipped.length}\n${skipped.slice(0, 40).join("\n")}`);
}

main();
