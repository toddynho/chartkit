// Run after `npm run build:web`. Fails if a /features page can be indexed or is listed in the sitemap.
// These pages stay out of search until they are redesigned and promoted on purpose.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dist = join(dirname(fileURLToPath(import.meta.url)), "../dist");
const root = join(dist, "features");
if (!existsSync(root)) {
  console.error("apps/web/dist/features is missing. Run npm run build:web first.");
  process.exit(1);
}

const WANT = /<meta\s+name="robots"\s+content="noindex, follow"\s*\/?>/;
const pages = [join(root, "index.html")];
for (const entry of readdirSync(root, { withFileTypes: true })) {
  if (entry.isDirectory()) pages.push(join(root, entry.name, "index.html"));
}

const problems = [];
for (const page of pages) {
  if (!existsSync(page)) continue;
  const html = readFileSync(page, "utf8");
  const tags = html.match(/<meta\s+name="robots"[^>]*>/g) ?? [];
  if (tags.length !== 1 || !WANT.test(tags[0])) problems.push(`${page.slice(dist.length)}: robots tag is ${tags.join(" ") || "missing"}`);
}

const sitemap = readFileSync(join(dist, "sitemap.xml"), "utf8");
const listed = sitemap.match(/<loc>[^<]*\/features(?:\/[^<]*)?<\/loc>/g) ?? [];
for (const loc of listed) problems.push(`sitemap.xml lists ${loc}`);

if (pages.length < 2) problems.push("found no feature pages under dist/features");
if (problems.length) {
  console.error(`features noindex check failed (${problems.length}):\n  ${problems.slice(0, 20).join("\n  ")}`);
  process.exit(1);
}
console.log(`features noindex check ok: ${pages.length} pages carry noindex, follow; none are in the sitemap.`);
