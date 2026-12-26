import type { APIRoute } from "astro";
import { forRaster } from "../../../../../cloud/src/png";
import { sidebarChartGroups } from "../../../data/docs-catalog";
import { galleryThumb } from "../../../data/marketing-charts";
import { loadMaps } from "../../../lib/batch3";

export function getStaticPaths() {
  return sidebarChartGroups.flatMap((group) =>
    group.items.map((item) => ({ params: { type: item.type } })),
  );
}

export const GET: APIRoute = ({ params }) => {
  const type = params.type ?? "";
  let raw: string;
  if (type === "choropleth" || type === "map-points") {
    const maps = loadMaps();
    raw = type === "choropleth" ? maps.world.svg : maps.cities.svg;
  } else {
    raw = galleryThumb(type);
  }
  const withNs = raw.includes("xmlns=")
    ? raw
    : raw.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ');
  // Resolve CSS vars, light-dark(), and calc() stops so standalone <img> SVGs render consistently on light cards.
  const svg = forRaster(withNs, false, "Inter").replace(/currentColor/g, "#1d1d1f");
  return new Response(svg, {
    headers: {
      "content-type": "image/svg+xml; charset=utf-8",
      "cache-control": "public, max-age=31536000, immutable",
    },
  });
};
