import { brandTheme, geometries, presets, registerGeometry, registerPreset } from "./feature-hooks";
import { readFontFamily } from "./font";
import { midnight as midnightBase } from "./themes/midnight-tokens";
import { softAccent, softDark, softLight } from "./themes/soft-colors.js";

export { registerGeometry, registerPreset };

/** Preset fallbacks. Paint uses `var(--ck-*)` first so a host can override every token. */

export interface PresetTokens {
  /** Fixed scheme for a named Soft preset. Omit to follow the page. */
  scheme?: "light" | "dark";
  background: string;
  surface: string;
  text: string;
  muted: string;
  grid: string;
  axis: string;
  /** Gauge and progress-ring track. Hosts override with --ck-track. */
  track: string;
  accent: string;
  /** Ink on the page. Not a fill behind text. */
  positive: string;
  negative: string;
  /** Solid fill behind text. Darker than the ink so the label clears 4.5:1. */
  positiveFill?: string;
  negativeFill?: string;
  /** Fills. Hosts override with --ck-series-N. */
  series: string[];
  /** Strokes at or under 2px. Hosts override with --ck-line-N. */
  lines: string[];
  /**
   * Series came from mark.palette. Paint those colours directly so a host
   * --ck-series-N does not cover the spec. Unset for theme tokens.
   */
  explicit?: boolean;
  /** Written onto the chart as --ck-font-family. Omitted inherits the page font. */
  fontFamily?: string;
  /** Tick and axis-title size in px. Omitted uses the chart default. */
  fontSize?: number;
}

/** Render-time geometry. Gap moves bar positions, so it is chosen here rather than live from CSS. */
export interface PresetGeometry {
  strokeWidth: number;
  /** Sparkline and mini-area stroke when mark.strokeWidth is omitted. */
  compactStroke: number;
  cornerRadius: number;
  gap: number;
  fillOpacity: number;
  points: "none" | "hover" | "always";
  pointSize: number;
}

/**
 * Soft, the default when theme is omitted, "auto", or "soft".
 * The plot fill is transparent so a white page and any other page show through.
 * The #f5f5f7 / #1c1c1e card is optional: set --ck-background, or use the stylesheet.
 * Colour fallbacks use light-dark() so the page color-scheme wins. --ck-* still wins over these.
 * Fills and strokes share one palette. The contrast and colour-vision checks live in theme.test.ts.
 */
const softSeries = ldList(softLight, softDark);

export const auto: PresetTokens = {
  background: "transparent",
  surface: ld("#ffffff", "#2c2c2e"),
  text: ld("#1d1d1f", "#f5f5f7"),
  muted: ld("#6e6e73", "#a1a1a6"),
  grid: ld("rgba(0, 0, 0, 0.08)", "rgba(255, 255, 255, 0.11)"),
  axis: ld("rgba(0, 0, 0, 0.2)", "rgba(255, 255, 255, 0.24)"),
  track: ld("rgba(0, 0, 0, 0.10)", "rgba(255, 255, 255, 0.16)"),
  accent: softAccent,
  positive: ld("#087950", "#45d38a"),
  negative: ld("#ce334e", "#ff737c"),
  positiveFill: "#087950",
  negativeFill: "#ce334e",
  series: softSeries,
  lines: softSeries,
};

/** Same tokens as auto. Named so `theme: "soft"` does not fall through to midnight. */
export const soft: PresetTokens = auto;

const softGeometry: PresetGeometry = {
  strokeWidth: 2.35,
  compactStroke: 2,
  cornerRadius: 8,
  gap: 0.34,
  fillOpacity: 0.15,
  points: "none",
  pointSize: 3,
};

registerGeometry("auto", softGeometry);
registerGeometry("soft", softGeometry);

/** Geometry for midnight and for presets that do not name their own. */
const legacyGeometry: PresetGeometry = {
  strokeWidth: 2,
  compactStroke: 1.5,
  cornerRadius: 3,
  gap: 0.25,
  fillOpacity: 0.28,
  points: "hover",
  pointSize: 3,
};

registerPreset("auto", auto);
registerPreset("soft", soft);

/** Merge a preset onto midnight and register it. Unchanged tokens stay on the base. */
export function definePreset(name: string, delta: Partial<PresetTokens>): PresetTokens {
  return registerPreset(name, {
    ...midnightBase,
    ...delta,
    series: delta.series ?? midnightBase.series,
    // A preset that names series and not lines was inheriting midnight's
    // bright strokes, which miss 3:1 on a light card.
    lines: delta.lines ?? delta.series ?? midnightBase.lines,
  });
}

export function resolvePreset(theme: unknown): PresetTokens {
  const name = presetName(theme);
  const mode = isRecord(theme) && theme.mode === "dark" ? "dark" : isRecord(theme) && theme.mode === "light" ? "light" : "auto";
  const midnight = presets.get("midnight");
  let base = presets.get(name) ?? midnight ?? auto;
  // A named Soft chart stays Soft in a dark export. Bare mode: "dark" keeps
  // its documented Midnight shortcut for existing specs.
  if (mode !== "auto" && isRecord(theme) && (theme.preset === "soft" || theme.preset === "auto")) base = { ...base, scheme: mode };
  else if (mode === "dark" && midnight) base = midnight;
  else if (mode === "light" && name === "midnight") base = auto;
  const branded = brandOf(theme);
  if (branded && brandTheme) {
    try {
      base = brandTheme(branded, mode);
    } catch (error) {
      if (!(error instanceof TypeError)) throw error;
    }
  }
  const tokens = themeRecord(theme);
  if (!tokens) return base;
  const next: PresetTokens = { ...base };
  for (const key of Object.keys(TOKEN_KEYS) as (keyof PresetTokens)[]) {
    const color = colorOverride(tokens[key]);
    if (typeof color === "string") next[key] = color as never;
  }
  if (Array.isArray(tokens.series)) {
    const safe = tokens.series.filter((item): item is string => typeof item === "string" && isSafePaint(item));
    if (safe.length > 0) next.series = safe;
  }
  if (Array.isArray(tokens.lines)) {
    const safe = tokens.lines.filter((item): item is string => typeof item === "string" && isSafePaint(item));
    if (safe.length > 0) next.lines = safe;
  } else if (Array.isArray(tokens.series)) next.lines = next.series;
  if (tokens.fontFamily !== undefined) {
    const family = readFontFamily(tokens.fontFamily);
    if (family.inherit) next.fontFamily = undefined;
    else if (family.ok) next.fontFamily = family.family;
  }
  const size = typeSize(tokens.fontSize);
  if (size) next.fontSize = size;
  return next;
}

function typeSize(value: unknown): number | undefined {
  if (typeof value !== "number" || !Number.isFinite(value)) return;
  const size = Math.round(value);
  return size >= 6 && size <= 32 ? size : undefined;
}

// Entry points can bundle separate copies of this module. They share the registry.
export function isSoftGeometry(geometry: PresetGeometry): boolean {
  return geometry === geometries.get("soft");
}

export function resolveGeometry(theme: unknown): PresetGeometry {
  return geometries.get(presetName(theme)) ?? legacyGeometry;
}

export function cssVar(token: string, fallback: string): string {
  return `var(--ck-${token}, ${escAttr(fallback)})`;
}

const TOKEN_KEYS: Record<string, keyof PresetTokens> = {
  background: "background",
  surface: "surface",
  text: "text",
  muted: "muted",
  grid: "grid",
  axis: "axis",
  accent: "accent",
  positive: "positive",
  negative: "negative",
  positiveFill: "positiveFill",
  negativeFill: "negativeFill",
  track: "track",
};

/** Series paint: host --ck-series-N, then shadcn --chart-N, then the preset. A spec palette skips the variables. */
function seriesPaint(n: number, preset: PresetTokens): string {
  const index = ((n - 1) % preset.series.length + preset.series.length) % preset.series.length;
  const fallback = preset.series[index] ?? preset.accent;
  if (preset.explicit) return literalPaint(fallback, preset);
  return `var(--ck-series-${n}, var(--chart-${n}, ${escAttr(fallback)}))`;
}

/** A palette entry: a token still tracks the theme, a CSS colour stays itself. */
function literalPaint(color: string, preset: PresetTokens): string {
  const key = Object.prototype.hasOwnProperty.call(TOKEN_KEYS, color) ? TOKEN_KEYS[color] : undefined;
  if (key && key !== "series" && key !== "lines") {
    const fallback = preset[key];
    return cssVar(color, typeof fallback === "string" ? fallback : preset.accent);
  }
  const s = color.trim();
  return isCssColor(s) || NAMED_COLOR.test(s) ? s : escAttr(preset.accent);
}

/**
 * Soft defaults and strokes at or under 2px. Hosts can set --ck-line-N to a darker
 * variant; when that variable is unset the series colour is used, so the
 * default paint does not change.
 */
export function lineStroke(color: string, width: number, lines?: readonly string[], useToken = false): string {
  if (!useToken && !(width <= 2)) return color;
  const match = /^var\(--ck-series-(\d+),/.exec(color);
  if (!match) return color;
  const index = Number(match[1]) - 1;
  // Soft shares one palette, so the host's series token also paints its lines.
  const ink = lines === presets.get("soft")?.lines ? color : lines?.[index % lines.length];
  return cssVar(`line-${match[1]}`, ink ?? color);
}

/** A CSS color, a var(), or a theme token name (`series-3`, `positive`, …). */
export function paint(color: string | undefined, preset: PresetTokens, seriesIndex = 0): string {
  if (!color) return seriesPaint(seriesIndex + 1, preset);
  const s = color.trim();
  const seriesMatch = /^series-(\d+)$/.exec(s);
  if (seriesMatch) return seriesPaint(Number(seriesMatch[1]), preset);
  const chartVar = /^var\(--chart-(\d+)\)$/.exec(s);
  if (chartVar) return seriesPaint(Number(chartVar[1]), preset);
  const key = Object.prototype.hasOwnProperty.call(TOKEN_KEYS, s) ? TOKEN_KEYS[s] : undefined;
  if (key) {
    const fallback = preset[key];
    return cssVar(s, typeof fallback === "string" ? fallback : preset.accent);
  }
  const bare = /^var\(--[A-Za-z0-9-_]+\)$/.exec(s);
  if (bare) {
    const fallback = preset.series[seriesIndex % preset.series.length] ?? preset.accent;
    return `${s.slice(0, -1)}, ${escAttr(fallback)})`;
  }
  return isCssColor(s) || NAMED_COLOR.test(s) ? s : seriesPaint(seriesIndex + 1, preset);
}

function presetName(theme: unknown): string {
  const name = typeof theme === "string" ? theme : isRecord(theme) && typeof theme.preset === "string" ? theme.preset : null;
  if (name === null || name === "auto") return "auto";
  if (presets.has(name)) return name;
  return presets.has("midnight") ? "midnight" : "auto";
}

function brandOf(theme: unknown): string[] | undefined {
  if (!isRecord(theme)) return;
  const value = theme.brand;
  if (typeof value === "string" && value.length > 0) return [value];
  if (!Array.isArray(value)) return;
  const colors = value.filter((item): item is string => typeof item === "string" && item.length > 0);
  return colors.length > 0 ? colors : undefined;
}

function themeRecord(theme: unknown): Record<string, unknown> | undefined {
  if (!isRecord(theme) || !isRecord(theme.tokens)) return undefined;
  return theme.tokens;
}

const COLOR_FN = /^(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color(?:-mix)?|light-dark|var)$/i;
const NAMED_COLOR = /^[a-z]{3,24}$/i;

function escAttr(v: string): string {
  return v.replace(/[&<>"]/g, (c) => (c === "&" ? "&amp;" : c === "<" ? "&lt;" : c === ">" ? "&gt;" : "&quot;"));
}

export function isCssColor(value: string): boolean {
  const s = value.trim();
  if (!s || s.length > 160 || !/^[#0-9a-zA-Z(),.% \t+\-/_]+$/.test(s)) return false;
  if (s === "transparent" || /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(s)) return true;
  const open = s.indexOf("(");
  if (open < 3 || !s.endsWith(")") || !COLOR_FN.test(s.slice(0, open))) return false;
  let d = 0;
  for (let i = open; i < s.length; i++) {
    if (s[i] === "(") d++;
    else if (s[i] === ")" && (--d < 0 || (d === 0 && i < s.length - 1))) return false;
  }
  if (d) return false;
  for (const m of s.matchAll(/([a-z0-9_-]*)\(/gi)) {
    if (!COLOR_FN.test(m[1])) return false;
    if (/^var$/i.test(m[1]) && !/^[ \t]*--[A-Za-z0-9_-]+(?:[ \t]*,[ \t]*[^, \t)]|[ \t]*\))/.test(s.slice((m.index ?? 0) + m[0].length))) return false;
  }
  return true;
}

export function isSafePaint(value: string): boolean {
  const s = value.trim();
  return Boolean(s && (Object.prototype.hasOwnProperty.call(TOKEN_KEYS, s) || /^series-\d+$/.test(s) || isCssColor(s) || NAMED_COLOR.test(s)));
}

function colorOverride(value: unknown): string | undefined {
  return typeof value === "string" && isCssColor(value) ? value.trim() : undefined;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function ld(light: string, dark: string): string {
  return light === dark ? light : `light-dark(${light}, ${dark})`;
}

function ldList(light: readonly string[], dark: readonly string[]): string[] {
  return light.map((color, index) => ld(color, dark[index] ?? color));
}
