import { loadTable } from "./data-prep";
import type { DataTable } from "./data";
import type { PresetGeometry, PresetTokens } from "./theme";
import { resolveGeometry, resolvePreset } from "./theme";
import { hash, isRecord, longDesc, niceDomain, readInset, type Headline, type Inset } from "./svg";

function localeTagOk(locale: string): boolean {
  const text = locale.trim();
  if (!text || text.length > 35) return false;
  try {
    return Intl.NumberFormat.supportedLocalesOf(text).length > 0;
  } catch {
    return false;
  }
}

export type { Headline };

export interface Frame {
  type: string;
  alt: string;
  title?: string;
  subtitle?: string;
  locale: string;
  width: number;
  height: number;
  responsive: boolean;
  heightFixed: boolean;
  widthFixed: boolean;
  preset: PresetTokens;
  geometry: PresetGeometry;
  id: string;
  mark: Record<string, unknown>;
  encoding: Record<string, unknown>;
  /** false hides the legend. Otherwise the placement. */
  legend: false | "top" | "right" | "bottom" | "left";
  legendValues: boolean;
  /** Comma-joined interaction.export formats, or "". */
  exportMark: string;
  /** a11y.description. openChart exposes it with aria-describedby. */
  description?: string;
  /** size.padding. Drawn by openChart for every type that uses this frame. */
  pad: Inset;
  /** Figure above the plot. openChart reserves a band and draws it. */
  headline?: Headline;
}

export interface ChartSize {
  width: number;
  height: number;
  responsive: boolean;
  heightFixed: boolean;
  widthFixed: boolean;
  pad: Inset;
}

/**
 * Width, height, and padding for every chart.
 * aspectRatio sets the height only when height is `auto`.
 * minHeight raises the height and never shrinks it.
 * An explicit height wins over the ratio.
 */
function positiveSize(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) && value >= 1 ? Math.min(value, 16384) : undefined;
}

export function chartSize(spec: Record<string, unknown>, fallback: { width: number; height: number }): ChartSize {
  const size = isRecord(spec.size) ? spec.size : {};
  const widthNum = positiveSize(size.width);
  const heightNum = positiveSize(size.height);
  const widthFixed = widthNum !== undefined;
  const heightFixed = heightNum !== undefined;
  const width = widthFixed ? widthNum : fallback.width;
  const responsive = size.width === undefined || size.width === "auto";
  let height = fallback.height;
  if (heightFixed) height = heightNum;
  else if (size.height === "auto" && typeof size.aspectRatio === "number" && size.aspectRatio > 0) {
    height = Math.min(16384, Math.max(1, Math.round(width / size.aspectRatio)));
  }
  const minHeight = positiveSize(size.minHeight);
  if (minHeight !== undefined && minHeight > height) height = minHeight;
  return { width, height, responsive, heightFixed, widthFixed, pad: readInset(spec) };
}

export function readFrame(
  spec: Record<string, unknown>,
  fallback: { width: number; height: number },
): Frame {
  const box = chartSize(spec, fallback);
  const alt = isRecord(spec.a11y) && typeof spec.a11y.alt === "string" ? spec.a11y.alt : "";
  const type = typeof spec.type === "string" ? spec.type : "chart";
  const idSource = typeof spec.id === "string" ? spec.id : alt || type;
  return {
    type,
    alt,
    title: typeof spec.title === "string" ? spec.title : undefined,
    subtitle: typeof spec.subtitle === "string" ? spec.subtitle : undefined,
    locale: typeof spec.locale === "string" && localeTagOk(spec.locale) ? spec.locale.trim() : "en-US",
    width: box.width,
    height: box.height,
    responsive: box.responsive,
    heightFixed: box.heightFixed,
    widthFixed: box.widthFixed,
    pad: box.pad,
    preset: resolvePreset(spec.theme),
    geometry: resolveGeometry(spec.theme),
    id: `ck${hash(idSource)}`,
    mark: isRecord(spec.mark) ? spec.mark : {},
    encoding: isRecord(spec.encoding) ? spec.encoding : {},
    legend: legendPlacement(spec),
    legendValues: isRecord(spec.legend) && spec.legend.values === true,
    exportMark: exportList(spec),
    description: longDesc(spec),
    headline: readHeadline(spec),
  };
}

function cssText(value: unknown, limit: number): string {
  if (typeof value !== "string") return "";
  const text = value.trim().replace(/["<>]/g, "");
  return text.length > 0 && text.length <= limit ? text : "";
}

export function readHeadline(spec: Record<string, unknown>): Headline | undefined {
  if (!isRecord(spec.headline)) return;
  const label = cssText(spec.headline.label, 80);
  const value = cssText(spec.headline.value, 40);
  const compare = cssText(spec.headline.compare, 40);
  const delta = cssText(spec.headline.delta, 24);
  const tone = spec.headline.tone === "negative" || spec.headline.tone === "neutral" ? spec.headline.tone : spec.headline.tone === "positive" ? "positive" : "";
  if (!label && !value && !compare && !delta && !tone) return;
  return { label, value, compare, delta, tone };
}

/** png,svg,csv from interaction.export. Empty when the menu is off. */
export function exportList(spec: Record<string, unknown>): string {
  const interaction = isRecord(spec.interaction) ? spec.interaction : undefined;
  const list = interaction && Array.isArray(interaction.export) ? interaction.export : [];
  const out: string[] = [];
  for (const item of list) if ((item === "png" || item === "svg" || item === "csv") && !out.includes(item)) out.push(item);
  return out.join(",");
}

export function readTable(spec: Record<string, unknown>): DataTable | null {
  const read = loadTable(spec);
  return read.ok ? read.table : null;
}

export interface MetricBand {
  from: number;
  to: number;
  color?: string;
  label?: string;
}

export interface Metric {
  value: number;
  label?: string;
  min: number;
  max: number;
  target?: number;
  delta?: number;
  deltaFormat: unknown;
  goodDirection: "up" | "down";
  format?: unknown;
  bands: MetricBand[];
}

export function readMetric(spec: Record<string, unknown>): Metric | null {
  if (!isRecord(spec.metric) || typeof spec.metric.value !== "number" || !Number.isFinite(spec.metric.value)) {
    return null;
  }
  const metric = spec.metric;
  const value = metric.value;
  if (typeof value !== "number") return null;
  const bands: MetricBand[] = [];
  if (Array.isArray(metric.bands)) {
    for (const band of metric.bands) {
      if (!isRecord(band) || typeof band.from !== "number" || typeof band.to !== "number") continue;
      bands.push({
        from: band.from,
        to: band.to,
        color: typeof band.color === "string" ? band.color : undefined,
        label: typeof band.label === "string" ? band.label : undefined,
      });
    }
  }
  return {
    value,
    label: typeof metric.label === "string" ? metric.label : undefined,
    min: typeof metric.min === "number" ? metric.min : 0,
    max: typeof metric.max === "number" ? metric.max : 100,
    target: typeof metric.target === "number" ? metric.target : undefined,
    delta: typeof metric.delta === "number" ? metric.delta : undefined,
    deltaFormat: metric.deltaFormat === undefined ? { style: "percent", signed: true } : metric.deltaFormat,
    goodDirection: metric.goodDirection === "down" ? "down" : "up",
    format: metric.format,
    bands,
  };
}

export function fieldOf(value: unknown): string | undefined {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return fieldOf(value[0]);
  if (isRecord(value) && typeof value.field === "string") return value.field;
  return undefined;
}

/**
 * The named field when that column exists.
 * Otherwise the first fallback column that exists.
 * A missing or unknown name does not invent NaNs; render keeps a real column.
 */
export function knownField(value: unknown, fields: readonly string[], fallbacks: readonly string[] = []): string | undefined {
  const named = fieldOf(value);
  if (named && fields.includes(named)) return named;
  for (const name of fallbacks) if (fields.includes(name)) return name;
  return undefined;
}

/** First column that holds a non-empty string, skipping `skip`. */
export function textField(table: DataTable, skip: readonly string[] = []): string | undefined {
  for (const name of table.fields) {
    if (skip.includes(name)) continue;
    const values = table.columns[name];
    if (!values) continue;
    const list = Array.isArray(values) ? values : Array.from(values as ArrayLike<unknown>);
    if (list.some((item) => typeof item === "string" && item.length > 0)) return name;
  }
  return undefined;
}

/** First column that holds a finite number, skipping `skip`. */
export function numericField(table: DataTable, skip: readonly string[] = []): string | undefined {
  for (const name of table.fields) {
    if (skip.includes(name)) continue;
    const values = table.columns[name];
    if (!values) continue;
    const list = Array.isArray(values) ? values : Array.from(values as ArrayLike<unknown>);
    if (list.some((item) => typeof item === "number" && Number.isFinite(item))) return name;
  }
  return undefined;
}

export function channelFormat(value: unknown): unknown {
  const channel = Array.isArray(value) ? value[0] : value;
  if (!isRecord(channel)) return undefined;
  return channel.format;
}

export function column(table: DataTable, field: string | undefined): unknown[] {
  if (!field) return [];
  const values = table.columns[field];
  if (!values) return [];
  return Array.isArray(values) ? values : Array.from(values);
}

const NUMERIC_STRING = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?$/;

/** A finite number, or a string that is only that number. Units such as "10%" stay null. */
export function asNumber(value: unknown): number | null {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value !== "string") return null;
  const text = value.trim();
  if (!NUMERIC_STRING.test(text)) return null;
  const number = Number(text);
  return Number.isFinite(number) ? number : null;
}

export interface ColorEncoding {
  field?: string;
  constant?: string;
  range?: string[];
  domain?: string[];
  title?: string;
}

export function readColor(value: unknown): ColorEncoding | undefined {
  if (value === undefined) return undefined;
  if (typeof value === "string") return { field: value };
  if (!isRecord(value)) return undefined;
  const constant = typeof value.value === "string" ? value.value : undefined;
  if (constant && typeof value.field !== "string") return { constant };
  const range = Array.isArray(value.range) ? value.range.filter((item): item is string => typeof item === "string") : undefined;
  const domain = Array.isArray(value.domain) ? value.domain.map((item) => String(item)).filter((item) => item.length > 0) : undefined;
  return {
    field: typeof value.field === "string" ? value.field : undefined,
    constant,
    range: range && range.length >= 2 ? range : undefined,
    domain: domain && domain.length ? domain : undefined,
    title: typeof value.title === "string" ? value.title : undefined,
  };
}

export function readSizeRange(value: unknown): { field?: string; range: [number, number] } | undefined {
  if (typeof value === "string") return { field: value, range: [3, 24] };
  if (!isRecord(value) || typeof value.field !== "string") return undefined;
  const range =
    Array.isArray(value.range) && value.range.length >= 2 && typeof value.range[0] === "number" && typeof value.range[1] === "number"
      ? ([value.range[0], value.range[1]] as [number, number])
      : ([3, 24] as [number, number]);
  return { field: value.field, range };
}

export function scaleTypeOf(channel: unknown): string | undefined {
  if (!isRecord(channel) || !isRecord(channel.scale) || typeof channel.scale.type !== "string") return undefined;
  return channel.scale.type;
}

export function wantsZero(channel: unknown, fallback: boolean): boolean {
  if (isRecord(channel) && isRecord(channel.scale) && typeof channel.scale.zero === "boolean") return channel.scale.zero;
  return fallback;
}

export function resolveDomain(values: ArrayLike<number>, channel: unknown, zero: boolean): [number, number] {
  let min = Infinity;
  let max = -Infinity;
  let seen = false;
  for (let i = 0; i < values.length; i++) {
    const value = values[i];
    if (!Number.isFinite(value)) continue;
    seen = true;
    if (value < min) min = value;
    if (value > max) max = value;
  }
  if (zero) {
    seen = true;
    if (0 < min) min = 0;
    if (0 > max) max = 0;
  }
  if (!seen) {
    min = 0;
    max = 1;
  }
  if (min === max) {
    min -= Math.abs(min) || 1;
    max += Math.abs(max) || 1;
  }
  const niceOff = isRecord(channel) && isRecord(channel.scale) && channel.scale.nice === false;
  if (!niceOff) {
    const [niceMin, niceMax] = niceDomain(min, max);
    min = niceMin;
    max = niceMax;
  }
  if (isRecord(channel) && isRecord(channel.scale) && Array.isArray(channel.scale.domain)) {
    const domain = channel.scale.domain;
    if (typeof domain[0] === "number") min = domain[0];
    if (typeof domain[1] === "number") max = domain[1];
  }
  if (min === max) max = min + 1;
  return [min, max];
}

export function axisOn(spec: Record<string, unknown>, key: "x" | "y" | "y2"): boolean {
  const axes = isRecord(spec.axes) ? spec.axes : undefined;
  if (!axes || axes[key] === undefined) return key !== "y2";
  return axes[key] !== false;
}

export function gridStyle(spec: Record<string, unknown>): false | "solid" | "dashed" | "dotted" {
  const axes = isRecord(spec.axes) ? spec.axes : undefined;
  const y = axes && isRecord(axes.y) ? axes.y.grid : undefined;
  if (y === false) return false;
  if (y === true || y === undefined) return "solid";
  if (y === "solid" || y === "dashed" || y === "dotted") return y;
  return "dashed";
}

export function axisTitle(spec: Record<string, unknown>, key: "x" | "y"): string | undefined {
  const axes = isRecord(spec.axes) ? spec.axes : undefined;
  const axis = axes && isRecord(axes[key]) ? axes[key] : undefined;
  if (axis && typeof axis.title === "string") return axis.title;
  return undefined;
}

function legendPlacement(spec: Record<string, unknown>): Frame["legend"] {
  if (spec.legend === false) return false;
  if (isRecord(spec.legend)) {
    if (spec.legend.show === false) return false;
    const position = spec.legend.position;
    if (position === "top" || position === "right" || position === "bottom" || position === "left") return position;
  }
  return "top";
}
