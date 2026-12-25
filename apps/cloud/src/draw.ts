import { createHash } from "node:crypto";
import { render as renderExtra } from "@chartkitdev/core/extra";
import { renderBarList } from "@chartkitdev/core/charts/bar-list";
import { repair, type RepairResult } from "@chartkitdev/core/validate";
import { repairPhase4 } from "@chartkitdev/core/validate/phase4";
import { bakeFontFallback } from "../../../packages/core/src/font.ts";
import { isCssColor, resolvePreset } from "../../../packages/core/src/theme.ts";
import { canonical } from "./charts.ts";
import { FONT_FALLBACK, rasterize } from "./png.ts";
import { CARD_HEIGHT, CARD_WIDTH, presentSvg, themeIsDark } from "./watermark.ts";

export const PHASE4 = new Set(["gantt", "timeline", "quadrant", "venn", "journey"]);

export interface Frame {
  w?: number;
  h?: number;
  scale: number;
  theme?: string;
  /**
   * Plate color written to theme.tokens.background.
   * Omitted on a transparent Soft/Refined/Editorial preset becomes CLOUD_PLATE.
   */
  background?: string;
  format: "svg" | "png";
  watermark: boolean;
  /** Draw the 1200×628 share card. w, h, scale, and format are forced in the handler. */
  card?: boolean;
}

/**
 * Opaque stand-in for the white page Soft was designed to sit on.
 * Chat lightboxes are often black; a transparent plot leaves dark axis ink on that black.
 */
export const CLOUD_PLATE = "#ffffff";

/** Longest side of a drawing, in SVG units. The `w` and `h` parameters and `spec.size` share it. */
export const MAX_SIDE = 4096;
/**
 * Most pixels one PNG may hold: width x height x scale squared.
 * resvg keeps the whole bitmap in memory and a Workers isolate has about 128 MB, so this is well under 4096 x 4096.
 * 4,000,000 covers 1600 x 1200 at scale 1 and 1200 x 800 at scale 2.
 */
export const MAX_PNG_PIXELS = 4_000_000;
/** Most rows in `spec.data`. The 1 MB body cap alone still lets through enough rows to take seconds to draw. */
export const MAX_ROWS = 20_000;
/** Most steps in `spec.transform`. */
export const MAX_TRANSFORMS = 20;

const TRANSPARENT_PRESETS = new Set(["auto", "soft", "refined", "editorial"]);

export interface Drawn {
  status: number;
  svg: string;
  body: Uint8Array;
  contentType: string;
  result: RepairResult;
  width: number;
  height: number;
}

export async function drawSpec(input: unknown, frame: Frame): Promise<Drawn> {
  const framed = withFrame(input, frame);
  const preLimit = overLimit(framed);
  let result: RepairResult;
  if (preLimit) {
    result = { ok: false, spec: framed, applied: [], warnings: [], errors: [preLimit], diagnostics: [preLimit] };
  } else {
    const checked = check(framed);
    const spec = applyCloudPlate(checked.spec, frame);
    result = spec === checked.spec ? checked : { ...checked, spec };
    const tooBig = result.ok ? overLimit(result.spec) : null;
    if (tooBig) result = failResult(result, tooBig);
  }
  let drawn = "";
  if (result.ok) {
    try {
      drawn = render(result.spec);
    } catch {
      result = failResult(result, cloudError("/type", "the renderer failed on this spec"));
    }
  }
  const failure = result.ok ? drawFailure(result.spec, drawn) ?? pngOverLimit(drawn, frame) : null;
  if (failure) result = failResult(result, failure);
  let failed = !result.ok;
  const dark = failed ? false : themeIsDark(frame.theme, drawn);
  const theme = isRecord(result.spec) ? result.spec.theme : undefined;
  const plate = failed ? CLOUD_PLATE : explicitBackground(theme) ?? (dark ? "#0c0c0c" : CLOUD_PLATE);
  let family = failed || !isRecord(result.spec) ? "" : resolvePreset(result.spec.theme).fontFamily ?? "";
  let svg = bakeFontFallback(
    presentSvg(failed ? errorPicture(result) : drawn, {
      watermark: failed || frame.watermark,
      dark,
      plate,
    }),
    family,
  );
  if (frame.card && !failed) svg = fitCard(svg);
  if (!failed) {
    const paddedOver = pngOverLimit(svg, frame);
    if (paddedOver) {
      result = failResult(result, paddedOver);
      failed = true;
      family = "";
      svg = bakeFontFallback(presentSvg(errorPicture(result), { watermark: true, dark: false, plate: CLOUD_PLATE }), "");
    }
  }
  const size = svgSize(svg);
  if (frame.format === "png") {
    try {
      // The error picture is a fixed 640 x 240, so it is drawn at scale 1 whatever the request asked for.
      const png = await rasterize(svg, failed ? 1 : frame.scale, family);
      return { status: failed ? 422 : 200, svg, body: png, contentType: "image/png", result, width: size.width, height: size.height };
    } catch {
      if (failed) throw new Error("could not rasterize the error picture");
      const broken = failResult(result, cloudError("", "the PNG could not be rasterized", "Ask for format=svg, or a smaller size or scale."));
      const picture = bakeFontFallback(presentSvg(errorPicture(broken), { watermark: true, dark: false, plate: CLOUD_PLATE }), "");
      const pictureSize = svgSize(picture);
      const png = await rasterize(picture, 1, "");
      return { status: 422, svg: picture, body: png, contentType: "image/png", result: broken, width: pictureSize.width, height: pictureSize.height };
    }
  }
  return {
    status: failed ? 422 : 200,
    svg,
    body: new TextEncoder().encode(svg),
    contentType: "image/svg+xml; charset=utf-8",
    result,
    width: size.width,
    height: size.height,
  };
}

export function repairSpec(input: unknown, frame: Pick<Frame, "w" | "h" | "theme">): RepairResult {
  return check(withFrame(input, { ...frame, format: "svg", scale: 1, watermark: false }));
}

export function cacheKey(input: unknown, frame: Frame, state: string): string {
  return createHash("sha256").update(canonical({ input, frame, state })).digest("hex");
}

export function parseSpec(raw: string): unknown | Error {
  const text = raw.trim();
  if (!text) return new Error("missing spec");
  if (text.startsWith("{") || text.startsWith("[")) {
    try {
      return JSON.parse(text) as unknown;
    } catch (error) {
      return error instanceof Error ? error : new Error(String(error));
    }
  }
  try {
    const pad = text.replace(/-/g, "+").replace(/_/g, "/");
    const padded = pad + "=".repeat((4 - (pad.length % 4)) % 4);
    return JSON.parse(Buffer.from(padded, "base64").toString("utf8")) as unknown;
  } catch (error) {
    return error instanceof Error ? error : new Error(String(error));
  }
}

export function readFrame(source: { get(name: string): string | null }): Frame | string {
  const format = source.get("format") || "svg";
  if (format !== "svg" && format !== "png") return "format must be svg or png";
  const w = readNumber(source.get("w"), 4096);
  const h = readNumber(source.get("h"), 4096);
  const scale = readNumber(source.get("scale"), 4);
  if (w === "bad" || h === "bad" || scale === "bad") return "w, h, and scale must be numbers in range";
  const theme = source.get("theme") || undefined;
  if (theme && !/^[A-Za-z0-9-]{1,32}$/.test(theme)) return "theme must be a short name";
  const background = readBackground(source.get("background"));
  if (background === "bad") return "background must be a CSS color such as #ffffff, rgb(), hsl(), oklch(), or transparent";
  const frame: Frame = { format, w, h, scale: scale ?? 1, theme, background, watermark: true };
  if (source.get("card") === "1") frame.card = true;
  return frame;
}

/** Nest a chart that did not land on the card frame so the PNG is still 1200×628. */
function fitCard(svg: string): string {
  const size = svgSize(svg);
  if (size.width === CARD_WIDTH && size.height === CARD_HEIGHT) return svg;
  const open = svg.match(/<svg\b[^>]*>/)?.[0];
  const close = svg.lastIndexOf("</svg>");
  if (!open || close < 0) return svg;
  const box = open.match(/\bviewBox="([^"]+)"/)?.[1] ?? `0 0 ${size.width || CARD_WIDTH} ${size.height || CARD_HEIGHT}`;
  const inner = svg.slice(open.length, close);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${CARD_WIDTH}" height="${CARD_HEIGHT}" viewBox="0 0 ${CARD_WIDTH} ${CARD_HEIGHT}" role="img"><svg x="0" y="0" width="${CARD_WIDTH}" height="${CARD_HEIGHT}" viewBox="${box}" preserveAspectRatio="xMidYMid meet">${inner}</svg></svg>`;
}

function check(spec: unknown): RepairResult {
  if (exceedsDepth(spec, 64)) {
    const err = cloudError("", "spec nesting exceeds maximum depth of 64");
    return { ok: false, spec: {}, applied: [], warnings: [], errors: [err], diagnostics: [err] };
  }
  const type = isRecord(spec) && typeof spec.type === "string" ? spec.type : "";
  return PHASE4.has(type) ? repairPhase4(spec) : repair(spec);
}

function exceedsDepth(root: unknown, maxDepth: number): boolean {
  const stack: Array<{ value: unknown; depth: number }> = [{ value: root, depth: 0 }];
  while (stack.length > 0) {
    const item = stack.pop()!;
    if (item.depth > maxDepth) return true;
    const value = item.value;
    if (Array.isArray(value)) {
      for (let i = 0; i < value.length; i++) {
        const child = value[i];
        if (child !== null && typeof child === "object") stack.push({ value: child, depth: item.depth + 1 });
      }
    } else if (isRecord(value)) {
      for (const child of Object.values(value)) {
        if (child !== null && typeof child === "object") stack.push({ value: child, depth: item.depth + 1 });
      }
    }
  }
  return false;
}

/**
 * Gallery charts the extra bundle leaves on their own entry.
 * bar-list stays out of line and all. Cloud still draws the docs try-it spec.
 */
function render(spec: unknown): string {
  if (isRecord(spec) && spec.type === "bar-list") return renderBarList(spec) ?? "";
  return renderExtra(spec);
}

/** Repair can accept a type the worker cannot draw. Say so instead of a generic picture. */
function drawFailure(spec: unknown, drawn: string): RepairResult["errors"][number] | null {
  if (drawn && !drawn.includes("ck-chart-error")) return null;
  const type = isRecord(spec) && typeof spec.type === "string" ? spec.type : "unknown";
  const unsupported = !drawn || drawn.includes("no renderer registered");
  return {
    code: unsupported ? "CK1010" : "CK1006",
    severity: "error",
    path: "/type",
    message: unsupported ? `type "${type}" is unsupported on Cloud` : `renderer for "${type}" could not draw this spec`,
    hint: unsupported ? "This type is not loaded by the Cloud worker." : undefined,
  };
}

/** CK1006 with a Cloud-specific message: the spec is valid, but this service will not draw it. */
function cloudError(path: string, message: string, hint?: string): RepairResult["errors"][number] {
  return { code: "CK1006", severity: "error", path, message, hint };
}

/** Limits that are known before drawing: the frame, the row count, and transform steps. */
function overLimit(spec: unknown): RepairResult["errors"][number] | null {
  if (!isRecord(spec)) return null;
  if (isRecord(spec.size)) {
    for (const side of ["width", "height"] as const) {
      const value = spec.size[side];
      if (typeof value === "number" && value > MAX_SIDE) {
        return cloudError(`/size/${side}`, `size.${side} is ${value}; Cloud draws at most ${MAX_SIDE}`, `Set size.${side} to ${MAX_SIDE} or less.`);
      }
    }
  }
  const rows = dataRowCount(spec.data);
  if (rows > MAX_ROWS) {
    return cloudError("/data", `data has ${rows} rows; Cloud draws at most ${MAX_ROWS}`, "Aggregate or sample the rows before sending them.");
  }
  if (Array.isArray(spec.transform) && spec.transform.length > MAX_TRANSFORMS) {
    return cloudError(
      "/transform",
      `transform has ${spec.transform.length} steps; Cloud runs at most ${MAX_TRANSFORMS}`,
      `Reduce spec.transform to ${MAX_TRANSFORMS} steps or fewer.`,
    );
  }
  return null;
}

function dataRowCount(data: unknown): number {
  if (Array.isArray(data)) return data.length;
  if (ArrayBuffer.isView(data) && !(data instanceof DataView)) return (data as unknown as ArrayLike<unknown>).length;
  if (isRecord(data) && isRecord(data.columns)) {
    let max = 0;
    for (const col of Object.values(data.columns)) {
      if (Array.isArray(col)) max = Math.max(max, col.length);
      else if (ArrayBuffer.isView(col) && !(col instanceof DataView)) max = Math.max(max, (col as unknown as ArrayLike<unknown>).length);
    }
    return max;
  }
  return 0;
}

/** A PNG holds width x height x scale squared pixels in memory. Checked against the drawn size, not the request. */
function pngOverLimit(drawn: string, frame: Frame): RepairResult["errors"][number] | null {
  if (frame.format !== "png") return null;
  const size = svgSize(drawn);
  const pixels = size.width * size.height * frame.scale * frame.scale;
  if (pixels <= MAX_PNG_PIXELS) return null;
  return cloudError(
    "/size",
    `a ${size.width} x ${size.height} PNG at scale ${frame.scale} is ${Math.round(pixels).toLocaleString("en-US")} pixels; Cloud draws at most ${MAX_PNG_PIXELS.toLocaleString("en-US")}`,
    "Lower w, h or scale, or ask for format=svg, which has no pixel limit.",
  );
}

function failResult(result: RepairResult, error: RepairResult["errors"][number]): RepairResult {
  return {
    ...result,
    ok: false,
    errors: [error, ...result.errors],
    diagnostics: [error, ...result.diagnostics],
  };
}

function withFrame(spec: unknown, frame: Frame): unknown {
  if (!isRecord(spec)) return spec;
  const next: Record<string, unknown> = { ...spec };
  if (frame.theme) next.theme = frame.theme;
  if (frame.w || frame.h || frame.card) {
    const size = isRecord(next.size) ? { ...next.size } : {};
    if (frame.w) size.width = frame.w;
    if (frame.h) size.height = frame.h;
    if (frame.card) {
      delete size.minHeight;
      delete size.aspectRatio;
    }
    next.size = size;
  }
  return next;
}

/**
 * Soft, Refined, and Editorial leave the plot transparent so a web page shows through.
 * A Cloud file has no page. Paint #ffffff unless the agent set a color, or the preset is already opaque.
 * `background=transparent` keeps the clear plot. `theme=midnight` keeps its dark plate.
 */
function applyCloudPlate(spec: unknown, frame: Frame): unknown {
  if (!isRecord(spec)) return spec;
  if (frame.background === undefined && explicitBackground(spec.theme)) return spec;
  const color = frame.background ?? (resolvePreset(spec.theme).scheme === "dark" ? "#1c1c1e" : transparentPreset(spec.theme) ? CLOUD_PLATE : undefined);
  if (!color) return spec;
  return { ...spec, theme: themeWithBackground(spec.theme, color) };
}

function explicitBackground(theme: unknown): string | undefined {
  if (!isRecord(theme) || !isRecord(theme.tokens)) return undefined;
  const value = theme.tokens.background;
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed && isCssColor(trimmed) ? trimmed : undefined;
}

/** Named Soft dark gets its own plate above. The dark shortcut already has Midnight’s opaque background. */
function transparentPreset(theme: unknown): boolean {
  const name = presetName(theme);
  const mode = isRecord(theme) && (theme.mode === "dark" || theme.mode === "light") ? theme.mode : "auto";
  const known = name === "midnight" || TRANSPARENT_PRESETS.has(name);
  if (!known) return false;
  if (mode === "dark" && name !== "midnight") return false;
  if (mode === "light" && name === "midnight") return true;
  return TRANSPARENT_PRESETS.has(name);
}

function presetName(theme: unknown): string {
  if (typeof theme === "string" && theme) return theme;
  if (isRecord(theme) && typeof theme.preset === "string" && theme.preset) return theme.preset;
  return "auto";
}

function themeWithBackground(theme: unknown, color: string): Record<string, unknown> {
  if (typeof theme === "string" && theme) return { preset: theme, tokens: { background: color } };
  if (!isRecord(theme)) return { preset: "soft", tokens: { background: color } };
  const tokens = isRecord(theme.tokens) ? { ...theme.tokens, background: color } : { background: color };
  return { ...theme, tokens };
}

/** Same colors core will keep on theme.tokens.background. Named colors such as white are rejected. */
function readBackground(value: string | null): string | undefined | "bad" {
  if (value == null || value === "") return undefined;
  const color = value.trim();
  if (color.length > 80 || !isCssColor(color)) return "bad";
  return color;
}

function errorPicture(result: RepairResult): string {
  const lines = result.errors.map((error) => `${error.code} ${error.message}`);
  const shown = lines.slice(0, 6);
  if (lines.length > shown.length) shown.push(`${lines.length - shown.length} more`);
  if (shown.length === 0) shown.push("The spec is not drawable.");
  const text = shown
    .map(
      (line, index) =>
        `<text x="24" y="${64 + index * 22}" font-size="14" font-family="${FONT_FALLBACK}" fill="#1d1d1f">${escapeXml(line)}</text>`,
    )
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="240" viewBox="0 0 640 240" role="img"><title>ChartKit could not draw this spec</title><rect width="640" height="240" fill="#ffffff"/><text x="24" y="36" font-size="16" font-weight="650" font-family="${FONT_FALLBACK}" fill="#1d1d1f">ChartKit could not draw this spec</text>${text}</svg>`;
}

function svgSize(svg: string): { width: number; height: number } {
  const open = svg.match(/<svg\b[^>]*>/)?.[0] ?? "";
  const box = open.match(/\bviewBox="([^"]+)"/)?.[1]?.trim().split(/[\s,]+/).map(Number) ?? [];
  const width = numberAttr(open, "width") ?? (box.length === 4 ? box[2] : 0);
  const height = numberAttr(open, "height") ?? (box.length === 4 ? box[3] : 0);
  return { width: width || 0, height: height || 0 };
}

function numberAttr(open: string, name: string): number | undefined {
  const value = open.match(new RegExp(`\\b${name}="([^"]+)"`))?.[1];
  if (!value || value.endsWith("%")) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function readNumber(value: string | null, max: number): number | undefined | "bad" {
  if (value == null || value === "") return undefined;
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 1 || parsed > max) return "bad";
  return parsed;
}

function escapeXml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
