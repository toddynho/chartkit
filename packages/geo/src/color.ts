import { isRecord } from "./spec";
import type { ColorScaleName } from "./types";

/** Low end clears 3:1 on white. #edf8e9 was about 1.1:1 and disappeared into the page. */
const SEQUENTIAL = ["#43a047", "#238b45", "#006d2c"];
const DIVERGING = ["#b2182b", "#f7f7f7", "#2166ac"];
/** Same order as Soft in core. Maps can be installed without the core package. */
export const SOFT_POINTS = [
  "light-dark(#2386fe, #58a9ff)",
  "light-dark(#fa4c62, #fa6e72)",
  "light-dark(#229b80, #45dbb7)",
  "light-dark(#8568de, #ba8de2)",
  "light-dark(#dd6e18, #fca540)",
  "light-dark(#3280b2, #98d0ef)",
  "light-dark(#c7237f, #f376c0)",
  "light-dark(#584fb9, #8c6def)",
] as const;
export const SOFT_SURFACE = "light-dark(#ffffff, #2c2c2e)";
export const SOFT_SEQUENTIAL = ["light-dark(#518beb, #4685d3)", "light-dark(#153d91, #cde8ff)"];
export const SOFT_DIVERGING = ["light-dark(#2662cb, #71b7ff)", "light-dark(#89898e, #8e8e93)", "light-dark(#c35219, #ffb65a)"];
const THRESHOLD = ["#f7f7f7", "#c7e9c0", "#74c476", "#238b45", "#00441b"];

function channel(hex: string, index: number): number {
  return Number.parseInt(hex.slice(1 + index * 2, 3 + index * 2), 16);
}

function lerp(a: string, b: string, t: number): string {
  const left = pair(a);
  const right = pair(b);
  const light = mixHex(left[0], right[0], t);
  const dark = mixHex(left[1], right[1], t);
  return light === dark ? light : `light-dark(${light}, ${dark})`;
}

function pair(color: string): [string, string] {
  const match = /^light-dark\(\s*(#[0-9a-fA-F]{6})\s*,\s*(#[0-9a-fA-F]{6})\s*\)$/.exec(color);
  return match ? [match[1] ?? color, match[2] ?? color] : [color, color];
}

export function mixHex(a: string, b: string, t: number): string {
  const mix = (index: number) => Math.round(channel(a, index) + (channel(b, index) - channel(a, index)) * t);
  const hex = (n: number) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, "0");
  return `#${hex(mix(0))}${hex(mix(1))}${hex(mix(2))}`;
}

export function ramp(stops: readonly string[], t: number): string {
  const x = Math.max(0, Math.min(1, t)) * (stops.length - 1);
  const index = Math.min(stops.length - 2, Math.floor(x));
  const from = stops[index] ?? stops[0] ?? "#999999";
  const to = stops[index + 1] ?? from;
  return lerp(from, to, x - index);
}

export interface ScaleFormat {
  /** Data is already in percent points: 50 formats as 50%. */
  percent?: boolean;
  /** Intl compact notation: 7000 formats as 7K. */
  compact?: boolean;
  suffix?: string;
  decimals?: number;
}

export interface SizeStop {
  value: number;
  label: string;
}

export interface PaintScale {
  kind: ColorScaleName;
  fill: (value: number) => string;
  stops: { offset: number; color: string; label: string }[];
  swatches: { color: string; label: string }[] | null;
  title: string;
  domain: [number, number];
  /** Bubble legend when size, not colour, is the key. */
  sizes: SizeStop[] | null;
}

/** `%` and `percent-raw` both mean the number is already a percent. `compact` uses short notation. */
export function parseFormat(format: unknown): ScaleFormat {
  if (format === "%" || format === "percent" || format === "percent-raw") return { percent: true };
  if (format === "compact") return { compact: true };
  if (format === "integer") return { decimals: 0 };
  if (format === "number") return {};
  if (typeof format === "string") return format ? { suffix: format.startsWith(" ") || format.startsWith("%") ? format : ` ${format}` } : {};
  if (!isRecord(format)) return {};
  const style = typeof format.style === "string" ? format.style : "";
  const decimals = typeof format.decimals === "number" ? format.decimals : undefined;
  if (style === "%" || style === "percent" || style === "percent-raw") return { percent: true, decimals };
  if (style === "compact") return { compact: true, decimals };
  if (style === "integer") return { decimals: 0 };
  if (style === "number") return decimals != null ? { decimals } : {};
  const suffix = typeof format.suffix === "string" ? format.suffix : "";
  return suffix || decimals != null ? { suffix, decimals } : {};
}

export function formatNumber(value: number, format: ScaleFormat): string {
  if (!Number.isFinite(value)) return "";
  const cleaned = Object.is(value, -0) ? 0 : value;
  if (format.compact) {
    const digits = Math.max(0, Math.min(20, Math.round(Number.isFinite(format.decimals ?? 1) ? (format.decimals ?? 1) : 1)));
    return new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: digits }).format(cleaned);
  }
  const rawDigits = format.decimals ?? (Number.isInteger(cleaned) ? 0 : Math.abs(cleaned) >= 10 ? 0 : 1);
  const decimals = Math.max(0, Math.min(20, Math.round(Number.isFinite(rawDigits) ? rawDigits : 0)));
  const text = cleaned.toFixed(decimals).replace(/\.0+$/, "");
  if (format.percent) return `${text}%`;
  return `${text}${format.suffix ?? ""}`;
}

function roundStep(value: number, step: number): number {
  const next = Math.round((value / step) * 1e8) / 1e8;
  const out = Math.round(next) * step;
  const snapped = Math.round(out * 1e8) / 1e8;
  return Object.is(snapped, -0) ? 0 : snapped;
}

/** 1-2-2.5-5 steps. Picks a count near `count` without stretching the domain. */
export function niceTicks(min: number, max: number, count = 5): { lo: number; hi: number; step: number; ticks: number[] } {
  if (!(max > min) || !Number.isFinite(min) || !Number.isFinite(max)) {
    const origin = Number.isFinite(min) ? min : 0;
    return { lo: origin, hi: origin + 1, step: 1, ticks: [origin, origin + 1] };
  }
  const span = max - min;
  const exp = Math.floor(Math.log10(span / Math.max(1, count - 1)));
  let best: { lo: number; hi: number; step: number; ticks: number[]; score: number } | null = null;
  for (let e = exp - 1; e <= exp + 2; e++) {
    for (const factor of [1, 2, 2.5, 5]) {
      const step = factor * 10 ** e;
      if (!(step > 0) || (factor === 2.5 && step < 10)) continue;
      const lo = Math.floor(min / step + 1e-9) * step;
      const hi = Math.ceil(max / step - 1e-9) * step;
      const n = Math.round((hi - lo) / step) + 1;
      if (n < 3 || n > 7) continue;
      const ticks: number[] = [];
      for (let i = 0; i < n; i++) ticks.push(roundStep(lo + i * step, step));
      const extension = (min - ticks[0]!) + (ticks[ticks.length - 1]! - max);
      const score = Math.abs(n - count) + (extension / span) * 8;
      if (!best || score < best.score) best = { lo: ticks[0]!, hi: ticks[ticks.length - 1]!, step, ticks, score };
    }
  }
  if (!best) return { lo: min, hi: max, step: span, ticks: [min, max] };
  return { lo: best.lo, hi: best.hi, step: best.step, ticks: best.ticks };
}

export function sizeStops(values: number[], format: ScaleFormat): SizeStop[] {
  const finite = values.filter((value) => Number.isFinite(value) && value > 0);
  if (!finite.length) return [];
  const lo = Math.min(...finite);
  const hi = Math.max(...finite);
  const ticks = niceTicks(lo, hi, 4).ticks.filter((value) => value >= lo * 0.8 && value <= hi * 1.08 && value > 0);
  const picked = ticks.length >= 2 ? ticks.slice(0, 4) : [lo, hi];
  return picked.map((value) => ({ value, label: formatNumber(value, format) }));
}

export function hex(value: unknown): value is string {
  return typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value);
}

/** Two or more #rrggbb stops. Anything else leaves the built-in ramp. */
export function hexRange(value: unknown): readonly string[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const stops = value.filter(hex);
  return stops.length >= 2 ? stops : undefined;
}

/** Map colours follow Soft unless a fixed-scheme map preset supplies its original ramps. */
export function paintScale(
  kind: ColorScaleName,
  values: number[],
  thresholds: number[] | undefined,
  format: ScaleFormat = {},
  title = "",
  sequential?: readonly string[],
  diverging?: readonly string[],
  fixedPreset = false,
): PaintScale {
  const finite = values.filter((value) => Number.isFinite(value));
  const dataLo = finite.length ? Math.min(...finite) : 0;
  const dataHi = finite.length ? Math.max(...finite) : 1;
  const label = (value: number) => formatNumber(value, format);
  const custom = hexRange(sequential);
  const colors = custom ?? (fixedPreset ? SEQUENTIAL : SOFT_SEQUENTIAL);
  if (kind === "threshold") {
    const cuts = (thresholds ?? []).filter((value) => Number.isFinite(value)).slice(0, 32).sort((a, b) => a - b);
    const breaks = cuts.length ? cuts : [dataLo + (dataHi - dataLo) / 3, dataLo + (2 * (dataHi - dataLo)) / 3];
    const swatches = Array.from({ length: breaks.length + 1 }, (_, index) => {
      const color = colors === SEQUENTIAL && breaks.length < THRESHOLD.length ? THRESHOLD[index]! : ramp(colors, index / breaks.length);
      const a = index === 0 ? null : breaks[index - 1];
      const b = breaks[index];
      const text = a == null ? `< ${label(b ?? dataHi)}` : b == null ? `≥ ${label(a)}` : `${label(a)}–${label(b)}`;
      return { color, label: text };
    });
    return {
      kind,
      fill: (value) => {
        let index = breaks.findIndex((cut) => value < cut);
        return swatches[index < 0 ? breaks.length : index]!.color;
      },
      stops: [],
      swatches,
      title,
      domain: [dataLo, dataHi],
      sizes: null,
    };
  }
  const nice = niceTicks(dataLo, dataHi, 5);
  const lo = nice.lo;
  const hi = nice.hi;
  const rampStops = diverging && diverging.length >= 3 ? diverging : custom ?? (fixedPreset ? DIVERGING : SOFT_DIVERGING);
  const pivot = kind === "diverging" && lo < 0 && hi > 0 ? 0 : (lo + hi) / 2;
  const span = Math.max(hi - lo, 1e-9);
  const fill = (value: number) => {
    if (kind !== "diverging") return ramp(colors, (value - lo) / span);
    const half = value <= pivot ? pivot - lo : hi - pivot;
    return ramp(rampStops, 0.5 + 0.5 * (value - pivot) / half);
  };
  const stops = nice.ticks.map((value) => ({
    offset: (value - lo) / span,
    color: fill(value),
    label: label(value),
  }));
  return { kind, fill, stops, swatches: null, title, domain: [lo, hi], sizes: null };
}

export const POINT_PALETTE = ["#2b6cb0", "#2f855a", "#c05621", "#6b46c1", "#b83280", "#2c7a7b", "#b7791f", "#c53030"];
