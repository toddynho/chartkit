import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { bar } from "../charts/bar";
import { line } from "../charts/line";
import { barList } from "../charts/bar-list";
import { readColorScale } from "../color-scale";
import { createRenderer } from "../render";
import { render } from "../extra";
import { auto, paint, registerGeometry, registerPreset, resolveGeometry, resolvePreset } from "../theme";
import { toCSV, toSVG } from "../export";

const alt = "Revenue and cost for three months.";
const rows = [
  { month: "Jan", revenue: 10, cost: 4, region: "NA" },
  { month: "Feb", revenue: 30, cost: 12, region: "EU" },
  { month: "Mar", revenue: 18, cost: 9, region: "NA" },
];

const lineSpec = {
  version: "1",
  type: "line",
  data: rows,
  encoding: { x: "month", y: ["revenue", "cost"] },
  a11y: { alt },
  size: { width: 420, height: 240 },
};

describe("Soft marks", () => {
  it("keeps the line colour and width adjustable on the heavier default stroke", () => {
    const svg = render(lineSpec);
    expect(svg).toContain('stroke="var(--ck-line-1, var(--ck-series-1, var(--chart-1,');
    const custom = render({ ...lineSpec, theme: { tokens: { lines: ["#254489"] } } });
    expect(custom).toContain('stroke="var(--ck-line-1, #254489)"');
    expect(svg).toContain('stroke-width="var(--ck-line-width, 2.35)"');
    expect(render({ ...lineSpec, mark: { strokeWidth: 3 } })).toContain('stroke-width="3"');
    expect(render({ ...lineSpec, theme: "refined" })).toContain('stroke-width="var(--ck-line-width, 1.75)"');
  });

  it.each(["soft", "auto"])("keeps explicitly selected %s colours when the scheme is forced", (preset) => {
    for (const mode of ["light", "dark"]) {
      for (const type of ["line", "donut", "bar-list"]) {
        const draw = type === "bar-list" ? createRenderer([barList]) : render;
        const svg = draw({ ...lineSpec, type, encoding: { x: "month", y: "revenue" }, theme: { preset, mode } });
        expect(svg).toContain(`color-scheme:${mode}`);
        expect(svg).toContain(auto.series[0]);
      }
    }
    expect(render({ ...lineSpec, theme: preset })).not.toContain("color-scheme:");
  });

  it("recognises Soft when another entry point registers its own copy", () => {
    const original = resolveGeometry("soft");
    const copy = { ...original };
    try {
      registerGeometry("auto", copy);
      registerGeometry("soft", copy);
      const svg = render({ ...lineSpec, id: "shared-geometry", size: { width: 600, height: 320 } });
      expect(svg).toContain('stroke="var(--ck-line-1,');
      expect(svg).toContain('font-size="11.5"');
      expect(svg).toContain('width="10" height="10" rx="5"');
    } finally {
      registerGeometry("auto", original);
      registerGeometry("soft", original);
    }
  });

  it.each(["pie", "donut"])("uses the same colours for the %s shortcut and named Soft theme", (type) => {
    const spec = {
      version: "1",
      type,
      data: [8, 7, 6, 5, 4].map((value, i) => ({ name: "Item " + i, value })),
      encoding: { x: "name", y: "value" },
      size: { width: 640, height: 360 },
      a11y: { alt: "Five slices in decreasing order." },
    };
    const expected = spec.data.map((_, i) => paint(undefined, auto, i));
    for (const svg of [render(spec), render({ ...spec, theme: "soft" })]) {
      const fills = [...svg.matchAll(/<path [^>]*fill="([^"]+)"[^>]*data-ck-mark="slice"/g)];
      expect(fills.map((match) => match[1])).toEqual(expected);
    }
  });
});

describe("export", () => {
  it("writes csv for rows, number arrays, and columns", () => {
    expect(toCSV({ data: rows })).toBe("month,revenue,cost,region\nJan,10,4,NA\nFeb,30,12,EU\nMar,18,9,NA");
    expect(toCSV({ data: [4, 6, 5] })).toBe("value\n4\n6\n5");
    expect(toCSV({ data: { columns: { month: ["Jan", "Feb"], revenue: [1, 2] } } })).toBe("month,revenue\nJan,1\nFeb,2");
    expect(toCSV({ data: [{ note: 'say "hi"', n: 1 }] })).toBe('note,n\n"say ""hi""",1');
  });

  it("adds an xmlns when the svg string omitted it", () => {
    expect(toSVG("<svg></svg>")).toContain('xmlns="http://www.w3.org/2000/svg"');
  });

  it("records export formats on the svg and keeps them out of the line renderer source", () => {
    const svg = render({ ...lineSpec, interaction: { export: ["png", "svg", "csv"] } });
    expect(svg).toContain('data-ck-export="png,svg,csv"');
    const small = createRenderer([line]);
    expect(small({ ...lineSpec, interaction: { export: ["png"] } })).toContain('data-ck-export="png"');
    const source = readFileSync(new URL("../charts/line.ts", import.meta.url), "utf8");
    expect(source).not.toContain("toPNG");
    expect(readFileSync(new URL("../renderers/cartesian.ts", import.meta.url), "utf8")).not.toContain("toDataURL");
    const cartesianDir = new URL("../cartesian/", import.meta.url);
    const parts = readdirSync(cartesianDir).filter((name) => name.endsWith(".ts"));
    expect(parts.length).toBeGreaterThan(0);
    for (const name of parts) {
      expect(readFileSync(new URL(name, cartesianDir), "utf8"), name).not.toContain("toDataURL");
    }
  });
});

describe("single-series legends", () => {
  const one = {
    version: "1" as const,
    type: "line",
    data: [
      { month: "Jan", revenue: 10 },
      { month: "Feb", revenue: 30 },
      { month: "Mar", revenue: 18 },
    ],
    encoding: { x: "month", y: "revenue" },
    a11y: { alt: "Revenue rose, then eased." },
    size: { width: 420, height: 240 },
  };

  it("stays hidden until a position is set, then draws one swatch", () => {
    const plain = render(one) ?? "";
    expect(plain).not.toContain('data-ck-key="leg:');
    expect(plain).not.toContain("data-ck-legend=");
    const top = render({ ...one, legend: { position: "top" } }) ?? "";
    expect(top).toContain('data-ck-key="leg:revenue"');
    expect(top).toContain(">revenue<");
    const bottom = render({ ...one, legend: { position: "bottom" } }) ?? "";
    expect(bottom).toContain('data-ck-legend="bottom"');
    expect(bottom).toContain(">revenue<");
    const right = render({ ...one, legend: { position: "right" } }) ?? "";
    expect(right).toContain('data-ck-legend="right"');
    const off = render({ ...one, legend: { show: false, position: "top" } }) ?? "";
    expect(off).not.toContain('data-ck-key="leg:');
    expect(off).not.toContain("data-ck-legend=");
  });

  it("names a scatter that has no color field", () => {
    const spec = {
      version: "1" as const,
      type: "scatter",
      data: [
        { seats: 8, renewal: 22 },
        { seats: 40, renewal: 70 },
      ],
      encoding: { x: "seats", y: "renewal" },
      a11y: { alt: "Renewal rises with seats." },
      size: { width: 420, height: 280 },
    };
    const plain = render(spec) ?? "";
    expect(plain).not.toContain("data-ck-legend=");
    const bottom = render({ ...spec, legend: { position: "bottom" } }) ?? "";
    expect(bottom).toContain('data-ck-legend="bottom"');
    expect(bottom).toContain(">renewal<");
    const right = render({ ...spec, legend: { position: "right" } }) ?? "";
    expect(right).toContain('data-ck-legend="right"');
  });

  it("draws a radar swatch for one series when the position is set", () => {
    const spec = {
      version: "1" as const,
      type: "radar",
      data: [
        { spoke: "Speed", skill: 4 },
        { spoke: "Cost", skill: 2 },
        { spoke: "Fun", skill: 5 },
      ],
      encoding: { x: "spoke", y: "skill" },
      a11y: { alt: "One skill polygon." },
    };
    const plain = render(spec) ?? "";
    expect(plain).not.toContain("data-ck-legend=");
    const right = render({ ...spec, legend: { position: "right" } }) ?? "";
    expect(right).toContain('data-ck-legend="right"');
    expect(right).toContain(">skill<");
  });
});

describe("legends", () => {
  const base = render(lineSpec);

  it("places, aligns, pages, titles, hides, and symbols", () => {
    const right = render({ ...lineSpec, legend: { position: "right" } });
    expect(right).toContain('data-ck-legend="right"');
    expect(right).not.toBe(base);
    const inside = render({ ...lineSpec, legend: { position: "inside", anchor: "bottom-left", align: "end", orient: "vertical" } });
    expect(inside).toContain('data-ck-legend="inside"');
    expect(inside).toContain('data-ck-legend-anchor="bottom-left"');
    expect(inside).toContain('data-ck-legend-align="end"');
    const titled = render({ ...lineSpec, legend: { title: "Series" } });
    expect(titled).toContain("Series");
    const hidden = render({ ...lineSpec, legend: { hide: ["cost"] } });
    expect(hidden).toContain("revenue");
    expect(hidden).not.toContain(">cost<");
    const symbol = render({ ...lineSpec, legend: { symbol: "circle", symbols: [{ series: "revenue", symbol: "triangle" }] } });
    expect(symbol).toContain("<circle");
    expect(symbol).toContain("<path");
    const paged = render({
      ...lineSpec,
      data: [
        { month: "Jan", a: 1, b: 2, c: 3, d: 4 },
        { month: "Feb", a: 2, b: 3, c: 4, d: 5 },
      ],
      encoding: { x: "month", y: ["a", "b", "c", "d"] },
      legend: { maxRows: 1, orient: "vertical" },
    });
    expect(paged).toContain("data-ck-legend-pager");
    expect(paged).toContain('data-ck-legend-page="next"');
    expect(paged).toContain("display:none");
  });

  it("rounds Soft line keys while retaining square bar keys and explicit symbol choices", () => {
    expect(base).not.toContain("data-ck-legend=");
    expect(base).toContain('width="10" height="10" rx="5"');
    expect(render({ ...lineSpec, type: "bar" })).toContain('width="10" height="10" rx="2"');
    expect(render({ ...lineSpec, legend: { symbol: "square" } })).toContain('width="10" height="10" rx="2"');
  });
});

describe("colour scales", () => {
  const heat = {
    version: "1",
    type: "heatmap",
    data: rows,
    encoding: { x: "month", y: "region", color: "revenue" },
    a11y: { alt },
    size: { width: 420, height: 240 },
  };

  it("paints a sequential ramp on a numeric heatmap and a constant stays on opacity", () => {
    const svg = render(heat);
    expect(svg).toContain('data-ck-scale="sequential"');
    expect(contrast(firstStop(svg), "#ffffff")).toBeGreaterThanOrEqual(3);
    expect(svg).toContain("light-dark(#518beb, #4685d3)");
    expect(svg).toContain("light-dark(#153d91, #cde8ff)");
    expect(svg).not.toContain("#1e3a8a");
    const constant = render({ ...heat, encoding: { x: "month", y: "region", color: { field: "revenue", value: "#c45c26" } } });
    expect(constant).not.toContain('data-ck-scale="sequential"');
    expect(constant).toContain("fill-opacity");
  });

  it("keeps the same heatmap scale when a second entry registers its copy of Soft", () => {
    const original = resolvePreset("soft");
    const before = render({ ...heat, theme: "soft" });
    try {
      registerPreset("soft", { ...original, series: [...original.series] });
      expect(render({ ...heat, theme: "soft" })).toBe(before);
    } finally {
      registerPreset("soft", original);
    }
  });

  it("keeps twelve default heatmap bins distinct and visible on both Soft surfaces", () => {
    const scale = readColorScale({ scale: { type: "quantize", bins: 12 } }, auto, [0, 12], true)!;
    const bins = Array.from({ length: 12 }, (_, i) => scale.paint(i + 0.5));
    expect(new Set(bins).size).toBe(12);
    for (const bin of bins) {
      const [light, dark] = bin.match(/#[0-9a-f]{6}/g)!;
      expect(contrast(light!, "#f5f5f7")).toBeGreaterThanOrEqual(3);
      expect(contrast(dark!, "#2c2c2e")).toBeGreaterThanOrEqual(3);
    }
  });

  it("uses one scheme name with a brighter midnight ramp", () => {
    const soft = render({ ...heat, encoding: { ...heat.encoding, color: { field: "revenue", scale: { type: "sequential", scheme: "blue" } } } });
    const night = render({ ...heat, theme: "midnight", encoding: { ...heat.encoding, color: { field: "revenue", scale: { type: "sequential", scheme: "blue" } } } });
    expect(contrast(firstStop(soft), "#ffffff")).toBeGreaterThanOrEqual(3);
    expect(soft).toContain("#2f6fe4");
    expect(soft).not.toContain("#1e3a8a");
    expect(night).toContain("#e0f2fe");
    expect(night).not.toContain("#007aff");
  });

  it("diverges around a midpoint and bins a quantize scale", () => {
    const diverging = render({
      ...heat,
      encoding: { x: "month", y: "region", color: { field: "revenue", scale: { type: "diverging", midpoint: 18 } } },
    });
    expect(diverging).toContain('data-ck-scale="diverging"');
    expect(contrast(firstStop(diverging), "#ffffff")).toBeGreaterThanOrEqual(3);
    const bins = render({
      ...heat,
      encoding: { x: "month", y: "region", color: { field: "revenue", scale: { type: "quantize", bins: 4 } } },
    });
    expect(bins.match(/data-ck-scale="bin"/g)?.length).toBe(4);
    const cuts = render({
      ...heat,
      encoding: { x: "month", y: "region", color: { field: "revenue", scale: { type: "threshold", thresholds: [12, 20] } } },
    });
    expect(cuts.match(/data-ck-scale="bin"/g)?.length).toBe(3);
  });

  it("colours bars, scatter, and treemap from a quantitative field", () => {
    const bars = render({
      ...lineSpec,
      type: "bar",
      encoding: { x: "month", y: "revenue", color: { field: "cost", type: "quantitative", scale: { type: "sequential", scheme: "orange" } } },
    });
    expect(bars).toContain("#9a3412");
    expect(bars).toContain('data-ck-scale="sequential"');
    const dots = render({
      version: "1",
      type: "scatter",
      data: rows,
      encoding: { x: "revenue", y: "cost", color: { field: "revenue", scale: { type: "sequential" } } },
      a11y: { alt },
      size: { width: 420, height: 240 },
    });
    expect(dots).toContain('data-ck-scale="gradient"');
    const tree = render({
      version: "1",
      type: "treemap",
      data: [
        { name: "Oak", size: 8, score: 1 },
        { name: "Steel", size: 6, score: 9 },
      ],
      encoding: { x: "name", y: "size", color: { field: "score", scale: { type: "sequential", scheme: "teal" } } },
      a11y: { alt },
      size: { width: 420, height: 280 },
    });
    expect(tree).toContain('data-ck-scale="sequential"');
    expect(tree).toContain("#134e4a");
  });

  it("keeps each scheme's low stop readable on Soft and midnight", () => {
    for (const scheme of ["blue", "teal", "orange", "violet"]) {
      const color = { field: "revenue", scale: { type: "sequential", scheme } };
      const soft = render({ ...heat, encoding: { x: "month", y: "region", color } });
      const night = render({ ...heat, theme: "midnight", encoding: { x: "month", y: "region", color } });
      expect(firstStop(soft)).not.toBe("#dbeafe");
      expect(contrast(firstStop(soft), "#ffffff")).toBeGreaterThanOrEqual(3);
      expect(contrast(firstStop(night), "#0c0c0c")).toBeGreaterThanOrEqual(3);
    }
    const diverging = render({
      ...heat,
      encoding: { x: "month", y: "region", color: { field: "revenue", scale: { type: "diverging", midpoint: 18 } } },
    });
    expect(contrast(firstStop(diverging), "#f5f5f7")).toBeGreaterThanOrEqual(3);
  });

  it("draws a missing heatmap cell as a hatch, not the low ramp", () => {
    const svg = render(heat);
    expect(svg).toContain('data-ck-empty="1"');
    expect(svg).toContain("<pattern");
    expect(svg).not.toContain('data-ck-empty="1" fill="#');
    const night = render({ ...heat, theme: "midnight" });
    const softId = patternId(svg);
    const nightId = patternId(night);
    expect(softId).not.toBe(nightId);
    expect(svg).toContain(`fill="url(#${softId})"`);
    expect(night).toContain(`fill="url(#${nightId})"`);
    expect(patternFill(svg, softId)).toBe("var(--ck-background, light-dark(#f5f5f7, #2c2c2e))");
    expect(patternFill(night, nightId)).toBe("var(--ck-background, #0c0c0c)");
    const filled = render({
      ...heat,
      data: [
        { month: "Jan", revenue: 12, region: "NA" },
        { month: "Jan", revenue: 16, region: "EU" },
        { month: "Feb", revenue: 21, region: "NA" },
        { month: "Mar", revenue: 18, region: "NA" },
        { month: "Mar", revenue: 27, region: "EU" },
        { month: "Apr", revenue: 30, region: "NA" },
        { month: "Apr", revenue: 34, region: "EU" },
      ],
    });
    expect(filled.match(/data-ck-empty="1"/g)?.length).toBe(1);
  });

  it("titles the colour legend and spaces the end labels under the ramp", () => {
    const svg = render(heat);
    expect(svg).toContain('data-ck-scale-title="revenue"');
    const block = svg.slice(svg.indexOf('data-ck-scale="sequential"'));
    expect(block).toContain('font-size="11"');
    expect(block).toContain(">10<");
    expect(block).toContain(">30<");
    const height = Number(/viewBox="0 0 [\d.]+ ([\d.]+)"/.exec(svg)?.[1]);
    const labels = [...block.matchAll(/<text x="[^"]+" y="([^"]+)"/g)].map((mark) => Number(mark[1]));
    expect(Math.max(...labels)).toBeLessThanOrEqual(height);
    const rampY = Number(/data-ck-scale="gradient" y="([^"]+)"/.exec(svg)?.[1] ?? / y="([^"]+)"[^>]*data-ck-scale="gradient"/.exec(svg)?.[1]);
    expect(Math.min(...labels.filter((y) => y > rampY))).toBeGreaterThan(rampY + 12);
    const diverging = render({
      ...heat,
      encoding: { x: "month", y: "region", color: { field: "revenue", scale: { type: "diverging", midpoint: 18 } } },
    });
    expect(diverging).toContain('data-ck-scale="mid"');
    expect(diverging).toContain(">18<");
  });

  it("draws unsized scatter points large enough to read a colour", () => {
    const dots = render({
      version: "1",
      type: "scatter",
      data: rows,
      encoding: { x: "revenue", y: "cost", color: { field: "revenue", scale: { type: "sequential" } } },
      a11y: { alt },
      size: { width: 420, height: 240 },
    });
    expect(dots).toMatch(/<circle[^>]*r="6"/);
    expect(dots).toContain('data-ck-scale-title="revenue"');
  });

  it("leaves quantitative colour out of the plain line entry", () => {
    const spec = {
      ...lineSpec,
      encoding: { x: "month", y: "revenue", color: { field: "cost", scale: { type: "quantize", bins: 4 } } },
    };
    expect(createRenderer([line])(spec)).not.toContain("data-ck-scale");
    expect(createRenderer([bar])({ ...spec, type: "bar" })).toContain('data-ck-scale="quantize"');
  });

  it("keeps a custom range ahead of the named scheme", () => {
    const svg = render({
      ...heat,
      encoding: { x: "month", y: "region", color: { field: "revenue", range: ["#111111", "#eeeeee"], scale: { type: "sequential", scheme: "orange" } } },
    });
    expect(svg).toContain("#111111");
    expect(svg).toContain("#eeeeee");
    expect(svg).not.toContain("#ff9500");
  });
});

function patternId(svg: string): string {
  return /<pattern id="([^"]+)"/.exec(svg)?.[1] ?? "";
}

function patternFill(svg: string, id: string): string {
  const pattern = new RegExp(`<pattern id="${id}"[^>]*>[\\s\\S]*?</pattern>`).exec(svg)?.[0] ?? "";
  return /<rect[^>]*fill="([^"]+)"/.exec(pattern)?.[1] ?? "";
}

function firstStop(svg: string): string {
  const stop = /<stop offset="0%" stop-color="([^"]+)"/.exec(svg)?.[1] ?? "";
  const side = /light-dark\(\s*(#[0-9a-fA-F]{6})/.exec(stop);
  return side?.[1] ?? (/^#[0-9a-fA-F]{6}$/.test(stop) ? stop : "");
}

function contrast(a: string, b: string): number {
  const lum = (color: string) => {
    const value = parseInt(color.slice(1), 16);
    const lin = (channel: number) => {
      const s = channel / 255;
      return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * lin((value >> 16) & 255) + 0.7152 * lin((value >> 8) & 255) + 0.0722 * lin(value & 255);
  };
  const hi = Math.max(lum(a), lum(b));
  const lo = Math.min(lum(a), lum(b));
  return (hi + 0.05) / (lo + 0.05);
}
