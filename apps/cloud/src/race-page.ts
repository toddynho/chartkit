/**
 * HTML and Markdown for a saved race, /r/<id> and /r/<id>.md.
 * The HTML poster is frame(1) drawn on the server, so the page reads without script.
 * /assets/race-player.js replaces it with the live race and wires the controls.
 */
import { createLineRace } from "../../../packages/core/src/race.ts";
import { cellText, raceColumns, type SavedRace } from "./races.ts";
import { escapeHtml } from "./share.ts";

export const RACE_WEB = "https://chartkit.dev";

export interface RaceLinks {
  origin: string;
  /** chartkit.dev, or a local web dev server. Remix opens <web>/race?remix=<id>. */
  web: string;
}

export function raceUrls(id: string, links: RaceLinks) {
  const page = `${links.origin}/r/${id}`;
  return {
    page,
    markdown: `${page}.md`,
    csv: `${page}.csv`,
    json: `${page}.json`,
    og: `${page}/og.png`,
    remix: `${links.web}/race?remix=${encodeURIComponent(id)}&cloud=${encodeURIComponent(links.origin)}`,
  };
}

export function raceDescription(race: SavedRace): string {
  const sentence = (text: string) => (/[.!?…]["')\]]?$/.test(text) ? text : `${text}.`);
  const subtitle = race.options.subtitle?.trim();
  // Source names often contain commas ("Ember, Yearly electricity data"), so sources are split by semicolons.
  const names = race.sources.map((source) => source.name.trim()).filter(Boolean);
  const credit = names.length ? sentence(`${names.length === 1 ? "Source" : "Sources"}: ${names.join("; ")}`) : "";
  return [subtitle ? sentence(subtitle) : "", credit].filter(Boolean).join(" ");
}

export function raceDocument(race: SavedRace, links: RaceLinks, playerSrc: string): string {
  const urls = raceUrls(race.id, links);
  const options = race.options;
  const title = escapeHtml(options.title);
  const rawDescription = raceDescription(race);
  const description = escapeHtml(rawDescription);
  const jsonLd = safeJsonForScript({
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: options.title,
    description: rawDescription || options.title,
    url: urls.page,
    datePublished: race.createdAt,
    creator: { "@type": "Organization", name: "ChartKit", url: "https://chartkit.dev" },
    distribution: [
      { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: urls.csv },
      { "@type": "DataDownload", encodingFormat: "application/json", contentUrl: urls.json },
    ],
    isBasedOn: race.sources.map((s) => ({ "@type": "CreativeWork", name: s.name, url: s.url, dateModified: s.asOf })),
  });
  const poster = createLineRace(options);
  const svg = poster.frame(1);
  const seconds = Math.round(poster.duration / 1000);
  const columns = raceColumns(options);
  const head = columns.map((column) => `<th scope="col">${escapeHtml(column)}</th>`).join("");
  const body = options.data
    .map((row) => `<tr>${columns.map((column, index) => (index === 0 ? `<th scope="row">${escapeHtml(cellText(row[column]))}</th>` : `<td>${escapeHtml(cellText(row[column]))}</td>`)).join("")}</tr>`)
    .join("\n");
  const sources = race.sources
    .map(
      (source) => `<li>
      <a href="${escapeHtml(source.url)}" rel="nofollow noopener" target="_blank">${escapeHtml(source.name)}</a>
      <span class="asof">Data as of <time datetime="${escapeHtml(source.asOf)}">${escapeHtml(source.asOf)}</time></span>
      <span class="url">${escapeHtml(source.url)}</span>
      ${source.notes ? `<p class="note">${escapeHtml(source.notes)}</p>` : ""}
    </li>`,
    )
    .join("\n");
  const notes = race.notes ? `<div class="notes"><h3>Notes</h3><p>${escapeHtml(race.notes)}</p></div>` : "";
  const lineage = race.remixedFrom
    ? `<p class="lineage">Remixed from <a href="${escapeHtml(`${links.origin}/r/${race.remixedFrom}`)}">/r/${escapeHtml(race.remixedFrom)}</a></p>`
    : "";
  const payload = safeJsonForScript({ id: race.id, options });

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${escapeHtml(urls.page)}">
<link rel="alternate" type="text/markdown" href="${escapeHtml(urls.markdown)}">
<link rel="alternate" type="text/csv" href="${escapeHtml(urls.csv)}">
<link rel="alternate" type="application/json" href="${escapeHtml(urls.json)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@toddo">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${escapeHtml(urls.og)}">
<meta name="twitter:image:alt" content="${title}, final frame">
<meta property="og:type" content="website">
<meta property="og:site_name" content="ChartKit">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${escapeHtml(urls.page)}">
<meta property="og:image" content="${escapeHtml(urls.og)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="628">
<meta property="og:image:alt" content="${title}, final frame">
<script type="application/ld+json">${jsonLd}</script>
<style>
  :root { color-scheme: light; }
  body { margin: 0; background: #f4f4f5; color: #1d1d1f; font-family: Inter, ui-sans-serif, system-ui, sans-serif; }
  main { max-width: 1040px; margin: 0 auto; padding: 28px 16px 56px; }
  h1 { font-size: 26px; line-height: 1.25; font-weight: 650; letter-spacing: -0.02em; margin: 0 0 6px; }
  .sub { margin: 0 0 18px; color: #5e6168; font-size: 16px; line-height: 1.45; }
  .card { background: #fff; border-radius: 16px; border: 1px solid #e4e4e7; padding: 10px 10px 8px; }
  .stage svg { display: block; width: 100%; height: auto; }
  .transport { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; padding: 10px 6px 4px; }
  .transport input[type=range] { flex: 1 1 160px; accent-color: #1d1d1f; }
  .time { font-variant-numeric: tabular-nums; color: #5e6168; font-size: 13px; min-width: 84px; }
  button, .btn { font: inherit; font-size: 14px; border-radius: 999px; padding: 7px 14px; border: 1px solid #d4d4d8; background: #fff; color: #1d1d1f; cursor: pointer; text-decoration: none; display: inline-block; }
  .primary { background: #1d1d1f; color: #fff; border-color: #1d1d1f; }
  .actions { display: flex; flex-wrap: wrap; gap: 8px; margin: 16px 0 0; }
  section { margin-top: 28px; }
  h2 { font-size: 17px; margin: 0 0 10px; letter-spacing: -0.01em; }
  h3 { font-size: 14px; margin: 14px 0 6px; }
  .sources ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
  .sources li { background: #fff; border: 1px solid #e4e4e7; border-radius: 12px; padding: 12px 14px; display: grid; gap: 3px; }
  .sources a { color: #0a63e6; font-weight: 600; text-decoration: none; }
  .sources .asof { font-size: 13px; color: #3f3f46; }
  .sources .url { font-size: 12px; color: #71717a; overflow-wrap: anywhere; }
  .note, .notes p { font-size: 13px; color: #3f3f46; margin: 4px 0 0; white-space: pre-line; }
  .lineage { font-size: 13px; color: #52525b; margin: 12px 0 0; }
  .lineage a { color: #0a63e6; }
  .table { max-height: 520px; overflow: auto; background: #fff; border: 1px solid #e4e4e7; border-radius: 12px; }
  table { border-collapse: collapse; width: 100%; font-size: 13px; font-variant-numeric: tabular-nums; }
  th, td { padding: 6px 12px; text-align: right; border-bottom: 1px solid #f0f0f2; white-space: nowrap; }
  thead th { position: sticky; top: 0; background: #fafafa; font-weight: 600; }
  tbody th, thead th:first-child { text-align: left; }
  tbody th { font-weight: 500; }
  .downloads { display: flex; flex-wrap: wrap; gap: 14px; margin: 0 0 10px; font-size: 13px; }
  .downloads a, footer a { color: #0a63e6; text-decoration: none; }
  footer { margin-top: 28px; font-size: 13px; color: #71717a; display: flex; flex-wrap: wrap; gap: 6px 16px; }
</style>
</head>
<body>
<main data-race-page>
  <h1>${title}</h1>
  ${options.subtitle ? `<p class="sub">${escapeHtml(options.subtitle)}</p>` : ""}
  <div class="card">
    <div class="stage" data-race-stage role="img" aria-label="${title}">${svg}</div>
    <div class="transport">
      <button type="button" class="primary" data-race-play disabled>Play</button>
      <input type="range" min="0" max="1000" value="1000" step="1" data-race-scrub aria-label="Scrub the race" disabled>
      <span class="time" data-race-time>0:${String(seconds).padStart(2, "0")} / 0:${String(seconds).padStart(2, "0")}</span>
      <button type="button" data-race-replay disabled>Replay</button>
    </div>
  </div>
  <div class="actions">
    <a class="btn primary" href="${escapeHtml(urls.remix)}" data-race-remix>Remix</a>
    <a class="btn" href="${escapeHtml(urls.csv)}" download="${escapeHtml(race.id)}.csv">Download CSV</a>
    <a class="btn" href="${escapeHtml(urls.json)}" download="${escapeHtml(race.id)}.json">Download JSON</a>
  </div>
  ${lineage}

  <section class="sources" aria-labelledby="sources-h">
    <h2 id="sources-h">Data source</h2>
    <ul>
${sources}
    </ul>
    ${notes}
  </section>

  <section aria-labelledby="data-h">
    <h2 id="data-h">Data</h2>
    <div class="downloads">
      <a href="${escapeHtml(urls.csv)}">CSV</a>
      <a href="${escapeHtml(urls.json)}">JSON</a>
      <a href="${escapeHtml(urls.markdown)}">Markdown</a>
      <span>${options.data.length} rows, ${columns.length - 1} series</span>
    </div>
    <div class="table">
      <table>
        <thead><tr>${head}</tr></thead>
        <tbody>
${body}
        </tbody>
      </table>
    </div>
  </section>

  <footer>
    <a href="https://chartkit.dev">Made with ChartKit</a>
    <span>Saved ${escapeHtml(race.createdAt.slice(0, 10))}. This page does not change. A remix gets a new link.</span>
  </footer>
</main>
<script type="application/json" id="race-data">${payload}</script>
<script src="${escapeHtml(playerSrc)}" defer></script>
</body>
</html>
`;
}

export function raceMarkdown(race: SavedRace, links: RaceLinks): string {
  const urls = raceUrls(race.id, links);
  const options = race.options;
  const columns = raceColumns(options);
  const lines: string[] = [`# ${mdText(options.title)}`, ""];
  if (options.subtitle) lines.push(mdText(options.subtitle), "");
  lines.push(`![${mdText(options.title)}, final frame](${urls.og})`, "");
  lines.push(`Live race: ${urls.page}`, "");
  if (race.remixedFrom) lines.push(`Remixed from [/r/${race.remixedFrom}](${links.origin}/r/${race.remixedFrom})`, "");
  lines.push("## Data source", "");
  for (const source of race.sources) {
    lines.push(`- [${mdText(source.name)}](${mdUrl(source.url)}). Data as of ${source.asOf}.`);
    if (source.notes) lines.push(`  ${mdText(source.notes).replace(/\n/g, "\n  ")}`);
  }
  lines.push("");
  if (race.notes) lines.push("## Notes", "", mdText(race.notes), "");
  lines.push("## Data", "", `CSV: ${urls.csv}`, `JSON: ${urls.json}`, "");
  lines.push(`| ${columns.map(mdCell).join(" | ")} |`);
  lines.push(`| ${columns.map((_, index) => (index === 0 ? "---" : "---:")).join(" | ")} |`);
  for (const row of options.data) lines.push(`| ${columns.map((column) => mdCell(cellText(row[column]))).join(" | ")} |`);
  lines.push("", `Remix: ${urls.remix}`, `Saved ${race.createdAt.slice(0, 10)}. Made with ChartKit, https://chartkit.dev`, "");
  return lines.join("\n");
}

/** Plain text in Markdown: no HTML, no link-bracket breakout, and a leading #, >, -, +, *, or "1." stays text. */
function mdText(value: string): string {
  return value
    .replace(/[<>]/g, (ch) => (ch === "<" ? "&lt;" : "&gt;"))
    .replace(/[[\]]/g, (ch) => `\\${ch}`)
    .replace(/^(\s*)([#>+*-]|\d+\.)/gm, (_, space: string, mark: string) => `${space}\\${mark}`);
}

function mdUrl(value: string): string {
  return value.replace(/[()<> ]/g, (ch) => `%${ch.charCodeAt(0).toString(16).toUpperCase()}`);
}

/** Table cells are inline, so "-5" stays "-5". */
function mdCell(value: string): string {
  return value.replace(/[<>]/g, (ch) => (ch === "<" ? "&lt;" : "&gt;")).replace(/\|/g, "\\|").replace(/\n/g, " ");
}

function safeJsonForScript(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}
