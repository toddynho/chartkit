import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { APIRoute } from "astro";
import { Resvg, initWasm } from "@resvg/resvg-wasm";
import { loadCompare, loadCompareIndex } from "../../../lib/batch3";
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
  return `${clean.slice(0, max - 1).trimEnd()}…`;
}

export function getStaticPaths() {
  return loadCompareIndex().rivals.map(({ library }) => ({ params: { slug: library.id } }));
}

export const GET: APIRoute = async ({ params }) => {
  const page = loadCompare(params.slug ?? "");
  const { library, counts } = page;
  await ensureAssets();

  const total = Math.max(1, counts.win + counts.tie + counts.loss + counts.unknown);
  const barX = 104;
  const barY = 266;
  const barW = WIDTH - 208;
  const barH = 36;
  const gap = 3;
  const segments = [
    { key: "win", label: "ChartKit ahead", count: counts.win, color: "#0a63e6" },
    { key: "tie", label: "Same", count: counts.tie, color: "#c9d9f2" },
    { key: "loss", label: `${clip(library.name, 16)} ahead`, count: counts.loss, color: "#8b8d93" },
    { key: "unknown", label: "Unknown", count: counts.unknown, color: "#e2e2de" },
  ];
  const nonZero = segments.filter((seg) => seg.count > 0);
  const usableW = barW - Math.max(0, nonZero.length - 1) * gap;
  let cursor = barX;
  const barRects = nonZero.map((seg) => {
    const w = Math.max(4, Math.round((seg.count / total) * usableW));
    const rect = `<rect x="${cursor}" y="${barY}" width="${w}" height="${barH}" fill="${seg.color}"/>`;
    cursor += w + gap;
    return rect;
  });

  const colW = barW / 4;
  const stats = segments.map((seg, i) => {
    const cx = barX + i * colW;
    const pct = Math.round((seg.count / total) * 100);
    return [
      `<circle cx="${cx + 8}" cy="356" r="7" fill="${seg.color}"/>`,
      `<text x="${cx + 24}" y="362" fill="${MUTED}" font-family="Inter, sans-serif" font-size="18">${xml(seg.label)}</text>`,
      `<text x="${cx}" y="446" fill="${INK}" font-family="Inter, sans-serif" font-size="72" letter-spacing="-1.6">${seg.count}</text>`,
      `<text x="${cx}" y="482" fill="${MUTED}" font-family="Inter, sans-serif" font-size="18">${pct}% of ${total} features</text>`,
    ].join("");
  });

  const subtitle = `${library.package} ${library.version} · checked ${library.dateChecked}`;
  const cardSvg = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">`,
    `<defs><clipPath id="bar-clip"><rect x="${barX}" y="${barY}" width="${barW}" height="${barH}" rx="18"/></clipPath></defs>`,
    `<rect width="${WIDTH}" height="${HEIGHT}" fill="${BG}"/>`,
    `<image x="56" y="34" width="200" height="40" href="${wordmarkHref()}"/>`,
    `<rect x="944" y="38" width="200" height="32" rx="16" fill="#eaf1fd"/>`,
    `<text x="1044" y="59" text-anchor="middle" fill="${ACCENT}" font-family="Inter, sans-serif" font-size="16">Feature comparison</text>`,
    `<text x="56" y="132" fill="${INK}" font-family="Inter, sans-serif" font-size="50" letter-spacing="-1">ChartKit vs ${xml(clip(library.name, 26))}</text>`,
    `<text x="56" y="170" fill="${MUTED}" font-family="Inter, sans-serif" font-size="22">${xml(clip(subtitle, 84))}</text>`,
    `<rect x="56" y="204" width="${WIDTH - 112}" height="374" rx="18" fill="${CARD}" stroke="${LINE}" stroke-width="1"/>`,
    `<g clip-path="url(#bar-clip)">${barRects.join("")}</g>`,
    stats.join(""),
    `<text x="${barX}" y="538" fill="${MUTED}" font-family="Inter, sans-serif" font-size="16">Rank order: native › partial › plugin › manual › none. Unknown is not a win.</text>`,
    `</svg>`,
  ].join("");

  const renderer = new Resvg(cardSvg, {
    fitTo: { mode: "width", value: WIDTH },
    background: BG,
    font: {
      fontBuffers: fonts(),
      defaultFontFamily: "Inter",
      sansSerifFamily: "Inter",
    },
  });
  let png: Uint8Array;
  try {
    const img = renderer.render();
    try {
      png = img.asPng();
    } finally {
      img.free();
    }
  } finally {
    renderer.free();
  }

  return new Response(Buffer.from(png), {
    headers: {
      "content-type": "image/png",
      "cache-control": "public, max-age=31536000, immutable",
    },
  });
};
