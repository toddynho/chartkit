import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { APIRoute } from "astro";
import { Resvg, initWasm } from "@resvg/resvg-wasm";
import { forRaster } from "../../../../../cloud/src/png";
import { chartByType } from "../../../data/chart-types";
import { chartPage, chartPageTypes } from "../../../data/docs-catalog";
import { heroTypes } from "../../../data/hero-catalog";
import { galleryThumb } from "../../../data/marketing-charts";
import { loadMaps } from "../../../lib/batch3";
import { repoRoot } from "../../../lib/repo-root";

const WIDTH = 1200;
const HEIGHT = 630;
const BG = "#f5f5f7";
const CARD = "#ffffff";
const LINE = "#e6e6e2";
const INK = "#17181a";
const MUTED = "#55575c";
const ACCENT = "#0a63e6";

const GLOBAL_INIT = "__ckResvgInit";
const GLOBAL_FONTS = "__ckResvgFonts";
const GLOBAL_WORDMARK = "__ckResvgWordmark";

function ensureAssets(): Promise<void> {
  const g = globalThis as Record<string, unknown>;
  if (!g[GLOBAL_INIT]) {
    g[GLOBAL_INIT] = (async () => {
      const root = repoRoot();
      const wasm = readFileSync(join(root, "node_modules/@resvg/resvg-wasm/index_bg.wasm"));
      await initWasm(wasm);
    })();
  }
  return g[GLOBAL_INIT] as Promise<void>;
}

function fonts(): Uint8Array[] {
  const g = globalThis as Record<string, unknown>;
  if (!g[GLOBAL_FONTS]) {
    const dir = join(repoRoot(), "apps/cloud/fonts");
    g[GLOBAL_FONTS] = [
      readFileSync(join(dir, "Inter-Regular.ttf")),
      readFileSync(join(dir, "Roboto-Regular.ttf")),
    ];
  }
  return g[GLOBAL_FONTS] as Uint8Array[];
}

function wordmarkHref(): string {
  const g = globalThis as Record<string, unknown>;
  if (!g[GLOBAL_WORDMARK]) {
    const png = readFileSync(join(repoRoot(), "apps/web/public/brand/wordmark-light.png"));
    g[GLOBAL_WORDMARK] = `data:image/png;base64,${png.toString("base64")}`;
  }
  return g[GLOBAL_WORDMARK] as string;
}

function xml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function clip(value: string, max: number): string {
  const clean = value.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const firstSentence = clean.match(/^[^.!?]+[.!?]/)?.[0];
  if (firstSentence && firstSentence.length <= max) return firstSentence;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

function flattenCalc(input: string): string {
  return input.replace(/calc\(\s*([0-9.]+)\s*\*\s*([0-9.]+)\s*\)/g, (_, a, b) => {
    return String(Math.round(Number(a) * Number(b) * 1000) / 1000);
  });
}

function svgDimensions(svg: string): { w: number; h: number } {
  const viewBox = /viewBox="[^"]*?\s+([0-9.]+)\s+([0-9.]+)"/.exec(svg);
  const w = Number(viewBox?.[1] ?? /\bwidth="([0-9.]+)"/.exec(svg)?.[1] ?? 480);
  const h = Number(viewBox?.[2] ?? /\bheight="([0-9.]+)"/.exec(svg)?.[1] ?? 200);
  return { w: Number.isFinite(w) && w > 0 ? w : 480, h: Number.isFinite(h) && h > 0 ? h : 200 };
}

function rasterizeSvg(svg: string, width: number, background?: string): Uint8Array {
  const renderer = new Resvg(svg, {
    fitTo: { mode: "width", value: width },
    ...(background ? { background } : {}),
    font: {
      fontBuffers: fonts(),
      defaultFontFamily: "Inter",
      sansSerifFamily: "Inter",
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

export function getStaticPaths() {
  return chartPageTypes.map((type) => ({ params: { type } }));
}

const heroByType = new Map(heroTypes.map((chart) => [chart.type, chart]));

export const GET: APIRoute = async ({ params }) => {
  const type = params.type ?? "";
  const doc = chartPage(type);
  const summary =
    doc.lede && doc.lede !== "A ChartKit chart type."
      ? doc.lede
      : chartByType(type)?.summary ?? heroByType.get(type)?.subtitle ?? doc.lede;
  await ensureAssets();

  let rawSvg: string;
  if (type === "choropleth" || type === "map-points") {
    const maps = loadMaps();
    rawSvg = type === "choropleth" ? maps.world.svg : maps.cities.svg;
  } else {
    rawSvg = galleryThumb(type);
  }
  const withNs = rawSvg.includes("xmlns=")
    ? rawSvg
    : rawSvg.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ');
  const baked = flattenCalc(forRaster(withNs, false, "Inter"));
  const natural = svgDimensions(baked);
  const panel = { x: 56, y: 196, w: WIDTH - 112, h: 386, r: 18 };
  const inner = { x: panel.x + 28, y: panel.y + 24, w: panel.w - 56, h: panel.h - 48 };
  const chartPng = rasterizeSvg(baked, Math.min(1200, Math.round(natural.w * 2)));
  const chartHref = `data:image/png;base64,${Buffer.from(chartPng).toString("base64")}`;

  const pillLabel = `${doc.family} chart`;
  const pillW = Math.max(120, Math.round(pillLabel.length * 10.5 + 32));
  const pillX = WIDTH - 56 - pillW;

  const cardSvg = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">`,
    `<rect width="${WIDTH}" height="${HEIGHT}" fill="${BG}"/>`,
    `<image x="56" y="34" width="200" height="40" href="${wordmarkHref()}"/>`,
    `<rect x="${pillX}" y="38" width="${pillW}" height="32" rx="16" fill="#eaf1fd"/>`,
    `<text x="${pillX + pillW / 2}" y="59" text-anchor="middle" fill="${ACCENT}" font-family="Inter, sans-serif" font-size="16">${xml(pillLabel)}</text>`,
    `<text x="56" y="130" fill="${INK}" font-family="Inter, sans-serif" font-size="46" letter-spacing="-0.8">${xml(clip(doc.title, 36))}</text>`,
    `<text x="56" y="168" fill="${MUTED}" font-family="Inter, sans-serif" font-size="22">${xml(clip(summary, 92))}</text>`,
    `<rect x="${panel.x}" y="${panel.y}" width="${panel.w}" height="${panel.h}" rx="${panel.r}" fill="${CARD}" stroke="${LINE}" stroke-width="1"/>`,
    `<image x="${inner.x}" y="${inner.y}" width="${inner.w}" height="${inner.h}" preserveAspectRatio="xMidYMid meet" href="${chartHref}"/>`,
    `</svg>`,
  ].join("");

  const png = rasterizeSvg(cardSvg, WIDTH, BG);
  return new Response(Buffer.from(png), {
    headers: {
      "content-type": "image/png",
      "cache-control": "public, max-age=31536000, immutable",
    },
  });
};
