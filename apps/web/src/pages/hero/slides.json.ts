import type { APIRoute } from "astro";
import { heroCharts } from "../../data/home-hero";

export const GET: APIRoute = () => {
  const slides = heroCharts.map((chart) => ({
    id: chart.id,
    title: chart.title,
    subtitle: chart.subtitle,
    motion: chart.motion,
    extra: chart.extra,
    preview: chart.preview,
    svg: chart.svg,
    drawn: chart.drawn,
  }));
  return new Response(JSON.stringify(slides), {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
};
