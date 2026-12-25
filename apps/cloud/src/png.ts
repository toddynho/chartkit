import type { InitInput } from "@resvg/resvg-wasm";

let ready: Promise<void> | undefined;
let wasmSource: InitInput | undefined;
let fontBytes: Uint8Array[] | undefined;

/**
 * Family when the SVG is not in a document.
 * The first name is the face in fonts/Inter-Regular.ttf.
 * A later font set changes this list and fontBuffers together.
 * Keep it aligned with FONT_FALLBACK in packages/core/src/font.ts.
 */
export const FONT_FALLBACK = "Inter, ui-sans-serif, system-ui, sans-serif";

/**
 * Worker entry calls this with the wasm module and the bundled faces.
 * Node tests leave it unset and read the same files from disk.
 */
export function installRasterAssets(assets: { wasm: InitInput; fonts: ArrayBuffer[] }): void {
  if (ready) return;
  wasmSource = assets.wasm;
  fontBytes = assets.fonts.map((font) => (font instanceof Uint8Array ? font : new Uint8Array(font)));
}

export async function rasterize(svg: string, scale: number, requested = ""): Promise<Uint8Array> {
  await loadWasm();
  const { Resvg } = await import("@resvg/resvg-wasm");
  const prepared = forRaster(svg, darkSvg(svg), requested);
  const face = rasterFace(explicitFamily(svg) || requested || FONT_FALLBACK);
  const renderer = new Resvg(prepared, {
    fitTo: scale === 1 ? { mode: "original" } : { mode: "zoom", value: scale },
    font: {
      fontBuffers: fontBuffers(),
      defaultFontFamily: face,
      sansSerifFamily: face,
    },
  });
  try {
    const img = renderer.render();
    try {
      return img.asPng();
    } finally {
      img.free();
    }
  } finally {
    renderer.free();
  }
}

/**
 * The box of everything an SVG paints, from resvg's own layout with the bundled faces. No pixels are drawn.
 * For an SVG that holds only text, this is where that text will land in the PNG.
 */
export async function inkBox(svg: string, requested = ""): Promise<{ x: number; y: number; width: number; height: number } | undefined> {
  await loadWasm();
  const { Resvg } = await import("@resvg/resvg-wasm");
  const face = rasterFace(explicitFamily(svg) || requested || FONT_FALLBACK);
  const renderer = new Resvg(forRaster(svg, darkSvg(svg), requested), {
    font: { fontBuffers: fontBuffers(), defaultFontFamily: face, sansSerifFamily: face },
  });
  try {
    const box = renderer.getBBox();
    return box ? { x: box.x, y: box.y, width: box.width, height: box.height } : undefined;
  } finally {
    renderer.free();
  }
}

export function forRaster(svg: string, dark: boolean, requested = ""): string {
  const named = explicitFamily(svg);
  const ask = requested.trim();
  let text = resolveVars(svg);
  text = resolveLightDark(text, dark);
  // resvg treats a CSS calc() stop as opaque. Resolve the renderer’s
  // midpoint after substituting the host-independent opacity fallback.
  text = text.replace(/stop-opacity="calc\(([0-9.]+) \* ([0-9.]+)\)"/g,
    (_, alpha, fraction) => `stop-opacity="${Number(alpha) * Number(fraction)}"`);
  if (text.includes("clip-path:inset(0 round ")) text = roundBars(text);
  const family = named || (ask && ask !== "inherit" ? ask : "") || FONT_FALLBACK;
  text = text.replace(/font-family:\s*inherit\b/g, () => `font-family:${family}`);
  text = text.replace(/font-family="inherit"/g, () => `font-family="${family}"`);
  return text;
}

/**
 * A face resvg can draw. Inter and Roboto are the bundled files.
 * Anything else, including Geist and Nunito, falls back to Inter.
 */
export function rasterFace(family: string): string {
  for (const part of family.split(",")) {
    const name = part.trim().replace(/^['"]|['"]$/g, "");
    if (name === "Inter" || name === "Roboto") return name;
  }
  return "Inter";
}

/** theme.tokens.fontFamily is written as --ck-font-family. inherit is not a face. */
function explicitFamily(svg: string): string {
  const match = /--ck-font-family:\s*([^;}"]+)/.exec(svg);
  const value = match?.[1]?.trim() ?? "";
  return value && value !== "inherit" ? value : "";
}

/** Pick one side of light-dark(). The comma split ignores commas inside rgba(). */
function resolveLightDark(input: string, dark: boolean): string {
  const token = "light-dark(";
  let out = "";
  for (let i = 0; i < input.length; i++) {
    if (input.startsWith(token, i)) {
      const open = i + token.length - 1;
      const end = matchingParen(input, open);
      if (end < 0) {
        out += input[i];
        continue;
      }
      const inside = input.slice(open + 1, end);
      const comma = splitTop(inside);
      const light = comma < 0 ? inside : inside.slice(0, comma);
      const night = comma < 0 ? inside : inside.slice(comma + 1);
      out += resolveLightDark((dark ? night : light).trim(), dark);
      i = end;
      continue;
    }
    out += input[i];
  }
  return out;
}

/** CSS inset clips on bar tips are browser-only. Convert the renderer’s
 * numeric caps to arcs after resolving CSS variables for resvg. */
function roundBars(svg: string): string {
  return svg.replace(/<rect x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)" ([^>]*?) style="clip-path:inset\(0 round ([^"]+)\)"\s*\/>/g,
    (rect, x, y, w, h, attrs, round: string) => {
      const l = Number(x), t = Number(y), r = l + Number(w), b = t + Number(h);
      // Each cap is min(radius, half the width, half the height). The base
      // has radius zero. Negative and horizontal bars use the other edges.
      const corners = round.replace(/min\(([\d.]+)(?: \* 1)?px, [\d.]+px, [\d.]+px\)/g,
        (_, radius) => String(Math.min(Number(radius), w / 2, h / 2))).split(" ").map(Number);
      if (corners.length === 1) corners.push(corners[0], corners[0], corners[0]);
      if (corners.length !== 4 || !corners.every(Number.isFinite)) return rect;
      const [tl, tr, br, bl] = corners;
      const arc = (n: number, x: number, y: number) => n ? `A${n} ${n} 0 0 1 ${x} ${y}` : "";
      const path = `M${l + tl} ${t}H${r - tr}${arc(tr, r, t + tr)}V${b - br}${arc(br, r - br, b)}H${l + bl}${arc(bl, l, b - bl)}V${t + tl}${arc(tl, l + tl, t)}Z`;
      return `<path ${attrs} d="${path}" />`;
    });
}

/** Only the SVG root can force the chart's light-dark() fallback. */
export function svgScheme(svg: string): string | undefined {
  return /^<svg\b[^>]*\bstyle="[^"]*?color-scheme:\s*(dark|light)(?=;|")/.exec(svg)?.[1];
}

function darkSvg(svg: string): boolean {
  const scheme = svgScheme(svg);
  if (scheme) return scheme === "dark";
  return svg.includes("#0c0c0c") || svg.includes('fill="#9a9a9a"');
}

function fontBuffers(): Uint8Array[] {
  if (!fontBytes) throw new Error("ChartKit fonts are not loaded.");
  return fontBytes;
}

function loadWasm(): Promise<void> {
  if (!ready) {
    ready = (async () => {
      const { initWasm } = await import("@resvg/resvg-wasm");
      if (!wasmSource) wasmSource = await nodeWasmBytes();
      if (!fontBytes) fontBytes = await nodeFontBytes();
      await initWasm(wasmSource);
    })();
  }
  return ready;
}

async function nodeWasmBytes(): Promise<Uint8Array> {
  const { readFileSync } = await import("node:fs");
  const { createRequire } = await import("node:module");
  const require = createRequire(import.meta.url);
  return readFileSync(require.resolve("@resvg/resvg-wasm/index_bg.wasm"));
}

async function nodeFontBytes(): Promise<Uint8Array[]> {
  const { readFileSync } = await import("node:fs");
  const { dirname, join } = await import("node:path");
  const { fileURLToPath } = await import("node:url");
  const dir = join(dirname(fileURLToPath(import.meta.url)), "../fonts");
  return [readFileSync(join(dir, "Inter-Regular.ttf")), readFileSync(join(dir, "Roboto-Regular.ttf"))];
}

function resolveVars(input: string): string {
  let out = "";
  for (let i = 0; i < input.length; i++) {
    if (input.startsWith("var(", i)) {
      const open = i + 3;
      const end = matchingParen(input, open);
      if (end < 0) {
        out += input[i];
        continue;
      }
      const inside = input.slice(open + 1, end);
      const comma = splitTop(inside);
      const fallback = comma < 0 ? inside : inside.slice(comma + 1);
      out += resolveVars(fallback.trim());
      i = end;
      continue;
    }
    out += input[i];
  }
  return out;
}

function matchingParen(value: string, open: number): number {
  let depth = 0;
  for (let i = open; i < value.length; i++) {
    if (value[i] === "(") depth += 1;
    else if (value[i] === ")") {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function splitTop(inside: string): number {
  let depth = 0;
  for (let i = 0; i < inside.length; i++) {
    const ch = inside[i];
    if (ch === "(") depth += 1;
    else if (ch === ")") depth -= 1;
    else if (ch === "," && depth === 0) return i;
  }
  return -1;
}
