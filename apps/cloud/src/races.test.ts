import { describe, expect, it } from "vitest";
import { createApp } from "./app.ts";
import { memoryCharts } from "./charts.ts";
import { memoryKeys } from "./keys.ts";
import { memoryLimiter } from "./limit.ts";
import { installRacePlayer } from "./race-assets.ts";
import { raceDescription } from "./race-page.ts";
import { checkRaceBody, memoryRaces, raceCsv, raceId, type SavedRace } from "./races.ts";
import { lineRaceFromCsv } from "../../../packages/core/src/race-data.ts";
import { podcastMentionsCsv, podcastMentionsRace } from "../../../packages/core/src/race-sample.ts";

const SOURCE = { name: "Illustrative sample", url: "https://chartkit.dev/race", asOf: "2026-11-30" };

function appFor() {
  const races = memoryRaces();
  const app = createApp({
    keys: memoryKeys(),
    charts: memoryCharts(),
    races,
    web: "https://chartkit.dev",
    limiter: memoryLimiter(1000, 60_000, () => 1_000),
    stripe: { secretKey: "", priceId: "", webhookSecret: "", mode: "payment" },
  });
  return { app, races };
}

function post(body: unknown) {
  return new Request("http://cloud.local/api/races", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
}

function sampleBody(extra: Record<string, unknown> = {}) {
  const { data, ...spec } = podcastMentionsRace();
  return { spec, data, sources: [SOURCE], ...extra };
}

async function save(app: ReturnType<typeof appFor>["app"], body: unknown) {
  const response = await app.handle(post(body));
  return { response, json: (await response.json()) as Record<string, unknown> };
}

function pngSize(bytes: Uint8Array): { width: number; height: number } {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  return { width: view.getUint32(16), height: view.getUint32(20) };
}

describe("POST /api/races", () => {
  it("saves a race and returns its permanent URL", async () => {
    const { app, races } = appFor();
    const { response, json } = await save(app, sampleBody());
    expect(response.status).toBe(201);
    expect(json.ok).toBe(true);
    expect(json.id).toMatch(/^[A-Za-z0-9_-]{12}$/);
    expect(json.url).toBe(`http://cloud.local/r/${json.id}`);
    expect(json.imageUrl).toBe(`http://cloud.local/r/${json.id}/og.png`);
    expect(json.csvUrl).toBe(`http://cloud.local/r/${json.id}.csv`);
    const stored = await races.get(String(json.id));
    expect(stored?.sources).toEqual([SOURCE]);
    expect(stored?.options.data).toEqual(podcastMentionsRace().data);
  });

  it("is idempotent and immutable: the same body returns the same id, an edit gets a new one", async () => {
    const { app, races } = appFor();
    const first = await save(app, sampleBody());
    const again = await save(app, sampleBody());
    expect(again.response.status).toBe(200);
    expect(again.json.id).toBe(first.json.id);
    expect(again.json.created).toBe(false);
    const edited = await save(app, sampleBody({ notes: "Rounded to whole episodes." }));
    expect(edited.json.id).not.toBe(first.json.id);
    expect((await races.get(String(first.json.id)))?.notes).toBeUndefined();
  });

  it("accepts the data as CSV", async () => {
    const { app } = appFor();
    const { data: _data, ...spec } = podcastMentionsRace();
    const { response, json } = await save(app, { spec, data: podcastMentionsCsv(), sources: [SOURCE] });
    expect(response.status).toBe(201);
    expect(json.ok).toBe(true);
  });

  it("requires at least one source with name, url, and asOf", async () => {
    const { app } = appFor();
    const none = await save(app, sampleBody({ sources: [] }));
    expect(none.response.status).toBe(422);
    expect(String(none.json.error)).toMatch(/at least one source/);
    const missing = await save(app, sampleBody({ sources: undefined }));
    expect(missing.response.status).toBe(422);

    const bad = await save(app, sampleBody({ sources: [{ name: "", url: "javascript:alert(1)", asOf: "2026-13-01" }] }));
    expect(bad.response.status).toBe(422);
    const errors = bad.json.errors as string[];
    expect(errors).toContain("sources[0].name is required.");
    expect(errors).toContain("sources[0].url must be an http or https URL.");
    expect(errors).toContain("sources[0].asOf must be a date, YYYY-MM-DD.");
  });

  it("validates the spec", async () => {
    const { app } = appFor();
    const noTitle = await save(app, sampleBody({ spec: { subtitle: "x" } }));
    expect(noTitle.response.status).toBe(422);
    expect(String(noTitle.json.error)).toMatch(/title is required/);
    const oneRow = await save(app, sampleBody({ data: [{ month: "2024-01", A: 1 }] }));
    expect(oneRow.response.status).toBe(422);
    const textValue = await save(app, sampleBody({ data: "month,A\n2024-01,1\n2024-02,lots\n" }));
    expect(textValue.response.status).toBe(422);
    expect(String(textValue.json.error)).toMatch(/not a number/);
    const badScale = await save(app, sampleBody({ spec: { title: "T", scale: "log" } }));
    expect(badScale.response.status).toBe(422);
    const notObject = await save(app, { spec: 3, data: [], sources: [SOURCE] });
    expect(notObject.response.status).toBe(400);
  });

  it("drops option keys that are not line race options", () => {
    const checked = checkRaceBody(sampleBody({ spec: { title: "T", onload: "x", __proto__x: 1 } }));
    expect(checked.ok).toBe(true);
    if (checked.ok) {
      expect(checked.input.options).not.toHaveProperty("onload");
      expect(checked.input.options).not.toHaveProperty("__proto__x");
      expect(checked.input.options.title).toBe("T");
    }
  });
});

describe("GET /r/<id>", () => {
  it("renders the race page with player controls, sources, notes, the table, and downloads", async () => {
    installRacePlayer("/* player */");
    const { app } = appFor();
    const body = sampleBody({ notes: "Illustrative <b>numbers</b>.", sources: [{ ...SOURCE, notes: "Smoothed between stops." }] });
    const { json } = await save(app, body);
    const page = await app.handle(new Request(String(json.url)));
    expect(page.status).toBe(200);
    expect(page.headers.get("content-type")).toContain("text/html");
    expect(page.headers.get("cache-control")).toContain("immutable");
    const html = await page.text();
    const race = podcastMentionsRace();
    expect(html).toContain(`<h1>${race.title}</h1>`);
    expect(html).toContain("<svg");
    for (const hook of ["data-race-play", "data-race-scrub", "data-race-replay", "data-race-remix"]) expect(html).toContain(hook);
    expect(html).toContain("<h2 id=\"sources-h\">Data source</h2>");
    expect(html).toContain('href="https://chartkit.dev/race"');
    expect(html).toContain("Data as of <time datetime=\"2026-11-30\">2026-11-30</time>");
    expect(html).toContain("Smoothed between stops.");
    expect(html).toContain("Illustrative &lt;b&gt;numbers&lt;/b&gt;.");
    expect(html).not.toContain("<b>numbers</b>");
    expect(html).toContain(`href="http://cloud.local/r/${json.id}.csv"`);
    expect(html).toContain(`http://cloud.local/r/${json.id}.json`);
    expect(html).toContain(`https://chartkit.dev/race?remix=${json.id}&amp;cloud=http%3A%2F%2Fcloud.local`);
    expect(html).toContain('<meta property="og:site_name" content="ChartKit">');
    expect(html).toContain(`<meta property="og:image" content="http://cloud.local/r/${json.id}/og.png">`);
    expect(html).toContain('<meta name="twitter:card" content="summary_large_image">');
    const jsonLdRaw = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)?.[1] ?? "";
    expect(jsonLdRaw).toBeTruthy();
    const jsonLd = JSON.parse(jsonLdRaw) as Record<string, unknown>;
    expect(jsonLd["@context"]).toBe("https://schema.org");
    expect(jsonLd["@type"]).toBe("Dataset");
    expect(jsonLd.name).toBe(race.title);
    expect(jsonLd.description).toBe(`${race.subtitle} Source: ${SOURCE.name}.`);
    expect(jsonLd.url).toBe(`http://cloud.local/r/${json.id}`);
    expect(typeof jsonLd.datePublished).toBe("string");
    expect(jsonLd.creator).toEqual({ "@type": "Organization", name: "ChartKit", url: "https://chartkit.dev" });
    expect(jsonLd.distribution).toEqual([
      { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `http://cloud.local/r/${json.id}.csv` },
      { "@type": "DataDownload", encodingFormat: "application/json", contentUrl: `http://cloud.local/r/${json.id}.json` },
    ]);
    expect(jsonLd.isBasedOn).toEqual([
      { "@type": "CreativeWork", name: SOURCE.name, url: SOURCE.url, dateModified: SOURCE.asOf },
    ]);
    expect((html.match(/<tr>/g) ?? []).length).toBe(race.data.length + 1);
    expect(html).toContain('<script src="/assets/race-player.js" defer>');

    const player = await app.handle(new Request("http://cloud.local/assets/race-player.js"));
    expect(player.status).toBe(200);
    expect(await player.text()).toBe("/* player */");
  });

  it("escapes </script> inside the embedded options", async () => {
    const { app } = appFor();
    const evilTitle = "</script><script>alert(1)</script>";
    const evilSource = { ...SOURCE, name: "Src</script><script>alert(2)</script>" };
    const { json } = await save(app, sampleBody({ spec: { title: evilTitle }, sources: [evilSource] }));
    const html = await (await app.handle(new Request(String(json.url)))).text();
    expect(html).not.toContain("<script>alert(1)");
    expect(html).not.toContain("<script>alert(2)");
    const payload = /<script type="application\/json" id="race-data">([\s\S]*?)<\/script>/.exec(html)?.[1] ?? "";
    expect(JSON.parse(payload).options.title).toBe(evilTitle);
    const jsonLdRaw = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)?.[1] ?? "";
    expect(jsonLdRaw).not.toContain("<");
    const jsonLd = JSON.parse(jsonLdRaw) as { name: string; description: string; isBasedOn: { name: string }[] };
    expect(jsonLd.name).toBe(evilTitle);
    expect(jsonLd.description).toContain(evilSource.name);
    expect(jsonLd.isBasedOn[0]?.name).toBe(evilSource.name);
  });

  it("answers 404 for an unknown id, with no-store", async () => {
    const { app } = appFor();
    const page = await app.handle(new Request("http://cloud.local/r/AAAAAAAAAAAA"));
    expect(page.status).toBe(404);
    expect(page.headers.get("cache-control")).toBe("no-store");
    const csv = await app.handle(new Request("http://cloud.local/r/AAAAAAAAAAAA.csv"));
    expect(csv.status).toBe(404);
  });

  it("serves a Markdown twin with the sources and the table", async () => {
    const { app } = appFor();
    const { json } = await save(app, sampleBody({ notes: "Caveat." }));
    const response = await app.handle(new Request(`${json.url}.md`));
    expect(response.headers.get("content-type")).toContain("text/markdown");
    const md = await response.text();
    expect(md.startsWith(`# ${podcastMentionsRace().title}\n`)).toBe(true);
    expect(md).toContain("## Data source");
    expect(md).toContain("- [Illustrative sample](https://chartkit.dev/race). Data as of 2026-11-30.");
    expect(md).toContain("## Notes\n\nCaveat.");
    expect(md).toContain(`![${podcastMentionsRace().title}, final frame](http://cloud.local/r/${json.id}/og.png)`);
    expect(md).toMatch(/\| month \| OpenAI \|/);
    expect(md).not.toMatch(/<html|astro/i);
    expect(md.split("\n")[2]).toBe("\\# of episodes per month mentioning labs in full-text transcripts, since Nov 2024");
  });
});

describe("CSV and JSON downloads", () => {
  it("round-trips the CSV back to the stored rows", async () => {
    const { app, races } = appFor();
    const { json } = await save(app, sampleBody());
    const response = await app.handle(new Request(String(json.csvUrl)));
    expect(response.headers.get("content-type")).toContain("text/csv");
    expect(response.headers.get("content-disposition")).toBe(`attachment; filename="${json.id}.csv"`);
    const csv = await response.text();
    const stored = await races.get(String(json.id));
    expect(lineRaceFromCsv(csv).data).toEqual(stored?.options.data);
  });

  it("round-trips nulls, quoted headers, and column order", async () => {
    const { app, races } = appFor();
    const data = [
      { when: "2024-01", "Coal, gas": 10, 'Say "hi"': null, Solar: 1.5 },
      { when: "2024-02", "Coal, gas": 12, 'Say "hi"': 3, Solar: null },
      { when: "2024-03", "Coal, gas": 9, 'Say "hi"': 4, Solar: 2.25 },
    ];
    const { json } = await save(app, { spec: { title: "Edge cases" }, data, sources: [SOURCE] });
    expect(json.ok).toBe(true);
    const csv = await (await app.handle(new Request(String(json.csvUrl)))).text();
    expect(csv.split("\n")[0]).toBe('when,"Coal, gas","Say ""hi""",Solar');
    const parsed = lineRaceFromCsv(csv);
    expect(parsed.data).toEqual(data);
    expect(Object.keys(parsed.data[0] ?? {})).toEqual(Object.keys(data[0]));
    expect(raceCsv((await races.get(String(json.id)))!.options)).toBe(csv);

    const saved = (await (await app.handle(new Request(String(json.jsonUrl)))).json()) as Record<string, unknown>;
    expect(saved.data).toEqual(data);
    expect(saved.sources).toEqual([SOURCE]);
    expect((saved.spec as Record<string, unknown>).title).toBe("Edge cases");
    expect(saved).not.toHaveProperty("spec.data");
  });

  it("normalizes rows so the CSV is the canonical form", async () => {
    const { app, races } = appFor();
    const data = [
      { year: 2020, Wind: "12", Solar: 1 },
      { year: 2021, Wind: 15, Solar: 2, Hydro: 40 },
      { year: 2022, Wind: "1,500", Solar: 3, Hydro: 41 },
    ];
    const { json } = await save(app, { spec: { title: "Numeric x" }, data, sources: [SOURCE] });
    expect(json.ok).toBe(true);
    const stored = (await races.get(String(json.id)))!;
    expect(stored.options.data).toEqual([
      { year: "2020", Wind: 12, Solar: 1, Hydro: null },
      { year: "2021", Wind: 15, Solar: 2, Hydro: 40 },
      { year: "2022", Wind: 1500, Solar: 3, Hydro: 41 },
    ]);
    const csv = await (await app.handle(new Request(String(json.csvUrl)))).text();
    expect(csv.split("\n")[0]).toBe("year,Wind,Solar,Hydro");
    expect(lineRaceFromCsv(csv).data).toEqual(stored.options.data);
    const html = await (await app.handle(new Request(String(json.url)))).text();
    expect(html).toContain('<th scope="col">Hydro</th>');
  });
});

describe("hostile input", () => {
  it("keeps markup out of every rendered field", async () => {
    const { app } = appFor();
    const evil = '"><img src=x onerror=alert(1)>';
    const rejectedFont = await save(app, {
      spec: { title: "Font test", fontFamily: `F${evil}` },
      data: [
        { month: "2024-01", A: 1 },
        { month: "2024-02", A: 2 },
      ],
      sources: [SOURCE],
    });
    expect(rejectedFont.response.status).toBe(422);
    const { json } = await save(app, {
      spec: { title: `T${evil}`, subtitle: `S${evil}`, unit: `U${evil}`, series: [{ name: `N${evil}`, field: `C${evil}` }] },
      data: [
        { month: "2024-01", [`C${evil}`]: 1 },
        { month: "2024-02", [`C${evil}`]: 2 },
      ],
      sources: [{ name: `Src${evil}`, url: `https://example.com/?q=${encodeURIComponent(evil)}`, asOf: "2026-11-30", notes: `Note${evil}` }],
      notes: `Caveat${evil}`,
    });
    expect(json.ok).toBe(true);
    const html = await (await app.handle(new Request(String(json.url)))).text();
    const jsonLdRaw = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)?.[1] ?? "";
    expect(jsonLdRaw).toBeTruthy();
    expect(jsonLdRaw).not.toContain("<");
    expect((JSON.parse(jsonLdRaw) as { name: string }).name).toBe(`T${evil}`);
    const outside = html
      .replace(/<script type="application\/json" id="race-data">[\s\S]*?<\/script>/, "")
      .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, "");
    expect(outside).not.toContain("<img");
    expect(outside).not.toMatch(/"\s*>\s*<img|onerror=alert\(1\)>/);
    const md = await (await app.handle(new Request(`${json.url}.md`))).text();
    expect(md).not.toContain("<img");
  });
});

describe("remix lineage", () => {
  it("credits the parent and gets a new id, and rejects an unknown parent", async () => {
    const { app } = appFor();
    const parent = await save(app, sampleBody());
    const parentJson = (await (await app.handle(new Request(String(parent.json.jsonUrl)))).json()) as Record<string, unknown>;
    const child = await save(app, {
      spec: { ...(parentJson.spec as object), title: "Remixed title" },
      data: parentJson.data,
      sources: parentJson.sources,
      remixedFrom: parent.json.id,
    });
    expect(child.response.status).toBe(201);
    expect(child.json.id).not.toBe(parent.json.id);
    expect(child.json.remixedFrom).toBe(parent.json.id);
    const html = await (await app.handle(new Request(String(child.json.url)))).text();
    expect(html).toContain(`Remixed from <a href="http://cloud.local/r/${parent.json.id}">/r/${parent.json.id}</a>`);
    const md = await (await app.handle(new Request(`${child.json.url}.md`))).text();
    expect(md).toContain(`Remixed from [/r/${parent.json.id}](http://cloud.local/r/${parent.json.id})`);

    const same = await save(app, { spec: parentJson.spec, data: parentJson.data, sources: parentJson.sources, remixedFrom: parent.json.id });
    expect(same.json.id).not.toBe(parent.json.id);

    const orphan = await save(app, sampleBody({ remixedFrom: "ZZZZZZZZZZZZ" }));
    expect(orphan.response.status).toBe(422);
    expect(String(orphan.json.error)).toMatch(/no race page/);
  });

  it("hashes the parent into the id", () => {
    const checked = checkRaceBody(sampleBody());
    if (!checked.ok) throw new Error("sample should pass");
    expect(raceId(checked.input)).not.toBe(raceId({ ...checked.input, remixedFrom: "AAAAAAAAAAAA" }));
  });
});

describe("OG card", () => {
  it("is a 1200x628 PNG of the final frame", async () => {
    const { app } = appFor();
    const { json } = await save(app, sampleBody());
    const response = await app.handle(new Request(String(json.imageUrl)));
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("image/png");
    const bytes = new Uint8Array(await response.arrayBuffer());
    expect([...bytes.slice(0, 8)]).toEqual([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    expect(pngSize(bytes)).toEqual({ width: 1200, height: 628 });
    expect(bytes.length).toBeGreaterThan(10_000);
  });
});

describe("publish_race over MCP", () => {
  it("lists the tool and saves through POST /api/races", async () => {
    const { app } = appFor();
    const call = (args: unknown) =>
      app.handle(
        new Request("http://cloud.local/mcp", {
          method: "POST",
          headers: { "content-type": "application/json", accept: "application/json" },
          body: JSON.stringify({ jsonrpc: "2.0", id: 7, method: "tools/call", params: { name: "publish_race", arguments: args } }),
        }),
      );
    const ok = (await (await call(sampleBody())).json()) as { result: { content: { text: string }[]; isError: boolean } };
    expect(ok.result.isError).toBe(false);
    const payload = JSON.parse(ok.result.content[0]?.text ?? "{}") as Record<string, unknown>;
    expect(payload.url).toBe(`http://cloud.local/r/${payload.id}`);
    const page = await app.handle(new Request(String(payload.url)));
    expect(page.status).toBe(200);

    const missing = (await (await call(sampleBody({ sources: [] }))).json()) as { result: { content: { text: string }[]; isError: boolean } };
    expect(missing.result.isError).toBe(true);
    expect(missing.result.content[0]?.text).toMatch(/at least one source/);
  });
});

describe("link preview description", () => {
  const race = (subtitle: string | undefined, names: string[]): SavedRace => ({
    v: 1,
    id: "AAAAAAAAAAAA",
    createdAt: "2026-12-07T00:00:00.000Z",
    options: { title: "T", subtitle, data: [] } as unknown as SavedRace["options"],
    sources: names.map((name) => ({ name, url: "https://example.com", asOf: "2026-12-02" })),
  });

  it("ends the subtitle as a sentence and splits comma-bearing source names with semicolons", () => {
    expect(raceDescription(race("Annual generation, 1925–2026", ["Ember, Yearly electricity data", "Our World in Data"]))).toBe(
      "Annual generation, 1925–2026. Sources: Ember, Yearly electricity data; Our World in Data.",
    );
  });

  it("keeps punctuation that is already there and says Source for one", () => {
    expect(raceDescription(race("Who leads?", ["Ember."]))).toBe("Who leads? Source: Ember.");
    expect(raceDescription(race(undefined, ["Ember"]))).toBe("Source: Ember.");
    expect(raceDescription(race("  ", ["Ember"]))).toBe("Source: Ember.");
  });
});
