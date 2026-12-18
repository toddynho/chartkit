// Run after `npm run build:web`. Fails if a /features page can be indexed or is listed in the sitemap,
// or if the Markdown twins and features.json lose their X-Robots-Tag header or stop being served.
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

// The Markdown twins and features.json are not HTML, so they are kept out of search with a response
// header. They must still be served: agents fetch them.
const headersFile = join(dist, "_headers");
const rules = new Map();
if (existsSync(headersFile)) {
  let current = null;
  for (const raw of readFileSync(headersFile, "utf8").split("\n")) {
    if (!raw.trim() || raw.trim().startsWith("#")) continue;
    if (!/^\s/.test(raw)) {
      current = raw.trim();
      if (!rules.has(current)) rules.set(current, []);
    } else if (current) rules.get(current).push(raw.trim().toLowerCase());
  }
} else problems.push("dist/_headers is missing");
for (const pattern of ["/features/*.md", "/features.json"]) {
  const lines = rules.get(pattern) ?? [];
  if (!lines.includes("x-robots-tag: noindex")) problems.push(`_headers: ${pattern} has no "X-Robots-Tag: noindex" (found: ${lines.join("; ") || "no rule"})`);
}
const twins = readdirSync(root).filter((name) => name.endsWith(".md"));
if (twins.length < pages.length - 1) problems.push(`expected a Markdown twin per feature page, found ${twins.length} for ${pages.length - 1} pages`);
if (!existsSync(join(dist, "features.json"))) problems.push("dist/features.json is missing; it must still be served");
const redirects = join(dist, "_redirects");
if (existsSync(redirects)) {
  for (const line of readFileSync(redirects, "utf8").split("\n")) {
    const from = line.trim().split(/\s+/)[0] ?? "";
    if (from === "/features.json" || /^\/features\/.*\.md$/.test(from) || from === "/features/*") problems.push(`_redirects must not redirect ${from}`);
  }
}

if (pages.length < 2) problems.push("found no feature pages under dist/features");
if (problems.length) {
  console.error(`features noindex check failed (${problems.length}):\n  ${problems.slice(0, 20).join("\n  ")}`);
  process.exit(1);
}
console.log(`features noindex check ok: ${pages.length} pages carry noindex, follow; none are in the sitemap; ${twins.length} Markdown twins and features.json are served with X-Robots-Tag: noindex.`);
