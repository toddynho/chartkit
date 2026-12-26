import type { APIRoute } from "astro";
import { loadExample, loadExamplesIndex } from "../lib/surfaces";

export const GET: APIRoute = () => {
  const data = loadExamplesIndex();
  const examples = data.examples.map((card) => {
    const file = loadExample(card.slug);
    return { slug: file.slug, title: file.title, type: file.type, svg: file.svg, spec: file.spec };
  });
  return new Response(JSON.stringify({ examples }), {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
};
