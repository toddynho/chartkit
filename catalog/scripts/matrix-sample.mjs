#!/usr/bin/env node
/**
 * Draw a seeded, stratified random sample of rival cells for a hand audit.
 *
 *   node catalog/scripts/matrix-sample.mjs --seed 20261128 --native 15 --other 15 --resolved 10 [--base <git ref>]
 *
 * native: cells whose status is native. other: partial, plugin, manual or none.
 * resolved: cells that were unknown in matrix.json at --base (default origin/main) and are not now.
 * The three strata do not overlap: a resolved cell is never drawn for the first two.
 * Output is JSON, one object per cell, in draw order.
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const args = Object.fromEntries(process.argv.slice(2).reduce((out, arg, i, all) => (arg.startsWith("--") ? [...out, [arg.slice(2), all[i + 1]]] : out), []));
const seed = Number(args.seed ?? 1);
const base = args.base ?? "origin/main";
const path = "catalog/data/matrix/matrix.json";
const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const now = JSON.parse(readFileSync(join(root, path), "utf8"));
const before = JSON.parse(execFileSync("git", ["show", `${base}:${path}`], { cwd: root, maxBuffer: 1 << 30 }).toString());

// mulberry32
let state = seed >>> 0;
const random = () => {
  state = (state + 0x6d2b79f5) >>> 0;
  let t = state;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const draw = (pool, count) => {
  const items = [...pool];
  const out = [];
  while (out.length < count && items.length) out.push(items.splice(Math.floor(random() * items.length), 1)[0]);
  return out;
};

const pools = { native: [], other: [], resolved: [] };
now.features.forEach((feature, index) => {
  for (const library of now.libraries) {
    if (library.id === "chartkit") continue;
    const cell = feature.cells[library.id];
    const was = before.features[index].cells[library.id];
    const item = { feature: feature.id, library: library.id, version: library.version, status: cell.status, tier: cell.tier, verified: cell.verified, apiPaths: cell.apiPaths, evidence: cell.evidence, note: cell.note, was: was.status === "unknown" ? `unknown (${was.assessed ?? "no claim"})` : was.status };
    if (was.status === "unknown" && cell.status !== "unknown") pools.resolved.push(item);
    else if (cell.status === "native") pools.native.push(item);
    else if (cell.status !== "unknown") pools.other.push(item);
  }
});
const sample = [
  ...draw(pools.native, Number(args.native ?? 15)).map((item) => ({ stratum: "native", ...item })),
  ...draw(pools.other, Number(args.other ?? 15)).map((item) => ({ stratum: "other", ...item })),
  ...draw(pools.resolved, Number(args.resolved ?? 10)).map((item) => ({ stratum: "resolved", ...item })),
];
console.log(JSON.stringify({ seed, base, pools: { native: pools.native.length, other: pools.other.length, resolved: pools.resolved.length }, sample }, null, 1));
