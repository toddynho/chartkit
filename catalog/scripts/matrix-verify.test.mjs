import assert from "node:assert/strict";
import { test } from "node:test";
import { absenceRegex, grepScore, isSubject, pathNeedle, serializeMatrix } from "./matrix-verify.mjs";

test("absence probe matches identifiers and literals, not prose", () => {
  const probe = new RegExp(absenceRegex("donut"), "i");
  assert.ok(probe.test("    donutHole?: number;"));
  assert.ok(probe.test("type: 'donut' | 'pie'"));
  assert.ok(probe.test("export interface DonutChartProps {"));
  assert.ok(!probe.test(" * A donut is a pie with a hole."));
});

test("a grep line must show the identifier as a name", () => {
  const table = /table/i;
  assert.equal(grepScore("export class Table extends ChartBase {", table), 4);
  assert.equal(grepScore("export function dataTableToCsv(data: DataTable): string;", table), 1);
  assert.equal(grepScore(" * the legend table is drawn below", table), 1);
  assert.equal(grepScore("    tableCaption?: string;", table), 2);
  assert.equal(grepScore("    showTable?: boolean;", table), 2);
  assert.equal(grepScore("nothing here", table), 0);
});

test("the subject of a line is what it declares", () => {
  assert.ok(isSubject("    tickFormat?: string;", /tickFormat/i));
  assert.ok(isSubject("export declare function createChart(el: HTMLElement): IChartApi;", /createChart/i));
  assert.ok(isSubject('  | "symlog"', /symlog/i));
  assert.ok(!isSubject("export declare function tooltipHtml(ctx: Ctx, pagination: Pagination): string;", /pagination/i));
  assert.ok(!isSubject(" * pagination of the legend", /pagination/i));
});

test("a path pointer shows the property, and keeps the literal for the literal check", () => {
  const typed = pathNeedle("series.type=networkgraph");
  assert.equal(typed.text, "type");
  assert.equal(typed.literal, "networkgraph");
  assert.deepEqual(typed.parents, ["series"]);
  assert.ok(typed.regex.test("        type: \"networkgraph\";"));
  const bundled = pathNeedle("AreaChart");
  assert.ok(bundled.regex.test("declare const AreaChart$1: React.FC<AreaChartProps>;"));
  assert.ok(!bundled.regex.test("declare const SparkAreaChart: React.FC;"));
});

test("matrix.json keeps two-space indent and escaped non-ASCII", () => {
  assert.equal(serializeMatrix({ note: "a — b" }), '{\n  "note": "a \\u2014 b"\n}\n');
});
