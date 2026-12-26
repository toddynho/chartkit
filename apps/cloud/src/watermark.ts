import { FONT_FALLBACK, svgScheme } from "./png.ts";

/** Server-only mark. The open-source library does not draw this. */

const MARK = "chartkit.dev";
const BAND = 16;
const HREF = "https://chartkit.dev/cloud";

/**
 * Outer margin on every Cloud SVG so a chat embed is not flush with the image edge.
 * The library drawing stays put. The viewBox (and a numeric width/height) grows, and the
 * plate is stretched to that frame. A percentage background rect is anchored at user 0,0,
 * so it does not cover the negative margin. The host color shows through and titles near
 * y=0 look flush with the white edge. Top is larger than the sides: legend swatches and
 * month labels sit close to y=0, and the watermark already opens the bottom.
 * A percentage width is left alone so a responsive embed still stretches.
 */
export const EMBED_PAD_TOP = 24;
export const EMBED_PAD_X = 16;
export const EMBED_PAD_BOTTOM = 12;

/** X summary_large_image crop is about 1.91:1. The card PNG is this frame at scale 1. */
export const CARD_WIDTH = 1200;
export const CARD_HEIGHT = 628;

/**
 * A feed shows the 1200-wide card at about 500 px, so card text is read at well under half size.
 * The chart is laid out on a frame CARD_ZOOM times smaller than the card and enlarged by that factor.
 * At 2, the library's 15 px title is 30 px in the card and its 10 to 12 px labels are 20 to 24 px.
 */
export const CARD_ZOOM = 2;
/** The most a card is enlarged. Past this the layout frame is too small to hold a chart. */
export const CARD_ZOOM_MAX = 3;
/** Smallest title, and smallest other text, in card pixels. A spec with smaller type than the library default gets a larger zoom. */
export const CARD_TITLE_MIN = 28;
export const CARD_LABEL_MIN = 18;

/**
 * Library drawing size whose padded Cloud SVG, enlarged `zoom` times, is exactly CARD_WIDTH by CARD_HEIGHT.
 * The watermark band is included only when the mark is drawn. The margin and the mark are enlarged with the chart.
 */
export function cardDrawingSize(watermark: boolean, zoom = CARD_ZOOM): { width: number; height: number } {
  return {
    width: CARD_WIDTH / zoom - EMBED_PAD_X * 2,
    height: CARD_HEIGHT / zoom - EMBED_PAD_TOP - EMBED_PAD_BOTTOM - (watermark ? BAND : 0),
  };
}

const LIGHT = new Set(["", "auto", "soft", "refined", "editorial"]);

export function themeIsDark(theme: string | undefined, svg: string): boolean {
  const scheme = svgScheme(svg);
  if (scheme) return scheme === "dark";
  if (theme && !LIGHT.has(theme)) return true;
  return svg.includes("var(--ck-background, #0c0c0c)") || svg.includes("var(--ck-text, #ffffff)");
}

/** Pad a library SVG for inline embed, and reserve the watermark band when asked. */
export function presentSvg(svg: string, options: { watermark: boolean; dark: boolean; plate?: string }): string {
  const openMatch = svg.match(/<svg\b[^>]*>/);
  const close = svg.lastIndexOf("</svg>");
  if (!openMatch || close < 0) return svg;
  const open = openMatch[0];
  const box = viewBox(open);
  const x0 = box?.x ?? 0;
  const y0 = box?.y ?? 0;
  const width = box?.w ?? numericAttr(open, "width") ?? 640;
  const height = box?.h ?? numericAttr(open, "height") ?? 360;
  const extraBottom = EMBED_PAD_BOTTOM + (options.watermark ? BAND : 0);
  const frame = {
    x: x0 - EMBED_PAD_X,
    y: y0 - EMBED_PAD_TOP,
    w: width + EMBED_PAD_X * 2,
    h: height + EMBED_PAD_TOP + extraBottom,
  };
  let nextOpen = setAttr(open, "viewBox", `${trimNum(frame.x)} ${trimNum(frame.y)} ${trimNum(frame.w)} ${trimNum(frame.h)}`);
  nextOpen = setAttr(nextOpen, "data-ck-embed", "1");
  const widthAttr = attr(open, "width");
  if (widthAttr && /^[0-9.]+$/.test(widthAttr)) nextOpen = setAttr(nextOpen, "width", trimNum(Number(widthAttr) + EMBED_PAD_X * 2));
  const heightAttr = attr(open, "height");
  if (heightAttr && /^[0-9.]+$/.test(heightAttr)) nextOpen = setAttr(nextOpen, "height", trimNum(Number(heightAttr) + EMBED_PAD_TOP + extraBottom));
  const updated = svg.replace(open, () => nextOpen);
  const fallback = options.plate ?? (options.dark ? "#0c0c0c" : "#ffffff");
  const plated = paintEmbedPlate(updated, frame, fallback);
  if (!options.watermark) return plated;
  const fill = options.dark ? "#9a9a9a" : "#6e6e73";
  const x = trimNum(x0 + width - 8);
  const y = trimNum(y0 + height + 12);
  const mark = `<a data-ck-watermark="1" href="${HREF}" target="_blank" rel="noopener"><text x="${x}" y="${y}" text-anchor="end" font-size="10" font-family="${FONT_FALLBACK}" fill="${fill}">${MARK}</text></a>`;
  const shifted = close + (updated.length - svg.length) + (plated.length - updated.length);
  return `${plated.slice(0, shifted)}${mark}${plated.slice(shifted)}`;
}

export function stripWatermark(svg: string): string {
  return svg.replace(/\s*<a\b[^>]*\bdata-ck-watermark="1"[\s\S]*?<\/a>/, "");
}

/** Chart drawing with the embed margin and the reserved band folded back. */
export function chartBody(svg: string): { drawing: string; width: number; height: number } {
  const open = svg.match(/<svg\b[^>]*>/)?.[0] ?? "";
  const box = viewBox(open);
  const marked = Boolean(svg.match(/data-ck-watermark="1"/));
  const embed = attr(open, "data-ck-embed") === "1";
  let height = box?.h ?? numericAttr(open, "height") ?? 0;
  let width = box?.w ?? numericAttr(open, "width") ?? 0;
  if (embed) {
    width -= EMBED_PAD_X * 2;
    height -= EMBED_PAD_TOP + EMBED_PAD_BOTTOM;
  }
  if (marked) height -= BAND;
  const drawing = foldPlate(stripWatermark(svg).replace(/<svg\b[^>]*>/, "").replace(/<\/svg>\s*$/, ""));
  return { drawing, width, height };
}

/**
 * Library charts paint the page with `<rect width="100%" height="100%">`, which sits at
 * user 0,0 and misses the negative embed margin. Move that rect to the padded viewBox.
 * Charts with no full-bleed rect (a KPI card, an error picture) get an underlay instead.
 * `chartBody` folds both back so the library drawing still matches.
 */
function paintEmbedPlate(svg: string, frame: { x: number; y: number; w: number; h: number }, fallback: string): string {
  const bleed = svg.match(/<rect width="100%" height="100%" fill="([^"]*)"\s*\/>/);
  if (bleed) {
    const plate = plateTag("bleed", frame, bleed[1] ?? fallback);
    return svg.replace(bleed[0], () => plate);
  }
  return insertUnderlay(svg, plateTag("underlay", frame, fallback));
}

function plateTag(kind: "bleed" | "underlay", frame: { x: number; y: number; w: number; h: number }, fill: string): string {
  const safeFill = fill.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  return `<rect data-ck-plate="${kind}" x="${trimNum(frame.x)}" y="${trimNum(frame.y)}" width="${trimNum(frame.w)}" height="${trimNum(frame.h)}" fill="${safeFill}" />`;
}

function insertUnderlay(svg: string, plate: string): string {
  const open = svg.match(/<svg\b[^>]*>/);
  if (!open || open.index === undefined) return svg;
  let at = open.index + open[0].length;
  const head = /^(?:<title\b[^>]*>[\s\S]*?<\/title>)?(?:<desc\b[^>]*>[\s\S]*?<\/desc>)?/.exec(svg.slice(at));
  if (head) at += head[0].length;
  return svg.slice(0, at) + plate + svg.slice(at);
}

/** Put the library background rect back, and drop an underlay the library never drew. */
function foldPlate(svg: string): string {
  return svg
    .replace(/<rect data-ck-plate="bleed" x="[^"]*" y="[^"]*" width="[^"]*" height="[^"]*" fill="([^"]*)" \/>/g, (_match, fill: string) => {
      return `<rect width="100%" height="100%" fill="${fill}" />`;
    })
    .replace(/<rect data-ck-plate="underlay" x="[^"]*" y="[^"]*" width="[^"]*" height="[^"]*" fill="[^"]*" \/>/g, "");
}

function viewBox(open: string): { x: number; y: number; w: number; h: number } | null {
  const value = attr(open, "viewBox");
  if (!value) return null;
  const parts = value.trim().split(/[\s,]+/).map(Number);
  if (parts.length !== 4 || parts.some((part) => !Number.isFinite(part))) return null;
  return { x: parts[0] ?? 0, y: parts[1] ?? 0, w: parts[2] ?? 0, h: parts[3] ?? 0 };
}

function attr(open: string, name: string): string | undefined {
  return open.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
}

function numericAttr(open: string, name: string): number | undefined {
  const value = attr(open, name);
  if (!value || !/^[0-9.]+$/.test(value)) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function setAttr(open: string, name: string, value: string): string {
  if (new RegExp(`\\b${name}="`).test(open)) return open.replace(new RegExp(`\\b${name}="[^"]*"`), () => `${name}="${value}"`);
  return open.replace("<svg", () => `<svg ${name}="${value}"`);
}

function trimNum(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return String(rounded);
}
