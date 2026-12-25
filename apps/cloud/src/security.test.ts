import { createHmac } from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";
import { Readable } from "node:stream";
import { describe, expect, it, vi } from "vitest";
import { createApp } from "./app.ts";
import { canonical, MAX_CANONICAL_DEPTH, memoryCharts } from "./charts.ts";
import { BodyTooLargeError, createNodeHandler, MAX_BODY, toRequest } from "./cli.ts";
import { MAX_ROWS, MAX_TRANSFORMS } from "./draw.ts";
import { backendKeys, bindingKeys, memoryKeys, SESSION_KEY_TTL_SECONDS, withSeedKeys, type KvBackend, type KvNamespaceLike } from "./keys.ts";
import { clientIp, memoryLimiter } from "./limit.ts";
import { handleMcp } from "./mcp.ts";
import { forRaster } from "./png.ts";
import { checkRaceBody, memoryRaces } from "./races.ts";
import { createCheckout } from "./stripe.ts";
import { presentSvg } from "./watermark.ts";

const BAR = {
  version: "1",
  type: "bar",
  data: [
    { lane: "A", stops: 12 },
    { lane: "C", stops: 15 },
  ],
  encoding: { x: "lane", y: "stops" },
  a11y: { alt: "Lane C has more." },
};

const SOURCE = { name: "Test source", url: "https://example.com/data", asOf: "2026-11-30" };

function signWebhook(secret: string, payload: string): string {
  const timestamp = Math.floor(Date.now() / 1000);
  const sig = createHmac("sha256", secret).update(`${timestamp}.${payload}`).digest("hex");
  return `t=${timestamp},v1=${sig}`;
}

function makePng(width: number, height: number): string {
  const buf = Buffer.alloc(24);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(buf, 0);
  buf.writeUInt32BE(13, 8);
  buf.write("IHDR", 12, "ascii");
  buf.writeUInt32BE(width, 16);
  buf.writeUInt32BE(height, 20);
  return `data:image/png;base64,${buf.toString("base64")}`;
}

function makeGif(width: number, height: number): string {
  const buf = Buffer.alloc(10);
  buf.write("GIF89a", 0, "ascii");
  buf.writeUInt16LE(width, 6);
  buf.writeUInt16LE(height, 8);
  return `data:image/gif;base64,${buf.toString("base64")}`;
}

function makeJpeg(width: number, height: number): string {
  // SOI + SOF0 segment (length 11: 2 len + 1 precision + 2 height + 2 width + 4 dummy)
  const buf = Buffer.alloc(15);
  buf[0] = 0xff;
  buf[1] = 0xd8;
  buf[2] = 0xff;
  buf[3] = 0xc0;
  buf.writeUInt16BE(11, 4);
  buf[6] = 8;
  buf.writeUInt16BE(height, 7);
  buf.writeUInt16BE(width, 9);
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}

function makeWebpVp8l(width: number, height: number): string {
  const buf = Buffer.alloc(25);
  buf.write("RIFF", 0, "ascii");
  buf.writeUInt32LE(17, 4);
  buf.write("WEBP", 8, "ascii");
  buf.write("VP8L", 12, "ascii");
  buf.writeUInt32LE(5, 16);
  buf[20] = 0x2f;
  const bits = ((width - 1) & 0x3fff) | (((height - 1) & 0x3fff) << 14);
  buf.writeUInt32LE(bits >>> 0, 21);
  return `data:image/webp;base64,${buf.toString("base64")}`;
}

function makeWebpVp8x(width: number, height: number): string {
  const buf = Buffer.alloc(30);
  buf.write("RIFF", 0, "ascii");
  buf.writeUInt32LE(22, 4);
  buf.write("WEBP", 8, "ascii");
  buf.write("VP8X", 12, "ascii");
  buf.writeUInt32LE(10, 16);
  const w = width - 1;
  const h = height - 1;
  buf[24] = w & 0xff;
  buf[25] = (w >> 8) & 0xff;
  buf[26] = (w >> 16) & 0xff;
  buf[27] = h & 0xff;
  buf[28] = (h >> 8) & 0xff;
  buf[29] = (h >> 16) & 0xff;
  return `data:image/webp;base64,${buf.toString("base64")}`;
}

describe("HIGH #5: Stripe unpaid checkout sessions", () => {
  it("does not issue a key when session.status is complete but payment_status is unpaid", async () => {
    const keys = memoryKeys();
    const secret = "whsec_security_test";
    const app = createApp({
      keys,
      charts: memoryCharts(),
      limiter: memoryLimiter(100, 60_000, () => 1_000),
      stripe: { secretKey: "sk_test", priceId: "price_1", webhookSecret: secret, mode: "payment" },
    });

    const unpaidPayload = JSON.stringify({
      type: "checkout.session.completed",
      data: { object: { id: "cs_unpaid_1", status: "complete", payment_status: "unpaid" } },
    });
    const res = await app.handle(
      new Request("http://cloud.local/stripe/webhook", {
        method: "POST",
        headers: { "stripe-signature": signWebhook(secret, unpaidPayload), "content-type": "application/json" },
        body: unpaidPayload,
      }),
    );
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, ignored: true });
    expect(await keys.findBySession("cs_unpaid_1")).toBeNull();
  });

  it("issues a key on checkout.session.async_payment_succeeded when paid, and on no_payment_required", async () => {
    const keys = memoryKeys();
    const secret = "whsec_security_test";
    const app = createApp({
      keys,
      charts: memoryCharts(),
      limiter: memoryLimiter(100, 60_000, () => 1_000),
      stripe: { secretKey: "sk_test", priceId: "price_1", webhookSecret: secret, mode: "payment" },
    });

    const asyncPayload = JSON.stringify({
      type: "checkout.session.async_payment_succeeded",
      data: { object: { id: "cs_async_1", payment_status: "paid" } },
    });
    const res1 = await app.handle(
      new Request("http://cloud.local/stripe/webhook", {
        method: "POST",
        headers: { "stripe-signature": signWebhook(secret, asyncPayload), "content-type": "application/json" },
        body: asyncPayload,
      }),
    );
    expect(res1.status).toBe(200);
    expect(await keys.findBySession("cs_async_1")).toMatch(/^ck_live_/);

    const freePayload = JSON.stringify({
      type: "checkout.session.completed",
      data: { object: { id: "cs_free_1", payment_status: "no_payment_required" } },
    });
    const res2 = await app.handle(
      new Request("http://cloud.local/stripe/webhook", {
        method: "POST",
        headers: { "stripe-signature": signWebhook(secret, freePayload), "content-type": "application/json" },
        body: freePayload,
      }),
    );
    expect(res2.status).toBe(200);
    expect(await keys.findBySession("cs_free_1")).toMatch(/^ck_live_/);
  });
});

describe("HIGH #6: $' replacement amplification in watermark and png pipelines", () => {
  it("preserves literal $'/$& patterns without amplification in presentSvg and forRaster", () => {
    const bomb = "$'".repeat(500);
    const body = "<g>" + "<rect width=\"1\" height=\"1\"/>".repeat(100) + "</g>";
    const source = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360" aria-label="${bomb}"><rect width="100%" height="100%" fill="#ffffff" />${body}</svg>`;
    const out = presentSvg(source, { watermark: true, dark: false });
    // Without callback replacers, 500 x "$'" expands ~3KB suffix 500 times -> ~1.5 MB.
    expect(out.length).toBeLessThan(source.length + 1000);
    expect(out).toContain(`aria-label="${bomb}"`);
    expect(out.endsWith("</svg>")).toBe(true);
    expect(out.indexOf('data-ck-watermark="1"')).toBeLessThan(out.lastIndexOf("</svg>"));

    const rasterSrc = `<svg xmlns="http://www.w3.org/2000/svg" style="--ck-font-family: $' $& $1"><text style="font-family:inherit" font-family="inherit">Hi</text>${body}</svg>`;
    const rasterized = forRaster(rasterSrc, false, "$' $&");
    expect(rasterized.length).toBeLessThan(rasterSrc.length + 500);
    expect(rasterized).toContain("font-family:$' $& $1");
    expect(rasterized).toContain('font-family="$\' $& $1"');
  });
});

describe("HIGH #7: race icon bomb and post-presentSvg PNG pixel limit", () => {
  const baseRace = {
    spec: { title: "Icon race" },
    data: [
      { month: "2024-01", A: 1 },
      { month: "2024-02", A: 2 },
    ],
    sources: [SOURCE],
  };

  it("rejects svg+xml, malformed icons, and raster icons exceeding 256x256", () => {
    const svgIcon = `data:image/svg+xml;base64,${Buffer.from("<svg xmlns='http://www.w3.org/2000/svg'/>").toString("base64")}`;
    expect(checkRaceBody({ ...baseRace, spec: { title: "T", series: [{ name: "A", icon: svgIcon }] } }).ok).toBe(false);
    expect(checkRaceBody({ ...baseRace, spec: { title: "T", series: [{ name: "A", icon: makePng(257, 64) }] } }).ok).toBe(false);
    expect(checkRaceBody({ ...baseRace, spec: { title: "T", series: [{ name: "A", icon: makePng(64, 300) }] } }).ok).toBe(false);
    expect(checkRaceBody({ ...baseRace, spec: { title: "T", series: [{ name: "A", icon: makeGif(512, 32) }] } }).ok).toBe(false);
    expect(checkRaceBody({ ...baseRace, spec: { title: "T", series: [{ name: "A", icon: makeJpeg(300, 100) }] } }).ok).toBe(false);
    expect(checkRaceBody({ ...baseRace, spec: { title: "T", series: [{ name: "A", icon: makeWebpVp8l(257, 10) }] } }).ok).toBe(false);
    expect(checkRaceBody({ ...baseRace, spec: { title: "T", series: [{ name: "A", icon: makeWebpVp8x(10, 500) }] } }).ok).toBe(false);
    expect(checkRaceBody({ ...baseRace, spec: { title: "T", series: [{ name: "A", icon: "data:image/png;base64,bm90YXBuZw==" }] } }).ok).toBe(false);
  });

  it("accepts valid raster icons within 256x256", () => {
    for (const icon of [makePng(32, 32), makeGif(16, 16), makeJpeg(64, 64), makeWebpVp8l(128, 128), makeWebpVp8x(256, 256)]) {
      const checked = checkRaceBody({ ...baseRace, spec: { title: "T", series: [{ name: "A", icon }] } });
      expect(checked.ok).toBe(true);
    }
  });

  it("enforces MAX_PNG_PIXELS after presentSvg padding is added", async () => {
    // 500 x 490 at scale 4 = 3,920,000 px before padding (under 4M),
    // but with embed padding + watermark (532 x 542) at scale 4 = 4,613,504 px (over 4M).
    const app = createApp({
      keys: memoryKeys(),
      charts: memoryCharts(),
      limiter: memoryLimiter(100, 60_000, () => 1_000),
      stripe: { secretKey: "", priceId: "", webhookSecret: "", mode: "payment" },
    });
    const params = new URLSearchParams({ spec: JSON.stringify(BAR), format: "png", w: "500", h: "490", scale: "4" });
    const res = await app.handle(new Request(`http://cloud.local/render?${params}`));
    expect(res.status).toBe(422);
    expect(res.headers.get("content-type")).toBe("image/png");
  });
});

describe("HIGH #8: Resource limits (columnar rows, transform cap, MCP & CLI MAX_BODY)", () => {
  it("enforces MAX_ROWS on columnar spec.data.columns and caps spec.transform.length", async () => {
    const app = createApp({
      keys: memoryKeys(),
      charts: memoryCharts(),
      limiter: memoryLimiter(100, 60_000, () => 1_000),
      stripe: { secretKey: "", priceId: "", webhookSecret: "", mode: "payment" },
    });

    const lanes = Array.from({ length: MAX_ROWS + 1 }, (_, i) => `L${i}`);
    const stops = Array.from({ length: MAX_ROWS + 1 }, (_, i) => i % 10);
    const colRes = await app.handle(
      new Request("http://cloud.local/render", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ spec: { ...BAR, data: { columns: { lane: lanes, stops } } }, format: "svg" }),
      }),
    );
    expect(colRes.status).toBe(422);
    const colBody = (await colRes.json()) as { errors: { path: string }[] };
    expect(colBody.errors[0]?.path).toBe("/data");

    const transforms = Array.from({ length: MAX_TRANSFORMS + 1 }, () => ({ type: "filter", field: "stops", gte: 0 }));
    const txRes = await app.handle(
      new Request("http://cloud.local/render", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ spec: { ...BAR, transform: transforms }, format: "svg" }),
      }),
    );
    expect(txRes.status).toBe(422);
    const txBody = (await txRes.json()) as { errors: { path: string }[] };
    expect(txBody.errors[0]?.path).toBe("/transform");
  });

  it("enforces MAX_BODY on /mcp before JSON.parse", async () => {
    const app = createApp({
      keys: memoryKeys(),
      charts: memoryCharts(),
      limiter: memoryLimiter(100, 60_000, () => 1_000),
      stripe: { secretKey: "", priceId: "", webhookSecret: "", mode: "payment" },
    });
    const huge = "x".repeat(MAX_BODY + 10);
    const res = await app.handle(
      new Request("http://cloud.local/mcp", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: huge,
      }),
    );
    expect(res.status).toBe(413);
  });

  it("enforces MAX_BODY while streaming HTTP body in cli.ts", async () => {
    const chunks = [Buffer.alloc(600_000, 97), Buffer.alloc(600_000, 98)];
    const stream = Readable.from(chunks) as unknown as IncomingMessage;
    stream.method = "POST";
    stream.url = "/render";
    stream.headers = { host: "127.0.0.1:8787", "content-type": "application/json" };
    await expect(toRequest(stream, 8787)).rejects.toBeInstanceOf(BodyTooLargeError);

    const stream2 = Readable.from(chunks) as unknown as IncomingMessage;
    stream2.method = "POST";
    stream2.url = "/render";
    stream2.headers = { host: "127.0.0.1:8787", "content-type": "application/json" };
    const headers: Record<string, string> = {};
    let bodyOut = "";
    const res = {
      statusCode: 200,
      setHeader(k: string, v: string) {
        headers[k.toLowerCase()] = String(v);
      },
      end(chunk?: Buffer | string) {
        bodyOut = chunk ? chunk.toString() : "";
      },
    } as unknown as ServerResponse;
    const handler = createNodeHandler(createApp({ local: true }));
    await handler(stream2, res);
    expect(res.statusCode).toBe(413);
    expect(JSON.parse(bodyOut)).toMatchObject({ ok: false });
  });
});

describe("MEDIUM #11: Race fontFamily validation and strict CSP", () => {
  it("rejects CSS-injection characters and overly long fontFamily values", () => {
    const base = {
      data: [
        { month: "2024-01", A: 1 },
        { month: "2024-02", A: 2 },
      ],
      sources: [SOURCE],
    };
    const badFonts = [
      "Arial; background-image: url(https://evil.example)",
      "Inter's",
      'Inter"',
      "Inter{}",
      "Inter()",
      "Inter\\n",
      "Inter$'",
      "Inter&amp;",
      "Inter\ncolor:red",
      "A".repeat(81),
    ];
    for (const fontFamily of badFonts) {
      expect(checkRaceBody({ ...base, spec: { title: "T", fontFamily } }).ok, fontFamily).toBe(false);
    }
    expect(checkRaceBody({ ...base, spec: { title: "T", fontFamily: "Inter, Helvetica Neue, sans-serif" } }).ok).toBe(true);
  });

  it("sets strict CSP and X-Frame-Options: DENY on GET /r/<id>", async () => {
    const app = createApp({
      keys: memoryKeys(),
      charts: memoryCharts(),
      races: memoryRaces(),
      limiter: memoryLimiter(100, 60_000, () => 1_000),
      stripe: { secretKey: "", priceId: "", webhookSecret: "", mode: "payment" },
    });
    const created = await app.handle(
      new Request("http://cloud.local/api/races", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          spec: { title: "CSP Race" },
          data: [
            { month: "2024-01", A: 1 },
            { month: "2024-02", A: 2 },
          ],
          sources: [SOURCE],
        }),
      }),
    );
    const { url } = (await created.json()) as { url: string };
    const page = await app.handle(new Request(url));
    expect(page.status).toBe(200);
    expect(page.headers.get("content-security-policy")).toBe(
      "default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
    );
    expect(page.headers.get("x-frame-options")).toBe("DENY");
  });
});

describe("MEDIUM #12: Checkout rate-limiting, headers, key validation/TTL, and CHARTKIT_CLOUD_URL", () => {
  it("rate-limits /checkout and /checkout/success while keeping /health and /stripe/webhook unthrottled", async () => {
    const app = createApp({
      keys: memoryKeys(),
      charts: memoryCharts(),
      limiter: memoryLimiter(2, 60_000, () => 1_000),
      stripe: { secretKey: "", priceId: "", webhookSecret: "whsec_x", mode: "payment" },
    });
    expect((await app.handle(new Request("http://cloud.local/checkout", { method: "POST" }))).status).toBe(503);
    expect((await app.handle(new Request("http://cloud.local/checkout/success?session_id=cs_1"))).status).toBe(200);
    expect((await app.handle(new Request("http://cloud.local/checkout", { method: "POST" }))).status).toBe(429);
    expect((await app.handle(new Request("http://cloud.local/checkout/success?session_id=cs_1"))).status).toBe(429);

    // /health and /stripe/webhook remain unthrottled
    expect((await app.handle(new Request("http://cloud.local/health"))).status).toBe(200);
    expect((await app.handle(new Request("http://cloud.local/stripe/webhook", { method: "POST", body: "{}" }))).status).toBe(400);
  });

  it("removes CORS * and adds CSP, X-Frame-Options, and Referrer-Policy on checkout HTML", async () => {
    const app = createApp({
      keys: memoryKeys(),
      charts: memoryCharts(),
      limiter: memoryLimiter(100, 60_000, () => 1_000),
      stripe: { secretKey: "", priceId: "", webhookSecret: "", mode: "payment" },
    });
    for (const path of ["/checkout/success?session_id=cs_test_1", "/checkout/cancelled"]) {
      const res = await app.handle(new Request(`http://cloud.local${path}`));
      expect(res.status).toBe(200);
      expect(res.headers.get("access-control-allow-origin")).toBeNull();
      expect(res.headers.get("content-security-policy")).toBe(
        "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
      );
      expect(res.headers.get("x-frame-options")).toBe("DENY");
      expect(res.headers.get("referrer-policy")).toBe("no-referrer");
    }
  });

  it("validates key and sessionId before KV calls, sets TTL on ck:session:, and compares seed keys", async () => {
    const get = vi.fn(async () => null);
    const set = vi.fn(async () => undefined);
    const backend: KvBackend = { get, set };
    const store = withSeedKeys(backendKeys(backend), ["ck_seed_secret_123"]);

    expect(await store.check("a".repeat(129))).toBe(false);
    expect(await store.check("bad:key")).toBe(false);
    expect(await store.findBySession("b".repeat(129))).toBeNull();
    expect(await store.findBySession("bad session")).toBeNull();
    expect(get).not.toHaveBeenCalled();

    expect(await store.check("ck_seed_secret_123")).toBe(true);
    expect(await store.check("ck_seed_secret_124")).toBe(false);
    expect(await store.check("ck_seed_secret")).toBe(false);

    const issued = await store.issue({ sessionId: "cs_ttl_1" });
    expect(set).toHaveBeenCalledWith("ck:session:cs_ttl_1", issued.key, SESSION_KEY_TTL_SECONDS);

    const put = vi.fn(async () => undefined);
    const kv: KvNamespaceLike = { get: async () => null, put };
    const bindingStore = bindingKeys(kv);
    const issued2 = await bindingStore.issue({ sessionId: "cs_ttl_2" });
    expect(put).toHaveBeenCalledWith("ck:session:cs_ttl_2", issued2.key, { expirationTtl: SESSION_KEY_TTL_SECONDS });
  });

  it("prefers CHARTKIT_CLOUD_URL over untrusted Host/origin for Stripe success_url and cancel_url", async () => {
    const previous = process.env.CHARTKIT_CLOUD_URL;
    process.env.CHARTKIT_CLOUD_URL = "https://cloud.chartkit.dev/";
    try {
      const fetchMock = vi.fn(async (_url: string, _init?: RequestInit) => new Response(JSON.stringify({ url: "https://checkout.stripe.test/s" }), { status: 200 }));
      const result = await createCheckout(
        { secretKey: "sk_test", priceId: "price_1", webhookSecret: "", mode: "payment" },
        "https://evil.attacker.example",
        fetchMock as unknown as typeof fetch,
      );
      expect("url" in result).toBe(true);
      const sentBody = String(fetchMock.mock.calls[0]?.[1]?.body ?? "");
      const params = new URLSearchParams(sentBody);
      expect(params.get("success_url")).toBe("https://cloud.chartkit.dev/checkout/success?session_id={CHECKOUT_SESSION_ID}");
      expect(params.get("cancel_url")).toBe("https://cloud.chartkit.dev/checkout/cancelled");
    } finally {
      if (previous === undefined) delete process.env.CHARTKIT_CLOUD_URL;
      else process.env.CHARTKIT_CLOUD_URL = previous;
    }
  });
});

describe("MEDIUM #18: Rate-limit IP spoofing and memoryLimiter pruning/capping", () => {
  it("ignores spoofed IP headers unless workers is true, and uses remoteAddress in Node", async () => {
    const req = new Request("http://cloud.local/render", {
      headers: { "cf-connecting-ip": "1.2.3.4", "x-forwarded-for": "5.6.7.8", "x-real-ip": "9.10.11.12" },
    });
    expect(clientIp(req)).toBe("local");
    expect(clientIp(req, { remoteAddress: "127.0.0.1" })).toBe("127.0.0.1");
    expect(clientIp(req, { workers: true, remoteAddress: "127.0.0.1" })).toBe("1.2.3.4");

    // Node cli handler passes socket.remoteAddress and ignores spoofed headers
    const app = createApp({
      keys: memoryKeys(),
      charts: memoryCharts(),
      limiter: memoryLimiter(1, 60_000, () => 1_000),
      stripe: { secretKey: "", priceId: "", webhookSecret: "", mode: "payment" },
      local: true,
    });
    const handler = createNodeHandler(app, 8787);
    const send = async (spoofIp: string) => {
      const reqStream = Readable.from([]) as unknown as IncomingMessage;
      reqStream.method = "GET";
      reqStream.url = `/render?${new URLSearchParams({ spec: JSON.stringify(BAR) })}`;
      reqStream.headers = { host: "127.0.0.1:8787", "x-forwarded-for": spoofIp, "cf-connecting-ip": spoofIp };
      (reqStream as { socket?: { remoteAddress?: string } }).socket = { remoteAddress: "127.0.0.1" };
      const res = {
        statusCode: 200,
        setHeader() {},
        end() {},
      } as unknown as ServerResponse;
      await handler(reqStream, res);
      return res.statusCode;
    };
    expect(await send("198.51.100.1")).toBe(200);
    expect(await send("198.51.100.2")).toBe(429);
  });

  it("prunes expired entries and enforces maxKeys cap in memoryLimiter", async () => {
    let time = 1_000;
    const limiter = memoryLimiter(2, 10_000, () => time, 3);
    expect((await limiter.take("ip-1")).ok).toBe(true);
    expect((await limiter.take("ip-1")).ok).toBe(true);
    expect((await limiter.take("ip-1")).ok).toBe(false);
    expect((await limiter.take("ip-2")).ok).toBe(true);
    expect((await limiter.take("ip-3")).ok).toBe(true);
    // Adding ip-4 when cap=3 evicts oldest (ip-1)
    expect((await limiter.take("ip-4")).ok).toBe(true);
    expect((await limiter.take("ip-1")).ok).toBe(true);

    // Advance past window so entries expire and are pruned
    time += 20_000;
    expect((await limiter.take("ip-2")).remaining).toBe(1);
  });
});

describe("LOW hardening checks", () => {
  it("sets SVG_CSP on 304 responses in renderImage()", async () => {
    const app = createApp({
      keys: memoryKeys(),
      charts: memoryCharts(),
      limiter: memoryLimiter(100, 60_000, () => 1_000),
      stripe: { secretKey: "", priceId: "", webhookSecret: "", mode: "payment" },
    });
    const url = `http://cloud.local/render?${new URLSearchParams({ spec: JSON.stringify(BAR), format: "svg" })}`;
    const first = await app.handle(new Request(url));
    const etag = first.headers.get("etag") ?? "";
    expect(etag).toBeTruthy();
    const notModified = await app.handle(new Request(url, { headers: { "if-none-match": etag } }));
    expect(notModified.status).toBe(304);
    expect(notModified.headers.get("content-security-policy")).toContain("sandbox");
  });

  it("tightens SHARE_CSP on /s and /s/<id>", async () => {
    const app = createApp({
      keys: memoryKeys(),
      charts: memoryCharts(),
      limiter: memoryLimiter(100, 60_000, () => 1_000),
      stripe: { secretKey: "", priceId: "", webhookSecret: "", mode: "payment" },
    });
    const page = await app.handle(new Request(`http://cloud.local/s?${new URLSearchParams({ spec: JSON.stringify(BAR) })}`));
    expect(page.status).toBe(200);
    expect(page.headers.get("content-security-policy")).toBe(
      "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
    );
    expect(page.headers.get("x-frame-options")).toBe("DENY");
  });

  it("enforces total byte budget on the in-memory render cache", async () => {
    const cache = new Map();
    // Pre-seed cache with a ~16 MB fake entry; next real render pushes total past 16 MB and evicts it.
    cache.set("huge-entry", {
      status: 200,
      contentType: "image/svg+xml; charset=utf-8",
      body: new Uint8Array(16 * 1024 * 1024 - 100),
      etag: "huge-entry",
      meta: [],
      svg: "",
      width: 100,
      height: 100,
      result: { ok: true, spec: BAR, applied: [], warnings: [], errors: [], diagnostics: [] },
    });
    const app = createApp({
      keys: memoryKeys(),
      charts: memoryCharts(),
      cache,
      limiter: memoryLimiter(100, 60_000, () => 1_000),
      stripe: { secretKey: "", priceId: "", webhookSecret: "", mode: "payment" },
    });
    const res = await app.handle(new Request(`http://cloud.local/render?${new URLSearchParams({ spec: JSON.stringify(BAR) })}`));
    expect(res.status).toBe(200);
    expect(cache.has("huge-entry")).toBe(false);
    expect(cache.size).toBe(1);
  });

  it("caps recursion depth in canonical() without stack overflow", async () => {
    let deep: unknown = { leaf: 1 };
    for (let i = 0; i < MAX_CANONICAL_DEPTH + 2000; i++) deep = { a: deep };
    const out = canonical(deep);
    expect(out).toContain('"[max-depth]"');

    const app = createApp({
      keys: memoryKeys(),
      charts: memoryCharts(),
      limiter: memoryLimiter(100, 60_000, () => 1_000),
      stripe: { secretKey: "", priceId: "", webhookSecret: "", mode: "payment" },
    });
    const res = await app.handle(
      new Request("http://cloud.local/render", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ spec: deep }),
      }),
    );
    expect(res.status).toBe(422);
  });

  it("escapes [ and ] in race Markdown output", async () => {
    const app = createApp({
      keys: memoryKeys(),
      charts: memoryCharts(),
      races: memoryRaces(),
      limiter: memoryLimiter(100, 60_000, () => 1_000),
      stripe: { secretKey: "", priceId: "", webhookSecret: "", mode: "payment" },
    });
    const created = await app.handle(
      new Request("http://cloud.local/api/races", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          spec: { title: "Title [injected](https://evil.example)" },
          data: [
            { month: "2024-01", A: 1 },
            { month: "2024-02", A: 2 },
          ],
          sources: [{ name: "Src](https://evil.example)[Real", url: "https://example.com", asOf: "2026-11-30" }],
        }),
      }),
    );
    const { markdownUrl } = (await created.json()) as { markdownUrl: string };
    const md = await (await app.handle(new Request(markdownUrl))).text();
    expect(md).toContain("\\[injected\\](https://evil.example)");
    expect(md).toContain("- [Src\\](https://evil.example)\\[Real](https://example.com)");
  });

  it("does not leak raw error.message in MCP -32603 errors and blocks cross-origin localhost /mcp", async () => {
    const quiet = vi.spyOn(console, "error").mockImplementation(() => undefined);
    try {
      const brokenRes = await handleMcp(
        new Request("http://cloud.local/mcp", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "render_chart", arguments: { spec: BAR } } }),
        }),
        {
          render: async () => {
            throw new Error("SECRET_INTERNAL_TOKEN_12345");
          },
          publishRace: async () => new Response("{}"),
        },
      );
      const rpcBody = (await brokenRes.json()) as { error: { code: number; message: string } };
      expect(rpcBody.error.code).toBe(-32603);
      expect(rpcBody.error.message).toBe("Internal error.");
      expect(rpcBody.error.message).not.toContain("SECRET_INTERNAL_TOKEN");
    } finally {
      quiet.mockRestore();
    }

    const app = createApp({
      keys: memoryKeys(),
      charts: memoryCharts(),
      limiter: memoryLimiter(100, 60_000, () => 1_000),
      stripe: { secretKey: "", priceId: "", webhookSecret: "", mode: "payment" },
      local: true,
    });
    const evilPost = await app.handle(
      new Request("http://127.0.0.1:8787/mcp", {
        method: "POST",
        headers: { "content-type": "application/json", origin: "https://evil.example" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "ping" }),
      }),
    );
    expect(evilPost.status).toBe(403);
    expect(evilPost.headers.get("access-control-allow-origin")).toBeNull();

    const evilOptions = await app.handle(
      new Request("http://127.0.0.1:8787/mcp", {
        method: "OPTIONS",
        headers: { origin: "https://evil.example" },
      }),
    );
    expect(evilOptions.status).toBe(403);
    expect(evilOptions.headers.get("access-control-allow-origin")).toBeNull();

    const okNoOrigin = await app.handle(
      new Request("http://127.0.0.1:8787/mcp", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "ping" }),
      }),
    );
    expect(okNoOrigin.status).toBe(200);
    expect(okNoOrigin.headers.get("access-control-allow-origin")).toBeNull();

    const okLocalOrigin = await app.handle(
      new Request("http://127.0.0.1:8787/mcp", {
        method: "POST",
        headers: { "content-type": "application/json", origin: "http://localhost:3000" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "ping" }),
      }),
    );
    expect(okLocalOrigin.status).toBe(200);
    expect(okLocalOrigin.headers.get("access-control-allow-origin")).toBe("http://localhost:3000");
  });
});
