#!/usr/bin/env node
/**
 * Bring the files derived from catalog/data/matrix/matrix.json back in line with it.
 *
 *   node catalog/scripts/matrix-derive.mjs           rewrite
 *   node catalog/scripts/matrix-derive.mjs --check   exit 1 if anything would change
 *
 * Rewrites, for the 20 other libraries only:
 *   - matrix.json  `coverage` (all 21 libraries; a count, not a claim)
 *   - matrix.csv   one row per feature and library
 *   - features.md  the symbol grid, the version column and the coverage line
 *   - conflicts.md the cells that are still unknown
 *
 * ChartKit rows in matrix.csv and the ChartKit column in features.md are left
 * exactly as they are: those files carry an older ChartKit export on purpose
 * (see the note at the top of features.md). The original build script that
 * wrote these files is not in this repository; this script reproduces its
 * output for the other libraries byte for byte.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { serializeMatrix } from "./matrix-verify.mjs";

const dir = join(dirname(fileURLToPath(import.meta.url)), "../data/matrix");
const check = process.argv.includes("--check");
const matrix = JSON.parse(readFileSync(join(dir, "matrix.json"), "utf8"));
const libraries = matrix.libraries;
const changed = [];

function write(name, next) {
  const path = join(dir, name);
  const prev = existsSync(path) ? readFileSync(path, "utf8") : "";
  if (prev === next) return;
  changed.push(name);
  if (!check) writeFileSync(path, next);
}

// coverage
const STATUSES = ["native", "partial", "plugin", "manual", "none"];
const coverage = { cells: 0, strong: 0, weak: 0, absence: 0, unknown: 0, byStatus: {}, perLibrary: {} };
for (const library of libraries) coverage.perLibrary[library.id] = { strong: 0, weak: 0, absence: 0, unknown: 0, native: 0, partial: 0, plugin: 0, manual: 0, none: 0 };
for (const feature of matrix.features) {
  for (const library of libraries) {
    const cell = feature.cells[library.id];
    const per = coverage.perLibrary[library.id];
    coverage.cells += 1;
    coverage[cell.strength] += 1;
    per[cell.strength] += 1;
    coverage.byStatus[cell.status] = (coverage.byStatus[cell.status] || 0) + 1;
    if (STATUSES.includes(cell.status)) per[cell.status] += 1;
  }
}
matrix.coverage = coverage;
write("matrix.json", serializeMatrix(matrix));

// matrix.csv
const quote = (value) => {
  const text = String(value ?? "");
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};
const csvPath = join(dir, "matrix.csv");
const csvRows = readFileSync(csvPath, "utf8").split("\r\n");
let row = 1;
for (const feature of matrix.features) {
  for (const library of libraries) {
    const index = row;
    row += 1;
    if (library.id === "chartkit") continue;
    const cell = feature.cells[library.id];
    const existing = csvRows[index] || "";
    if (!existing.startsWith(`${quote(feature.id)},`)) throw new Error(`matrix.csv row ${index + 1} is not ${feature.id}`);
    csvRows[index] = [
      feature.id,
      feature.category,
      feature.label,
      feature.agentRelevance,
      library.id,
      library.version,
      cell.status,
      cell.assessed ?? "",
      cell.tier ?? "",
      (cell.apiPaths || []).join(" | "),
      (cell.evidence || []).filter((item) => !item.noSource).map((item) => (item.loc ? item.loc + (item.fileOnly ? " (file only)" : "") : item.url ?? item.path)).filter(Boolean).join(" | "),
      cell.verified,
      cell.strength,
      cell.note ?? "",
    ].map(quote).join(",");
  }
}
write("matrix.csv", csvRows.join("\r\n"));

// features.md
const SYMBOL = { native: "●", partial: "◐", plugin: "⊕", manual: "✎", none: "·", unknown: "?" };
const symbolOf = (cell) => SYMBOL[cell.status] + (cell.tier === "ent" ? "ᴱ" : cell.tier ? "ᴾ" : "");
const md = readFileSync(join(dir, "features.md"), "utf8").split("\n");
const percent = (count) => `${((count / coverage.cells) * 100).toFixed(1)}%`;
for (let i = 0; i < md.length; i += 1) {
  const line = md[i];
  const id = /<sub>`([^`]+)`/.exec(line)?.[1];
  const feature = id && matrix.features.find((item) => item.id === id);
  if (feature && line.startsWith("| **")) {
    const parts = line.split(" | ");
    libraries.forEach((library, column) => {
      if (library.id === "chartkit") return;
      const last = column === libraries.length - 1;
      parts[column + 1] = symbolOf(feature.cells[library.id]) + (last ? " |" : "");
    });
    md[i] = parts.join(" | ");
    continue;
  }
  if (line.startsWith("Coverage: ")) {
    md[i] = line.replace(/^Coverage: [^.]*\.[^.]*\.[^.]*\.[^.]*\.[^.]*\./, `Coverage: ${percent(coverage.strong)} strong (type-checked path / schema / runtime probe / licence file), ${percent(coverage.weak)} weak (identifier grep, plugin on npm, escape-hatch only, docs), ${percent(coverage.absence)} absence-verified "none", ${percent(coverage.unknown)} unknown.`);
    continue;
  }
  if (line.startsWith("Checked ") && line.includes("features in")) {
    md[i] = line.replace(/^Checked \S+?\./, `Checked ${matrix.dateChecked} (other libraries).`);
    continue;
  }
  const code = /^\| ([A-Z0-9]{2}) \| /.exec(line)?.[1];
  if (code && code !== "CK") {
    const cells = line.split(" | ");
    const library = libraries.find((item) => cells[1] === item.name || cells[1].startsWith(item.name));
    const byOrder = libraries[md.slice(0, i).filter((text) => /^\| [A-Z0-9]{2} \| /.test(text)).length];
    const target = library || byOrder;
    if (target && target.id !== "chartkit") {
      cells[2] = target.id === "agcharts" ? `${target.version} (ent ${target.version})` : target.version;
      md[i] = cells.join(" | ");
    }
  }
}
write("features.md", md.join("\n"));

// conflicts.md: every cell that is still unknown
const reportPath = join(dir, "verify-report.json");
const report = existsSync(reportPath) ? JSON.parse(readFileSync(reportPath, "utf8")) : null;
const firstHit = new Map((report?.unknownCells || []).map((item) => [`${item.feature}|${item.library}`, item.firstHit]));
const unknown = [];
for (const feature of matrix.features) {
  for (const library of libraries) {
    const cell = feature.cells[library.id];
    if (library.id !== "chartkit" && cell.status === "unknown") unknown.push({ feature, library, cell });
  }
}
const conflicts = unknown.filter((item) => item.cell.verified === "conflict");
const escape = (text) => String(text || "").replaceAll("|", "\\|");
const out = [
  "# Cells that are still unknown",
  "",
  `${unknown.length} cells in the 20 other libraries, as of ${matrix.dateChecked}. Each is status=unknown in matrix.json, with the author's claim (if any) in \`assessed\` and a note saying what was checked. ${conflicts.length} of them are conflicts: a "none" claim whose absence probe still matches something that a reader could not rule out.`,
  "",
  "To resolve one, read the note, check the release named in `libraries[].version`, then set the status with evidence in matrix.json and run `npm run matrix:verify -- --check` and `node catalog/scripts/matrix-derive.mjs`.",
  "",
  "| Row | Library | Assessed | Kind | Probe hit | Note |",
  "|---|---|---|---|---|---|",
  ...unknown.map(({ feature, library, cell }) => `| ${feature.id} | ${library.id} | ${cell.assessed ?? "—"} | ${cell.verified} | ${escape(firstHit.get(`${feature.id}|${library.id}`) || "—")} | ${escape(cell.note)} |`),
  "",
];
write("conflicts.md", out.join("\n"));

console.log(`${check ? "would change" : "wrote"}: ${changed.length ? changed.join(", ") : "nothing"}`);
console.log(JSON.stringify({ cells: coverage.cells, strong: coverage.strong, weak: coverage.weak, absence: coverage.absence, unknown: coverage.unknown, byStatus: coverage.byStatus }));
if (check && changed.length) process.exit(1);
