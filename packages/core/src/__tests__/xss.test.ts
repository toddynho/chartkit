import { describe, expect, it } from "vitest";
import { render } from "../extra";
import { paintLike } from "../color";
import { auto, isCssColor, paint, resolvePreset } from "../theme";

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
});
