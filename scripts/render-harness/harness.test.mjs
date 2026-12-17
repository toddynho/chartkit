import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { join } from "node:path";
import { novelFindings, readAllowlist } from "./allowlist.mjs";
import { checkSvg, textBoxes } from "./geometry.mjs";
import { buildCases } from "./generate.mjs";
import { loadExamples } from "./examples.mjs";
import { loadRuntime } from "./load.mjs";
import { svgDigest } from "./raster.mjs";
import { examplesDir } from "./paths.mjs";
import { judgeSubtitle, readClaimAllowlist, runClaims } from "./claims.mjs";
import { treemapShadeProblems } from "./treemap-shade.mjs";
import { isStressValue, sweep } from "./run.mjs";

const overlapSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="200" viewBox="0 0 760 200"><rect width="100%" height="100%" fill="#ffffff"/><rect x="510" y="16" width="8" height="8" fill="#15803d"/><text x="522" y="24" text-anchor="start" fill="#6e6e73" font-size="11">Done</text><text x="522.18" y="22" text-anchor="middle" fill="#6e6e73" font-size="11">Mar 29</text></svg>`;

test("the raster cache separates light and dark paints of the same SVG", () => {
  const svg = '<svg><rect fill="light-dark(#111111, #ffffff)"/></svg>';
  assert.equal(svgDigest(svg, {}), svgDigest(svg, { theme: { mode: "light" } }));
  assert.notEqual(svgDigest(svg, {}), svgDigest(svg, { theme: { mode: "dark" } }));
});

test("map label boxes use the stylesheet size", () => {
  const label = (size) =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="80" viewBox="0 0 200 80"><style>.ck-geo-label{font-size:${size}px}.ck-geo-title{font-weight:600}</style><text class="ck-geo-label" x="10" y="40">AAAA</text><text class="ck-geo-label" x="46" y="40">BBBB</text><text class="ck-geo-title" x="10" y="20" font-size="16">Title</text></svg>`;
  const small = textBoxes(label(11));
  const large = textBoxes(label(22));
  const smallLabel = small.find((item) => item.snippet === "AAAA");
  const largeLabel = large.find((item) => item.snippet === "AAAA");
  const title = small.find((item) => item.snippet === "Title");
  assert.equal(smallLabel.fontSize, 11);
  assert.equal(largeLabel.fontSize, 22);
  assert.equal(title.fontSize, 16);
  assert.equal(title.weight, 400);
  assert.ok(largeLabel.bbox.w > smallLabel.bbox.w * 1.5);
  assert.equal(checkSvg(label(11), { type: "choropleth" }).some((item) => item.check === "text-overlap"), false);
  assert.equal(checkSvg(label(22), { type: "choropleth" }).some((item) => item.check === "text-overlap"), true);
});

test("text in a donut hole is scored against the page, text on a slice against the slice", async () => {
  const runtime = await loadRuntime();
  const spec = {
    version: "1",
    type: "donut",
    data: [
      { label: "Search", value: 70 },
      { label: "Direct", value: 30 },
    ],
    encoding: { x: "label", y: "value" },
    mark: { padAngle: 0 },
    a11y: { alt: "Search is seventy percent of sessions." },
  };
  const centre = (svg) => checkSvg(svg, spec).filter((item) => item.check === "contrast" && /Total|100/.test(item.detail));
  // One slice spans more than half the ring, so its bounding box covers the centre.
  assert.equal(centre(runtime.render(spec)).length, 0);
  // A label drawn on the slice in the slice's own colour has to be caught.
  const inside = runtime.render({ ...spec, mark: { padAngle: 0, labelPosition: "inside" } });
  const painted = inside.replace(/(<text\b[^>]*?)fill="[^"]*"([^>]*>70%<)/, '$1fill="#2386fe"$2');
  assert.notEqual(painted, inside);
  assert.equal(checkSvg(painted, spec).some((item) => item.check === "contrast" && item.detail.includes("70%")), true);
});

test("a seam between matching slices must contrast with the slices", async () => {
  const runtime = await loadRuntime();
  for (const color of ["#111111", "#f5f5f7"]) {
    const spec = {
      version: "1",
      type: "pie",
      data: [{ name: "A", y: 6 }, { name: "B", y: 4 }],
      encoding: { x: "name", y: "y", color: { value: color } },
      a11y: { alt: "A accounts for 60 percent." },
    };
    const svg = runtime.render(spec);
    const seams = (image) => checkSvg(image, spec).filter((item) => item.check === "contrast" && item.detail.startsWith("Line "));
    assert.deepEqual(seams(svg), []);
    const hidden = svg.replaceAll(/stroke="var\(--ck-background,[^"]+"/g, 'stroke="var(--ck-background, ' + color + ')"');
    assert.ok(seams(hidden).some((item) => item.detail.includes('1.00:1 on ' + color)));
  }
});

test("line label contrast accounts for the outline painted below the text", () => {
  const svg = '<svg width="100" height="80"><circle cx="50" cy="40" r="9" fill="#111"/><g paint-order="stroke" stroke="#fff" stroke-width="3"><text x="50" y="43" text-anchor="middle" fill="#111" font-size="10">42</text></g></svg>';
  const contrast = (image) => checkSvg(image, { type: "line" }).filter((item) => item.check === "contrast" && item.detail.includes("42"));
  assert.deepEqual(contrast(svg), []);
  assert.ok(contrast(svg.replace('stroke="#fff"', 'stroke="#111"')).length > 0);
});

test("an untitled timeline scores period captions against their bars", async () => {
  const runtime = await loadRuntime();
  const spec = JSON.parse(readFileSync(join(examplesDir, "25-timeline.json"), "utf8"));
  spec.title = "";
  const svg = runtime.render(spec);
  const captions = (image) => checkSvg(image, spec).filter((item) => item.check === "contrast" && /Series A|Remote years|Platform/.test(item.detail));
  assert.deepEqual(captions(svg), []);

  const fill = svg.match(/<rect\b(?=[^>]*data-ck-mark="period")[^>]*\bfill="([^"]+)"/)?.[1];
  assert.ok(fill);
  const unreadable = svg.replace(/(<text\b[^>]*?)fill="[^"]*"([^>]*>Series A<\/text>)/, '$1fill="' + fill + '"$2');
  assert.deepEqual(captions(unreadable).map((item) => item.signature).sort(), ["dark:label:Series A", "light:label:Series A"]);
});

test("a horizontal bar's first inside label is scored against the bar", async () => {
  const runtime = await loadRuntime();
  const { spec } = loadExamples(runtime).find((row) => row.slug === "regions-bar");
  for (const labelPosition of ["inside", "center"]) {
    const svg = runtime.render({ ...spec, mark: { ...spec.mark, labelPosition } });
    assert.match(svg, />82<\/text>/);
    assert.deepEqual(checkSvg(svg, spec).filter((item) => item.check === "contrast"), []);
  }
});

test("the eyes and mouth contrast with each journey score in both modes", async () => {
  const runtime = await loadRuntime();
  const spec = JSON.parse(readFileSync(join(examplesDir, "28-journey.json"), "utf8"));
  const svg = runtime.render(spec);
  const issues = (image) => checkSvg(image, spec).filter((item) => item.check === "contrast" && item.signature.startsWith("graphic:"));
  assert.deepEqual(issues(svg), []);
  assert.ok(issues(svg.replaceAll("light-dark(#fff, #000)", "#fff")).some((issue) => issue.signature.startsWith("graphic:dark:")));
});

test("the Gantt Today badge fits and contrasts with its caption at both font sizes", async () => {
  const runtime = await loadRuntime();
  const spec = JSON.parse(readFileSync(join(examplesDir, "24-gantt.json"), "utf8"));
  for (const tokens of [{}, { fontSize: 32 }, { accent: "#111111" }, { accent: "#f5f5f7" }]) {
    const svg = runtime.render({ ...spec, theme: { tokens } });
    const caption = textBoxes(svg).find((item) => item.snippet === "Today");
    const badge = svg.match(/<rect [^>]*width="([\d.]+)" height="([\d.]+)"[^>]*\/>\s*<text [^>]*>Today<\/text>/);
    assert.ok(caption && badge);
    assert.ok(caption.bbox.w <= Number(badge[1]) && caption.bbox.h <= Number(badge[2]));
    assert.deepEqual(checkSvg(svg, spec).filter((item) => item.check === "contrast" && item.detail.includes("Today")), []);
  }
});

test("large treemap captions keep whole names on tiles that fit", async () => {
  const runtime = await loadRuntime();
  const spec = JSON.parse(readFileSync(join(examplesDir, "20-treemap.json"), "utf8"));
  const svg = runtime.render({ ...spec, theme: { tokens: { fontSize: 32 } } });
  assert.match(svg, />Oak<\/text>/);
  assert.match(svg, /data-ck-name="Aluminum"/);
  assert.doesNotMatch(svg, />(Aluminum|Mirror)<\/text>/);
  assert.deepEqual(checkSvg(svg, spec).filter((item) => item.check === "contrast"), []);
});

test("legend text overlapping a date label is a layout finding", () => {
  const findings = checkSvg(overlapSvg, { type: "gantt" });
  const overlap = findings.find((item) => item.check === "text-overlap" && item.roles.includes("legend") && item.roles.includes("tick"));
  assert.ok(overlap, "expected legend × tick text overlap");
  assert.match(overlap.detail, /does not rewrite or shorten labels/);
  const legend = findings.find((item) => item.check === "legend-overlap");
  assert.equal(legend?.signature, "legend×tick");
});

test("gantt with no title keeps the legend off the date labels", async () => {
  const runtime = await loadRuntime();
  const spec = JSON.parse(readFileSync(join(examplesDir, "24-gantt.json"), "utf8"));
  delete spec.title;
  const findings = checkSvg(runtime.render(spec), spec);
  const overlap = findings.filter((item) => item.check === "text-overlap" && item.roles.includes("legend") && item.roles.includes("tick"));
  assert.equal(overlap.length, 0);
  assert.equal(findings.some((item) => item.check === "legend-overlap"), false);
});

test("a very long string or an extreme number is stress, a typical size is not", () => {
  assert.equal(isStressValue("Northstar launch window label ".repeat(4).trim()), true);
  assert.equal(isStressValue(1_000_000), true);
  assert.equal(isStressValue("10000"), true);
  assert.equal(isStressValue("0"), true);
  assert.equal(isStressValue(""), false);
  assert.equal(isStressValue("Chart title"), false);
  assert.equal(isStressValue("240"), false);
  assert.equal(isStressValue({ "size.width": "240", "legend.position": "right" }), false);
  assert.equal(isStressValue({ title: "Northstar launch window label ".repeat(4).trim() }), true);
});

test("not-yet options are recorded and not rendered", async () => {
  const runtime = await loadRuntime();
  const examples = loadExamples(runtime);
  const { cases } = buildCases(runtime, examples, { mode: "fast" });
  const notes = cases.filter((row) => row.type === "gantt" && row.option === "encoding.color.title");
  assert.equal(notes.length, 1);
  assert.equal(notes[0].status, "not-yet");
  assert.equal(notes[0].spec, null);
});

test("the case list does not change between builds", async () => {
  const runtime = await loadRuntime();
  const examples = loadExamples(runtime);
  const first = buildCases(runtime, examples, { mode: "fast" }).cases.map((row) => row.id);
  const second = buildCases(runtime, examples, { mode: "fast" }).cases.map((row) => row.id);
  assert.deepEqual(first, second);
  assert.equal(new Set(first).size, first.length);
});

test("a heading that omits the subtitle string fails the paint claim", () => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><title>Testing</title><text x="16" y="22">Testing</text><clipPath id="c"><rect x="10" y="48" width="180" height="60"/></clipPath></svg>`;
  const verdict = judgeSubtitle(svg, { title: "Testing", subtitle: "testing where is this?" }, "testing where is this?");
  assert.equal(verdict.ok, false);
  const painted = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><text x="16" y="22">Testing</text><text x="16" y="40">testing where is this?</text><clipPath id="c"><rect x="10" y="56" width="180" height="60"/></clipPath></svg>`;
  const ok = judgeSubtitle(painted, { title: "Testing", subtitle: "testing where is this?" }, "testing where is this?");
  assert.equal(ok.ok, true);
});

test("flat nested treemap fills fail the shade claim, and the allowlist does not waive it", () => {
  const green = "var(--ck-series-2, var(--chart-2, light-dark(#2aa148, #30d158)))";
  const flat = `<svg xmlns="http://www.w3.org/2000/svg" data-ck-type="treemap" viewBox="0 0 220 200"><rect x="10" y="10" width="180" height="180" fill="${green}" stroke="var(--ck-background, transparent)" stroke-width="2" data-ck-mark="group" aria-label="Metal: 80"></rect><rect x="16" y="28" width="160" height="150" fill="${green}" stroke="var(--ck-background, transparent)" stroke-width="2" data-ck-mark="group" aria-label="Metal / Nonferrous: 44"></rect><rect x="22" y="34" width="70" height="60" fill="${green}" stroke="var(--ck-background, transparent)" stroke-width="2" data-ck-mark="tile" aria-label="Metal / Nonferrous / Aluminum: 22"></rect><rect x="22" y="100" width="70" height="60" fill="${green}" stroke="var(--ck-background, transparent)" stroke-width="2" data-ck-mark="tile" aria-label="Metal / Nonferrous / Copper: 14"></rect></svg>`;
  const problems = treemapShadeProblems(flat);
  assert.ok(problems.some((line) => /L\*/.test(line)), problems.join("\n"));
  const pale = `color-mix(in srgb, ${green} 42%, light-dark(#000000, #ffffff))`;
  const shaded = `<svg xmlns="http://www.w3.org/2000/svg" data-ck-type="treemap" viewBox="0 0 220 200"><rect x="4" y="4" width="200" height="16" fill="${green}" data-ck-mark="group" aria-label="Metal: 80"></rect><rect x="10" y="28" width="180" height="16" fill="${green}" data-ck-mark="group" aria-label="Metal / Nonferrous: 44"></rect><rect x="10" y="48" width="70" height="60" fill="${green}" data-ck-mark="tile" aria-label="Metal / Nonferrous / Aluminum: 22"></rect><rect x="82" y="48" width="70" height="60" fill="${pale}" data-ck-mark="tile" aria-label="Metal / Nonferrous / Copper: 14"></rect><g data-ck-legend-row="0"><rect x="12" y="8" width="10" height="10" fill="${green}"/><text x="28" y="16">Metal</text></g></svg>`;
  assert.deepEqual(treemapShadeProblems(shaded), [], treemapShadeProblems(shaded).join("\n"));
  const darkHeader = shaded.replace(`width="180" height="16" fill="${green}" data-ck-mark="group"`, `width="180" height="16" fill="${pale}" data-ck-mark="group"`);
  assert.ok(treemapShadeProblems(darkHeader).some((line) => /header is not the Metal color/.test(line)), treemapShadeProblems(darkHeader).join("\n"));
  const wrongSwatch = shaded.replace(`width="10" height="10" fill="${green}"`, `width="10" height="10" fill="${pale}"`);
  assert.ok(treemapShadeProblems(wrongSwatch).some((line) => /legend swatch is not the group color/.test(line)), treemapShadeProblems(wrongSwatch).join("\n"));
  const close = `color-mix(in srgb, ${green} 97%, light-dark(#000000, #ffffff))`;
  const tight = shaded.replace(`fill="${pale}" data-ck-mark="tile"`, `fill="${close}" data-ck-mark="tile"`);
  assert.ok(treemapShadeProblems(tight).some((line) => /L\*/.test(line)), treemapShadeProblems(tight).join("\n"));
  assert.deepEqual(treemapShadeProblems(`<svg data-ck-type="treemap"><rect x="0" y="0" width="40" height="40" fill="${green}" data-ck-mark="tile" aria-label="Wood: 12"></rect></svg>`), []);
  for (const key of readAllowlist()) assert.equal(String(key).includes("treemap-shade"), false, key);
  for (const key of readClaimAllowlist()) assert.equal(String(key).includes("treemap-shade"), false, key);
});

test("paint claims pass or are allowlisted, and subtitle is not allowlisted", async () => {
  const result = await runClaims();
  assert.equal(result.byPath.subtitle?.status, "pass", result.byPath.subtitle?.detail);
  assert.equal(result.byPath.title?.status, "pass", result.byPath.title?.detail);
  assert.equal(result.allowlist.has("subtitle"), false);
  assert.equal(readClaimAllowlist().has("subtitle"), false);
  assert.equal(result.novel.length, 0, result.novel.slice(0, 12).map((row) => `${row.path} ${row.detail}`).join("\n"));
});

test("fast sweep has no new findings and no changed renders", async () => {
  const result = await sweep({ mode: "fast", update: false, writeReport: true });
  const allowed = readAllowlist();
  const novel = novelFindings(result.findings, allowed);
  assert.equal(novel.length, 0, novel.slice(0, 8).map((item) => `${item.type} ${item.option} ${item.check} ${item.detail}`).join("\n"));
  assert.equal(result.snapshot.changed.length, 0);
  assert.equal(result.snapshot.missing.length, 0);
  const gantt = result.findings.filter((item) => item.type === "gantt" && item.example === "launch-gantt" && (item.check === "legend-overlap" || (item.check === "text-overlap" && item.roles?.includes("legend") && item.roles?.includes("tick"))));
  assert.equal(gantt.length, 0);
});
