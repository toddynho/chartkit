import { describe, expect, it } from "vitest";
import { annotationLayers } from "../annotations";
import { timeTicks } from "../cartesian/ticks";
import { paintLike } from "../color";
import { readColorScale } from "../color-scale";
import { toCSV } from "../export";
import { render } from "../extra";
import { bakeFontFallback, FONT_FALLBACK, FONT_INHERIT, readFontFamily } from "../font";
import { chartSize } from "../frame";
import { arrange } from "../layout";
import { createOddsReplay } from "../odds";
import { createLineRace } from "../race";
import { csvEscape } from "../race-data";
import { yearTicks } from "../renderers/extra/time";
import { readAxis } from "../svg";
import { auto, isCssColor, isSafePaint, paint, resolvePreset } from "../theme";
import { paintScale as geoPaintScale } from "../../../geo/src/color";
import { regionsFromTopology } from "../../../geo/src/topo";

const payload = '#"><img src=x onerror=alert(document.domain)>';

function assertCleanSvg(svg: string): void {
  expect(svg).not.toMatch(/<(?:img|script|iframe|foreignObject)\b/i);
  const markupOnly = svg
    .replace(/>[^<]*</g, "><")
    .replace(/="[^"]*"/g, '=""')
    .replace(/='[^']*'/g, "=''");
  expect(markupOnly).not.toMatch(/\bon[a-z]+\s*=/i);
}

describe("XSS hardening", () => {
  it("escapes sankey node labels including split-tag payloads and ampersands", () => {
    const a = "<img src=x a='";
    const b = "' onerror='alert(document.domain)//'";
    const split = render({
      version: "1",
      type: "sankey",
      a11y: { alt: "Flow" },
      data: [
        { s: a, t: b, y: 10 },
        { s: b, t: "Net", y: 6 },
      ],
      encoding: { source: "s", target: "t", y: "y" },
    });
    assertCleanSvg(split);
    expect(split).toContain("&lt;img src=x a='");

    const amp = render({
      version: "1",
      type: "sankey",
      a11y: { alt: "Budget" },
      data: [{ s: "R&D", t: "Sales", y: 10 }],
      encoding: { source: "s", target: "t", y: "y" },
    });
    expect(amp).toContain(">R&amp;D<");
    expect(amp).not.toMatch(/>[^<]*&(?!amp;|lt;|gt;|quot;|apos;|#\d+;)[^<]*</);
  });

  it("rejects hostile color-prefixed data cells in scatter, donut, and bar", () => {
    const payloads = [
      payload,
      'rgb(0,0,0)"><img src=x onerror=alert(1)>',
      'var(--x, "><img src=x onerror=alert(1)>)',
    ];
    for (const evil of payloads) {
      const scatter = render({
        version: "1",
        type: "scatter",
        a11y: { alt: "Points" },
        data: [
          { x: 1, y: 2, c: evil },
          { x: 2, y: 3, c: "EU" },
        ],
        encoding: { x: "x", y: "y", color: "c" },
      });
      assertCleanSvg(scatter);

      const donut = render({
        version: "1",
        type: "donut",
        a11y: { alt: "Share" },
        data: [
          { label: "A", value: 10, c: evil },
          { label: "B", value: 20, c: "EU" },
        ],
        encoding: { label: "label", value: "value", color: "c" },
      });
      assertCleanSvg(donut);

      const bar = render({
        version: "1",
        type: "bar",
        a11y: { alt: "Bars" },
        data: [
          { x: evil, y: 10 },
          { x: "EU", y: 20 },
        ],
        encoding: { x: "x", y: "y", color: "x" },
      });
      assertCleanSvg(bar);
    }
  });

  it("treats non-color hash labels like #1 Region as categories", () => {
    expect(paintLike("#1 Region")).toBe(false);
    expect(paintLike("#abc")).toBe(true);
    expect(paintLike("#112233")).toBe(true);
    expect(paintLike("#112233cc")).toBe(true);
    expect(paintLike(payload)).toBe(false);
    expect(paintLike("rgb(1, 2, 3)")).toBe(true);
    expect(paintLike("series-2")).toBe(true);
    expect(paintLike("positive")).toBe(true);
  });

  it("rejects hostile spec-level theme, palette, colorRules, axis line, color scale range, and easing values", () => {
    const lineSpec = {
      version: "1",
      type: "line",
      a11y: { alt: "Line" },
      data: [
        { x: "Jan", y: 10 },
        { x: "Feb", y: 20 },
      ],
      encoding: { x: "x", y: "y" },
      theme: {
        tokens: {
          background: payload,
          series: [payload],
          lines: [payload],
        },
      },
      mark: {
        palette: [payload],
        colorRules: [{ color: payload, gt: 0 }],
      },
      axes: {
        x: { line: { color: payload } },
      },
    };
    const line = render(lineSpec);
    assertCleanSvg(line);

    const scatterScale = render({
      version: "1",
      type: "scatter",
      a11y: { alt: "Scaled" },
      data: [
        { x: 1, y: 2, v: 0 },
        { x: 2, y: 3, v: 10 },
      ],
      encoding: {
        x: "x",
        y: "y",
        color: {
          field: "v",
          scale: { type: "sequential" },
          range: [payload, "#ff0000"],
        },
      },
    });
    assertCleanSvg(scatterScale);

    const easing = 'linear"><img src=x onerror=alert(1)>';
    const density = render({
      version: "1",
      type: "density",
      a11y: { alt: "Density" },
      data: [
        { v: 1 },
        { v: 2 },
        { v: 3 },
        { v: 4 },
      ],
      encoding: { x: "v" },
      animation: { easing },
    });
    assertCleanSvg(density);

    const streamgraph = render({
      version: "1",
      type: "streamgraph",
      a11y: { alt: "Stream" },
      data: [
        { t: "2020", a: 1, b: 2 },
        { t: "2021", a: 2, b: 1 },
        { t: "2022", a: 3, b: 3 },
      ],
      encoding: { x: "t", y: ["a", "b"] },
      animation: { easing },
    });
    assertCleanSvg(streamgraph);

    const tree = render({
      version: "1",
      type: "tree",
      a11y: { alt: "Tree" },
      data: [
        { id: "root", parent: "", value: 10 },
        { id: "child", parent: "root", value: 5 },
      ],
      encoding: { x: "id", parent: "parent", y: "value" },
      animation: { easing },
    });
    assertCleanSvg(tree);
  });

  it("still accepts valid CSS colors and tokens", () => {
    const valid = [
      "#112233",
      "#abc",
      "#abcd",
      "#11223344",
      "rgba(0, 0, 0, 0.08)",
      "hsl(210, 50%, 40%)",
      "oklch(0.6 0.15 240)",
      "light-dark(#fff, #000)",
      "var(--brand)",
      "var(--ck-series-1, #2386fe)",
      "color-mix(in srgb, #34c759 70%, #ffffff)",
      "transparent",
    ];
    for (const color of valid) {
      expect(isCssColor(color), color).toBe(true);
      expect(paint(color, auto, 0), color).not.toBe("");
    }
    expect(isCssColor('url(https://evil.example)')).toBe(false);
    expect(isCssColor('red; background: url(x)')).toBe(false);
    expect(isCssColor('var(--x, url(x))')).toBe(false);
    expect(isCssColor('rgb(0,0,0) rgb(1,1,1)')).toBe(false);
    expect(isCssColor('var(foo)')).toBe(false);
    expect(isCssColor('var(--x, )')).toBe(false);
    expect(isCssColor('light-dark(url(x), #000)')).toBe(false);
    expect(isCssColor(payload)).toBe(false);

    const fallbackPreset = resolvePreset({
      tokens: { series: [payload], lines: [payload] },
    });
    expect(fallbackPreset.series).toEqual(auto.series);
    expect(fallbackPreset.lines).toEqual(auto.lines);
    expect(paint(payload, auto, 0)).toBe("var(--ck-series-1, var(--chart-1, light-dark(#2386fe, #58a9ff)))");
  });

  it("sanitizes flat treemap encoding.color.value", () => {
    const svg = render({
      version: "1",
      type: "treemap",
      a11y: { alt: "Tree" },
      data: [
        { name: "A", value: 10 },
        { name: "B", value: 20 },
      ],
      encoding: { x: "name", y: "value", color: { value: payload } },
    });
    assertCleanSvg(svg);
    expect(svg).not.toContain("onerror=");
    expect(svg).not.toContain("<img");
  });

  it("rejects prototype keys, newlines, and nested invalid var() in theme helpers", () => {
    expect(isSafePaint("__proto__")).toBe(false);
    expect(paint("__proto__", auto, 0)).toBe("var(--ck-series-1, var(--chart-1, light-dark(#2386fe, #58a9ff)))");
    expect(paint("constructor", auto, 0)).not.toContain("--ck-constructor");
    expect(paint("toString", auto, 0)).not.toContain("--ck-toString");
    expect(isCssColor("rgb(0,\n0, 0)")).toBe(false);
    expect(isCssColor("rgb(0,\r0, 0)")).toBe(false);
    expect(isCssColor("light-dark(var(--a, #fff), var(bad))")).toBe(false);
    expect(isCssColor("light-dark(var(--a, #fff), var(--b, ))")).toBe(false);
    expect(isCssColor("light-dark(var(--a, #fff), var(--b, #000))")).toBe(true);
    expect(isCssColor("var(--a, var(--b, #fff))")).toBe(true);
    expect(isCssColor("var(--a, var(bad))")).toBe(false);
  });

  it("rejects $ and & in readFontFamily and validates bakeFontFallback inputs", () => {
    expect(readFontFamily("Inter$foo").ok).toBe(false);
    expect(readFontFamily("A&B").ok).toBe(false);
    expect(readFontFamily("Georgia, serif").ok).toBe(true);
    expect(bakeFontFallback(`<svg style="font-family:${FONT_INHERIT}"></svg>`, "Bad$Font")).toContain(`font-family:${FONT_FALLBACK}`);
    expect(bakeFontFallback(`<svg style="font-family:${FONT_INHERIT}"></svg>`, "Bad&Font")).toContain(`font-family:${FONT_FALLBACK}`);
    expect(bakeFontFallback(`<svg style="font-family:${FONT_INHERIT};--ck-font-family:A&B"></svg>`, "Roboto, sans-serif")).toContain("font-family:Roboto, sans-serif");
  });

  it("hardens race and odds fontFamily and rejects SVG/oversized race icons", () => {
    const baseData = [
      { d: "2025-01-01", a: 10 },
      { d: "2025-02-01", a: 20 },
    ];
    for (const evil of ["url(https://evil.example)", "A:B", "A&B", "A$B"]) {
      const raceSvg = createLineRace({ title: "R", data: baseData, fontFamily: evil }).frame(1);
      expect(raceSvg).toContain("font-family:Geist, Helvetica, Arial, sans-serif");
      const oddsSvg = createOddsReplay({ title: "O", data: baseData, fontFamily: evil }).frame(1);
      expect(oddsSvg).toContain("font-family:Geist, Helvetica, Arial, sans-serif");
    }
    const svgIcon = `data:image/svg+xml;base64,${btoa("<svg xmlns='http://www.w3.org/2000/svg'/>")}`;
    const raceSvgIcon = createLineRace({
      title: "Icons",
      data: baseData,
      series: [{ name: "a", icon: svgIcon }],
    }).frame(1);
    expect(raceSvgIcon).not.toContain("<image ");
    expect(raceSvgIcon).not.toContain("svg+xml");

    const hugePng = `data:image/png;base64,${"A".repeat(200_000)}`;
    const raceHuge = createLineRace({
      title: "Huge",
      data: baseData,
      series: [{ name: "a", icon: hugePng }],
    }).frame(1);
    expect(raceHuge).not.toContain("<image ");

    const okPng = "data:image/png;base64,iVBORw0KGgo=";
    const raceOk = createLineRace({
      title: "Ok",
      data: baseData,
      series: [{ name: "a", icon: okPng }],
    }).frame(1);
    expect(raceOk).toContain("<image ");
  });

  it("neutralizes CSV formula prefixes on non-numeric strings and escapes headers", () => {
    expect(csvEscape("-42")).toBe("-42");
    expect(csvEscape("+3.5")).toBe("+3.5");
    expect(csvEscape("=SUM(A1)")).toBe("'=SUM(A1)");
    expect(csvEscape("+cmd")).toBe("'+cmd");
    expect(csvEscape("-1+1")).toBe("'-1+1");
    expect(csvEscape("@foo")).toBe("'@foo");
    expect(csvEscape("\tfoo")).toBe("'\tfoo");
    expect(csvEscape("\rfoo")).toBe("\"\'\rfoo\"");

    const csv = toCSV({ data: [{ "=hdr": "=1+1", "a,b": "-42", n: -7 }] });
    expect(csv).toBe('\'=hdr,"a,b",n\n\'=1+1,-42,-7');
  });

  it("enforces DoS caps across renderers, ticks, scales, layout, frame, and geo topo", () => {
    // heatmap: xs * ys > 25_000
    const heatData = [
      ...Array.from({ length: 160 }, (_, i) => ({ x: `x${i}`, y: "y0", v: 1 })),
      ...Array.from({ length: 160 }, (_, i) => ({ x: "x0", y: `y${i}`, v: 1 })),
    ];
    expect(render({
      version: "1",
      type: "heatmap",
      a11y: { alt: "Big" },
      data: heatData,
      encoding: { x: "x", y: "y", color: "v" },
    })).toContain("ck-chart-error");

    // annotations weekendSpans max 500
    const start = Date.UTC(2000, 0, 1);
    const end = Date.UTC(2050, 0, 1);
    const notes = annotationLayers([], {
      plot: { left: 0, top: 0, right: 500, bottom: 300 },
      preset: auto,
      xAt: (v) => (typeof v === "number" ? ((v - start) / (end - start)) * 500 : null),
      yAt: () => 150,
      temporal: true,
      xNum: [start, end],
      bands: { x: "weekends" },
    });
    const spanCount = (notes.under.match(/data-ck-annotation="axis-band"/g) ?? []).length;
    expect(spanCount).toBeLessThanOrEqual(500);

    // ticks caps
    expect(timeTicks(Date.UTC(1900, 0, 1), Date.UTC(2500, 0, 1), 1000).length).toBeLessThanOrEqual(100);
    expect(yearTicks(Date.UTC(1900, 0, 1), Date.UTC(2500, 0, 1)).length).toBeLessThanOrEqual(100);
    const odds = createOddsReplay({
      title: "Wide",
      data: [
        { d: "1900-01-01", a: 40 },
        { d: "2200-01-01", a: 60 },
      ],
    });
    const oddsSvg = odds.frame(1);
    expect((oddsSvg.match(/<text[^>]*dominant-baseline="central"/g) ?? []).length).toBeLessThan(100);

    // color-scale & geo thresholds cap at 32
    const manyThresholds = Array.from({ length: 100 }, (_, i) => i);
    const coreScale = readColorScale({ field: "v", scale: { type: "threshold", thresholds: manyThresholds } }, auto, [0, 100], true);
    expect(coreScale).not.toBeNull();
    const bins = (coreScale!.legend(0, 0, "#000").match(/data-ck-scale="bin"/g) ?? []).length;
    expect(bins).toBe(33);
    const geoScale = geoPaintScale("threshold", [0, 100], manyThresholds);
    expect(geoScale.swatches?.length).toBe(33);

    // layout facet & concat cap at 64
    const facetRows = Array.from({ length: 80 }, (_, i) => ({ g: `g${i}`, x: "a", y: i + 1 }));
    const facet = arrange({
      version: "1",
      type: "line",
      data: facetRows,
      encoding: { x: "x", y: "y" },
      layout: { facet: { field: "g" } },
      a11y: { alt: "Facets" },
    }, () => "<svg></svg>");
    expect((facet?.match(/data-ck-panel=/g) ?? []).length).toBe(64);
    const concat = arrange({
      version: "1",
      type: "line",
      layout: { concat: { views: Array.from({ length: 80 }, () => ({ type: "line" })) } },
      a11y: { alt: "Concat" },
    }, () => "<svg></svg>");
    expect((concat?.match(/data-ck-view=/g) ?? []).length).toBe(64);

    // svg readAxis caps
    const axis = readAxis({
      axes: {
        y: {
          ticks: Array.from({ length: 200 }, (_, i) => i),
          breaks: Array.from({ length: 20 }, (_, i) => ({ from: i * 10, to: i * 10 + 5 })),
        },
      },
    }, "y");
    expect(axis.values?.length).toBe(100);
    expect(axis.breaks?.length).toBe(8);

    // frame size cap
    expect(chartSize({ size: { width: 99999, height: 99999 } }, { width: 640, height: 360 })).toMatchObject({ width: 16384, height: 16384 });
    expect(chartSize({ size: { width: 640, height: "auto", aspectRatio: 0.0001 } }, { width: 640, height: 360 }).height).toBe(16384);

    // geo topo vertex cap
    const bigArc = Array.from({ length: 10_000 }, () => [1, 1]);
    const topoRegions = regionsFromTopology({
      type: "Topology",
      arcs: Array.from({ length: 40 }, () => bigArc),
      objects: {
        regions: {
          type: "GeometryCollection",
          geometries: [{ id: "big", type: "Polygon", arcs: [Array.from({ length: 40 }, (_, i) => i)] }],
        },
      },
    });
    const decodedCount = topoRegions.reduce((s, r) => s + r.polygons.reduce((ps, p) => ps + p.reduce((rs, ring) => rs + ring.length, 0), 0), 0);
    expect(decodedCount).toBeLessThanOrEqual(250_000);
  });
});
