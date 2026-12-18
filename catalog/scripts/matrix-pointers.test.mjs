/**
 * Static checks on the committed matrix.json. No packages are installed: each name-matched
 * pointer carries the text of the line it cites (evidence[].text), and these tests grade
 * that text. `npm run matrix:verify -- --pinned --check` is what confirms the text is
 * still what the release has on that line.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { PASSING, gradeLine, gradePointer, isDeclarationFile, onSurface } from "./matrix-grep-grade.mjs";

const matrix = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "../data/matrix/matrix.json"), "utf8"));

function* rivalEvidence() {
  for (const feature of matrix.features) {
    for (const [library, cell] of Object.entries(feature.cells)) {
      if (library === "chartkit") continue;
      for (const evidence of cell.evidence || []) yield { id: `${feature.id} / ${library}`, library, cell, evidence };
    }
  }
}

const isTypeFile = (loc) => typeof loc === "string" && !loc.startsWith("plot-schema.json") && !/package\.json$/.test(loc);

test("every name-matched pointer cites a line that declares the name", () => {
  const problems = [];
  for (const { id, library, evidence } of rivalEvidence()) {
    if (evidence.kind !== "dts-grep") continue;
    if (evidence.noSource) {
      if (evidence.loc) problems.push(`${id}: marked noSource but still has a loc`);
      continue;
    }
    const match = /^(.+?):(\d+)$/.exec(evidence.loc || "");
    if (!match) {
      problems.push(`${id}: /${evidence.path}/ has no file:line (${evidence.loc ?? "no loc"}) and is not marked noSource`);
      continue;
    }
    const [, file] = match;
    if (!isDeclarationFile(file)) problems.push(`${id}: ${file} is not a declaration file`);
    else if (!onSurface(library, file)) problems.push(`${id}: ${file} is outside the library's public option types`);
    if (typeof evidence.text !== "string" || !evidence.text) {
      problems.push(`${id}: no recorded line text for ${evidence.loc}`);
      continue;
    }
    const { grade } = gradeLine(evidence.text, new RegExp(evidence.path, "i"));
    if (!PASSING.has(grade)) problems.push(`${id}: ${evidence.loc} is graded "${grade}": ${evidence.text.slice(0, 80)}`);
  }
  assert.deepEqual(problems, []);
});

test("a source without a line number is marked file-only", () => {
  const problems = [];
  for (const { id, evidence } of rivalEvidence()) {
    if (!isTypeFile(evidence.loc)) continue;
    const hasLine = /:\d+$/.test(evidence.loc);
    if (!hasLine && !evidence.fileOnly) problems.push(`${id}: ${evidence.loc} has no line and no fileOnly mark`);
    if (hasLine && evidence.fileOnly) problems.push(`${id}: ${evidence.loc} has a line but is marked fileOnly`);
  }
  assert.deepEqual(problems, []);
});

test("a cell with a status has a source, or says why it needs none", () => {
  const problems = [];
  for (const { id, cell } of (function* cells() {
    for (const feature of matrix.features) for (const [library, cell] of Object.entries(feature.cells)) if (library !== "chartkit") yield { id: `${feature.id} / ${library}`, cell };
  })()) {
    if (cell.status === "unknown" || cell.status === "none") continue;
    const citable = (cell.evidence || []).filter((item) => !item.noSource && (item.loc || item.url || item.kind === "npm"));
    if (!citable.length) problems.push(`${id}: status ${cell.status} with nothing to cite`);
  }
  assert.deepEqual(problems, []);
});

test("the grader rejects the pointers found wrong in the 2026-12-03 sample", () => {
  // Nivo "compact number format" pointed at an import line.
  assert.equal(gradeLine("import { ValueFormat } from '@nivo/core';", /format/i).grade, "import");
  // ECharts "canvas rendering" pointed into the heatmap layer, an internal class.
  assert.equal(gradePointer("echarts", "echarts/types/src/chart/heatmap/HeatmapLayer.d.ts", 4, ["", "", "", "    canvas: HTMLCanvasElement;"], /canvas/i).grade, "internal");
  // Mermaid "click events" pointed at a theme file, with no line.
  assert.equal(gradePointer("mermaid", "mermaid/dist/themes/theme-redux.d.ts", null, [], /click/i).grade, "file-only");
  assert.equal(gradePointer("mermaid", "mermaid/dist/themes/theme-redux.d.ts", 3, ["", "", "    clickColor: string;"], /click/i).grade, "internal");
});

test("the grader tells a declaration from a mention", () => {
  assert.equal(gradeLine("    tickFormat?: string;", /tickFormat/i).grade, "declares");
  assert.equal(gradeLine("    showTable?: boolean;", /table/i).grade, "declares-part");
  assert.equal(gradeLine('    curve?: "basis" | "step";', /step/i).grade, "literal");
  assert.equal(gradeLine("    'scale.band': ScaleComponent<BandOptions>;", /band/i).grade, "declares");
  assert.equal(gradeLine("export declare function tooltipHtml(ctx: Ctx, pagination: Pagination): string;", /pagination/i).grade, "mention");
  assert.equal(gradeLine("export * from './series/markerOptions';", /marker/i).grade, "reexport");
  assert.equal(gradeLine("    protected _dataTable: HTMLTableElement;", /dataTable/i).grade, "private");
  assert.equal(gradeLine(" * the legend table is drawn below", /table/i).grade, "comment");
  assert.equal(gradeLine('      "description": "Font style of the title."', /title/i).grade, "comment");
});
