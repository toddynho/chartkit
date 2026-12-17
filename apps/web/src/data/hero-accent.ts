import { softLight } from "@chartkitdev/core/themes/soft";

/**
 * Vary the single-series examples using Soft in catalog order. Leave the
 * palette and semantic colors of all other charts to the renderer.
 */
const SINGLE = new Set([
  "bar",
  "scatter",
  "bar-list",
  "radar",
  "bar-range",
  "histogram",
  "density",
  "strip",
  "errorbar",
  "funnel",
  "tree",
  "sparkline",
  "mini-area",
  "spike",
  "area-range",
  "kpi",
  "progress-ring",
]);

/** These read accent, not series. */
const ACCENT = new Set(["gauge", "quadrant", "map-points"]);

/** Sequential ramps do not read series tokens. The range is that one hue. */
const RAMP = new Set(["heatmap", "choropleth"]);

export type HeroPaint = {
  tokens?: Record<string, string | string[]>;
  range?: string[];
};

function mix(base: string, toward: string, amount: number): string {
  const channel = (hex: string) => [1, 3, 5].map((index) => Number.parseInt(hex.slice(index, index + 2), 16));
  const from = channel(base);
  const to = channel(toward);
  const mixed = from.map((value, index) => Math.round(value + ((to[index] ?? value) - value) * amount));
  return `#${mixed.map((value) => value.toString(16).padStart(2, "0")).join("")}`;
}

function rampOf(color: string): string[] {
  return [mix(color, "#ffffff", 0.82), mix(color, "#ffffff", 0.42), color];
}

export function heroPaints(types: readonly string[]): Map<string, HeroPaint> {
  const paints = new Map<string, HeroPaint>();
  let cursor = 0;
  for (const type of types) {
    if (!SINGLE.has(type) && !ACCENT.has(type) && !RAMP.has(type)) {
      paints.set(type, {});
      continue;
    }
    const color = softLight[cursor % softLight.length];
    cursor += 1;
    if (RAMP.has(type)) {
      paints.set(type, { range: rampOf(color) });
      continue;
    }
    if (color === softLight[0]) paints.set(type, {});
    else paints.set(type, { tokens: ACCENT.has(type) ? { accent: color } : { series: [color] } });
  }
  return paints;
}

export function applyHeroColor(spec: Record<string, unknown>, paint: HeroPaint): Record<string, unknown> {
  if (spec.theme && spec.theme !== "soft" && spec.theme !== "auto") return spec;
  const next: Record<string, unknown> = { ...spec };
  if (paint.tokens) next.theme = { tokens: paint.tokens };
  if (!paint.range) return next;
  const encoding = { ...(isRecord(spec.encoding) ? spec.encoding : {}) };
  const color = encoding.color;
  const field = typeof color === "string" ? color : isRecord(color) && typeof color.field === "string" ? color.field : "";
  if (!field) throw new Error(`${String(spec.type)} has no color field for its ramp`);
  encoding.color = { field, range: paint.range };
  next.encoding = encoding;
  return next;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
