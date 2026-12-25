/**
 * Stateless Streamable HTTP MCP at POST /mcp.
 * render_chart calls the same POST /render path as the HTTP API.
 * share_chart calls the same POST /charts path, so it stores, limits, and expires a chart the same way.
 * validate_chart and repair_chart run @chartkitdev/core/validate in process and draw nothing.
 * publish_race calls the same POST /api/races path and returns the permanent /r/<id> URL.
 * This is not the stdio server in @chartkitdev/mcp.
 */

import { validate } from "@chartkitdev/core/validate";
import { validatePhase4 } from "@chartkitdev/core/validate/phase4";
import { parseSpec, PHASE4, readFrame, repairSpec } from "./draw.ts";

const PROTOCOL = "2025-03-26";
const SUPPORTED = new Set(["2024-11-05", "2025-03-26", "2025-06-18"]);
const MAX_BODY = 1_000_000;

const RENDER_TOOL = {
  name: "render_chart",
  description:
    "Render a ChartKit spec on this Cloud service. Returns the image URL plus repairs, warnings, and errors. Omit format, or pass svg. SVG is the default: it skips the resvg pass and stays sharp when attached in chat. Pass png only when the host cannot display SVG, such as email, a GitHub README image, or some Slack clients. When format is png, set scale to 2 or higher for HiDPI. The chart background defaults to #ffffff so Soft labels stay readable on a dark lightbox. Pass background to override that plate. Use theme midnight, or a dark background with a dark theme, when the host is dark. Pass background transparent to keep the plot clear. Free renders include a chartkit.dev mark. Pass key, or send Authorization: Bearer, to remove it. The key is not part of the image URL.",
  inputSchema: {
    type: "object",
    properties: {
      spec: { description: "ChartKit spec object or JSON string." },
      format: {
        type: "string",
        enum: ["svg", "png"],
        default: "svg",
        description:
          "Image format. Omit this or pass svg. SVG is the default and the format to attach in chat. Pass png only when the host cannot display SVG (email, a GitHub README image, some Slack clients).",
      },
      w: { type: "number" },
      h: { type: "number" },
      scale: {
        type: "number",
        description: "PNG zoom from 1 to 4. Prefer 2 or higher when format is png so the raster stays sharp on HiDPI. Ignored for svg.",
      },
      theme: {
        type: "string",
        description: 'Preset name such as "soft" or "midnight". midnight is an opaque dark plate with light text. Use it when the host is dark.',
      },
      background: {
        type: "string",
        description:
          "Chart background CSS color. Hex, rgb(), hsl(), oklch(), or transparent. Omit for #ffffff. This wins over the Soft transparent plot and over theme.tokens.background. Pass transparent to keep the plot clear. Named colors such as white are rejected.",
      },
      key: { type: "string", description: "Sent as Authorization: Bearer. Omitted from the image URL." },
    },
    required: ["spec"],
    additionalProperties: false,
  },
} as const;

const SPEC_INPUT = { description: "ChartKit spec object or JSON string." } as const;

const VALIDATE_TOOL = {
  name: "validate_chart",
  description:
    "Check a ChartKit spec without drawing it or changing it. Returns ok plus errors and warnings, each with a CK code, a JSON path, a message, a hint, and a fix patch when one is safe. Warnings do not make ok false. Use this to explain what is wrong. Use repair_chart to get a fixed spec, or render_chart to fix and draw in one call.",
  inputSchema: {
    type: "object",
    properties: {
      spec: SPEC_INPUT,
      data: { description: "Optional rows that replace spec.data for the data-aware checks. The spec is not changed." },
    },
    required: ["spec"],
    additionalProperties: false,
  },
} as const;

const REPAIR_TOOL = {
  name: "repair_chart",
  description:
    "Apply the validator's safe JSON Patch fixes to a ChartKit spec and validate the result. Draws nothing. Returns ok, the repaired spec, the patches that were applied, and any errors that are left. Nothing is invented beyond those fixes, so ok can still be false. render_chart runs the same repair before it draws. w, h, and theme are written into the spec first, the way render_chart applies them.",
  inputSchema: {
    type: "object",
    properties: {
      spec: SPEC_INPUT,
      w: { type: "number" },
      h: { type: "number" },
      theme: { type: "string", description: 'Preset name such as "soft" or "midnight".' },
    },
    required: ["spec"],
    additionalProperties: false,
  },
} as const;

const SHARE_TOOL = {
  name: "share_chart",
  description:
    "Store a ChartKit spec on this Cloud service and return links to it. Use this when someone asks for a link to post or send: shareUrl is a web page (/s/<id>) that X, Slack, LinkedIn, and iMessage unfurl as a large image card. Returns id, shareUrl, svgUrl, pngUrl, cardUrl (the 1200x628 card image), the stored spec, and the repairs, warnings, and errors. This is the same call as POST /charts. The spec is repaired first and the repaired spec is what is stored. A spec that repair cannot fix returns its errors with isError true, and nothing is stored. The same spec returns the same id. Without a key the chart carries a chartkit.dev mark and is kept for 365 days; each visit to shareUrl after 30 days starts another 365. Pass key, or send Authorization: Bearer, to store it without the mark and without an expiry. The key is not part of any returned URL. w, h, theme, and background are written into the stored spec. Anyone with a link can open it, so do not share data that must stay private. To get an image without storing anything, use render_chart.",
  inputSchema: {
    type: "object",
    properties: {
      spec: { description: "ChartKit spec object or JSON string." },
      w: { type: "number", description: "Width in pixels, up to 4096. Written to size.width in the stored spec. Omit to keep the spec's own size." },
      h: { type: "number", description: "Height in pixels, up to 4096. Written to size.height in the stored spec. Omit to keep the spec's own size." },
      scale: { type: "number", description: "PNG zoom from 1 to 4, carried on pngUrl as ?scale=. The share page, the card, and svgUrl ignore it." },
      theme: {
        type: "string",
        description: 'Preset name such as "soft" or "midnight". Written to the stored spec. midnight is an opaque dark plate with light text.',
      },
      background: {
        type: "string",
        description:
          "Chart background CSS color. Hex, rgb(), hsl(), oklch(), or transparent. Omit for #ffffff. Written to theme.tokens.background in the stored spec. Named colors such as white are rejected.",
      },
      key: { type: "string", description: "Sent as Authorization: Bearer. Removes the mark and the expiry. Omitted from every returned URL." },
    },
    required: ["spec"],
    additionalProperties: false,
  },
} as const;

const PUBLISH_RACE_TOOL = {
  name: "publish_race",
  description:
    "Save a line chart race as a permanent public page at /r/<id>. The page plays the race, shows the title, subtitle, data sources, and the full table with CSV and JSON downloads, and has a Remix button. Pages never change: the same input returns the same id, and any edit gets a new id. Returns id, url, markdownUrl, csvUrl, jsonUrl, imageUrl (1200x628 end frame), and remixUrl. spec is createLineRace options from @chartkitdev/core/race (title required; subtitle, unit, x, series, duration, scale, digits optional). data is wide rows or a CSV whose first column is the date. sources needs at least one { name, url, asOf: YYYY-MM-DD }, plus optional notes. Pass remixedFrom with the parent id when this is a remix.",
  inputSchema: {
    type: "object",
    properties: {
      spec: { type: "object", description: "Line race options: { title, subtitle?, unit?, x?, series?, duration?, scale?, digits? }. spec.data is used when data is omitted." },
      data: { description: "Wide rows ([{ month: '2024-01', A: 1, B: 2 }, ...]) or a CSV string. First column is the date." },
      sources: {
        type: "array",
        minItems: 1,
        items: {
          type: "object",
          properties: {
            name: { type: "string" },
            url: { type: "string", description: "http or https." },
            asOf: { type: "string", description: "Date the data was pulled, YYYY-MM-DD." },
            notes: { type: "string", description: "How the data was cleaned, or caveats." },
          },
          required: ["name", "url", "asOf"],
          additionalProperties: false,
        },
      },
      notes: { type: "string", description: "Sanitizing or caveat notes for the whole page." },
      remixedFrom: { type: "string", description: "Id of the /r/<id> page this remixes." },
    },
    required: ["spec", "sources"],
    additionalProperties: false,
  },
} as const;

const TOOLS = [RENDER_TOOL, SHARE_TOOL, VALIDATE_TOOL, REPAIR_TOOL, PUBLISH_RACE_TOOL];
const TOOL_NAMES = TOOLS.map((tool) => tool.name).join(", ");

type JsonRpcId = string | number | null;

interface ToolCall {
  headers?: HeadersInit;
  body: string;
}

/** Tools that forward { spec, ...fields } and a key to an HTTP route's handler. */
const FORWARDED = {
  render_chart: { handler: "render", fields: ["format", "w", "h", "scale", "theme", "background"] },
  share_chart: { handler: "share", fields: ["w", "h", "scale", "theme", "background"] },
} as const;

export interface McpHandlers {
  /** POST /render */
  render: (call: ToolCall) => Promise<Response>;
  /** POST /charts */
  share: (call: ToolCall) => Promise<Response>;
  publishRace: (call: ToolCall) => Promise<Response>;
}

export interface McpOptions {
  /** True when serving locally via Node CLI; rejects cross-origin browser requests. */
  local?: boolean;
}

export function isLoopbackHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  return lower === "localhost" || lower === "127.0.0.1" || lower === "::1" || lower === "[::1]";
}

export function isAllowedLocalOrigin(origin: string): boolean {
  try {
    const parsed = new URL(origin);
    return (parsed.protocol === "http:" || parsed.protocol === "https:") && isLoopbackHost(parsed.hostname);
  } catch {
    return false;
  }
}

export async function handleMcp(request: Request, handlers: McpHandlers, options: McpOptions = {}): Promise<Response> {
  const local = Boolean(options.local) || isLoopbackHost(new URL(request.url).hostname);
  const origin = request.headers.get("origin");
  if (local && origin && !isAllowedLocalOrigin(origin)) {
    return reply(request, 403, rpcError(null, -32600, "Cross-origin requests to local /mcp are forbidden."), true, false);
  }
  if (request.method === "GET" || request.method === "DELETE") {
    return reply(request, 405, rpcError(null, -32600, "POST a single JSON-RPC message to /mcp. This server is stateless and does not open an SSE stream."), local);
  }
  if (request.method !== "POST") {
    return reply(request, 405, rpcError(null, -32600, "POST a single JSON-RPC message to /mcp."), local);
  }
  const type = request.headers.get("content-type") ?? "";
  if (!type.toLowerCase().includes("application/json")) {
    return reply(request, 415, rpcError(null, -32700, "Content-Type must be application/json."), local);
  }
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY) {
    return reply(request, 413, rpcError(null, -32600, "Request body is over 1 MB."), local);
  }
  const raw = await request.text();
  if (raw.length > MAX_BODY || Buffer.byteLength(raw, "utf8") > MAX_BODY) {
    return reply(request, 413, rpcError(null, -32600, "Request body is over 1 MB."), local);
  }
  let message: unknown;
  try {
    message = JSON.parse(raw) as unknown;
  } catch {
    return reply(request, 400, rpcError(null, -32700, "Body is not JSON."), local);
  }
  if (Array.isArray(message)) {
    return reply(request, 400, rpcError(null, -32600, "JSON-RPC batches are not supported."), local);
  }
  if (!isRecord(message) || message.jsonrpc !== "2.0" || typeof message.method !== "string") {
    return reply(request, 400, rpcError(null, -32600, "Expected a JSON-RPC 2.0 request."), local);
  }
  const method = message.method;
  const id = message.id;
  const hasId = "id" in message && id !== undefined;
  if (!hasId) return empty(request, 202, local);
  if (typeof id !== "string" && typeof id !== "number" && id !== null) {
    return reply(request, 400, rpcError(null, -32600, "id must be a string, number, or null."), local);
  }
  try {
    if (method === "initialize") return reply(request, 200, { jsonrpc: "2.0", id, result: initializeResult(message.params) }, local);
    if (method === "ping") return reply(request, 200, { jsonrpc: "2.0", id, result: {} }, local);
    if (method === "tools/list") return reply(request, 200, { jsonrpc: "2.0", id, result: { tools: TOOLS } }, local);
    if (method === "tools/call") return reply(request, 200, await callTool(id, message.params, request, handlers), local);
    return reply(request, 200, rpcError(id, -32601, `Unknown method ${method}.`), local);
  } catch (error) {
    console.error("[chartkit-cloud] mcp error", error);
    return reply(request, 200, rpcError(id, -32603, "Internal error."), local);
  }
}

function initializeResult(params: unknown): { protocolVersion: string; capabilities: { tools: Record<string, never> }; serverInfo: { name: string; version: string } } {
  const requested = isRecord(params) && typeof params.protocolVersion === "string" ? params.protocolVersion : "";
  return {
    protocolVersion: SUPPORTED.has(requested) ? requested : PROTOCOL,
    capabilities: { tools: {} },
    serverInfo: { name: "chartkit-cloud", version: "0.0.0" },
  };
}

async function callTool(id: JsonRpcId, params: unknown, request: Request, handlers: McpHandlers): Promise<unknown> {
  if (!isRecord(params)) return toolError(id, `tools/call expects { name, arguments }. The tools are ${TOOL_NAMES}.`);
  const name = params.name;
  if (name === "validate_chart" || name === "repair_chart") return checkTool(id, name, params.arguments);
  if (name === "publish_race") {
    const args = isRecord(params.arguments) ? params.arguments : null;
    if (!args) return toolError(id, "publish_race expects { spec, data, sources }.");
    const response = await handlers.publishRace({ headers: { "content-type": "application/json" }, body: JSON.stringify(args) });
    return toolResult(id, response, "Publish");
  }
  if (name !== "render_chart" && name !== "share_chart") return toolError(id, `Unknown tool. The tools are ${TOOL_NAMES}.`);
  const target = FORWARDED[name];
  const args = isRecord(params.arguments) ? params.arguments : null;
  if (!args || !("spec" in args)) return toolError(id, `${name} expects { spec }.`);
  const body: Record<string, unknown> = { spec: args.spec };
  for (const field of target.fields) {
    const value = args[field];
    if (typeof value === "string" || typeof value === "number") body[field] = value;
  }
  const header = request.headers.get("authorization") ?? "";
  const key = typeof args.key === "string" ? args.key.trim() : "";
  const authorization = header || (key ? `Bearer ${key}` : "");
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (authorization) headers.authorization = authorization;
  const response = await handlers[target.handler]({ headers, body: JSON.stringify(body) });
  return toolResult(id, response, name === "share_chart" ? "share_chart" : "Render");
}

async function toolResult(id: JsonRpcId, response: Response, label: string): Promise<unknown> {
  let payload: unknown;
  try {
    payload = (await response.json()) as unknown;
  } catch {
    return toolError(id, `${label} returned HTTP ${response.status} with a body that is not JSON.`);
  }
  const failed = !response.ok || (isRecord(payload) && payload.ok === false);
  return {
    jsonrpc: "2.0",
    id,
    result: {
      content: [{ type: "text", text: JSON.stringify(payload) }],
      isError: failed,
    },
  };
}

function checkTool(id: JsonRpcId, name: "validate_chart" | "repair_chart", raw: unknown): unknown {
  const args = isRecord(raw) ? raw : null;
  if (!args || !("spec" in args)) return toolError(id, `${name} expects { spec }.`);
  const spec = typeof args.spec === "string" ? parseSpec(args.spec) : args.spec;
  if (spec instanceof Error) return toolError(id, `spec is not JSON: ${spec.message}`);
  if (name === "validate_chart") {
    const type = isRecord(spec) && typeof spec.type === "string" ? spec.type : "";
    const result = PHASE4.has(type) ? validatePhase4(spec, args.data) : validate(spec, args.data);
    const payload = { ok: result.ok, errors: result.errors, warnings: result.warnings, diagnostics: result.diagnostics };
    return { jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(payload) }], isError: false } };
  }
  const source = new URLSearchParams();
  for (const key of ["w", "h", "theme"] as const) {
    const value = args[key];
    if (typeof value === "string" || typeof value === "number") source.set(key, String(value));
  }
  const frame = readFrame(source);
  if (typeof frame === "string") return toolError(id, frame);
  const result = repairSpec(spec, frame);
  const payload = {
    ok: result.ok,
    spec: result.spec,
    applied: result.applied,
    errors: result.errors,
    warnings: result.warnings,
    diagnostics: result.diagnostics,
  };
  return { jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(payload) }], isError: !result.ok } };
}

function toolError(id: JsonRpcId, message: string): unknown {
  return {
    jsonrpc: "2.0",
    id,
    result: {
      content: [{ type: "text", text: message }],
      isError: true,
    },
  };
}

function rpcError(id: JsonRpcId, code: number, message: string): unknown {
  return { jsonrpc: "2.0", id, error: { code, message } };
}

function reply(request: Request, status: number, payload: unknown, local = false, allowCors = true): Response {
  const headers = corsHeaders(request, local, allowCors);
  const accept = request.headers.get("accept") ?? "";
  const json = !accept || accept.includes("application/json") || accept.includes("*/*");
  if (!json && accept.includes("text/event-stream")) {
    headers.set("content-type", "text/event-stream; charset=utf-8");
    headers.set("cache-control", "no-store");
    return new Response(`event: message\ndata: ${JSON.stringify(payload)}\n\n`, { status, headers });
  }
  headers.set("content-type", "application/json; charset=utf-8");
  headers.set("cache-control", "no-store");
  return new Response(JSON.stringify(payload), { status, headers });
}

function empty(request: Request, status: number, local = false): Response {
  const headers = corsHeaders(request, local, true);
  headers.set("cache-control", "no-store");
  return new Response(null, { status, headers });
}

function corsHeaders(request: Request, local: boolean, allowCors: boolean): Headers {
  const headers = new Headers();
  if (allowCors) {
    if (local) {
      const origin = request.headers.get("origin");
      if (origin && isAllowedLocalOrigin(origin)) {
        headers.set("access-control-allow-origin", origin);
        headers.set("vary", "Origin");
      }
    } else {
      headers.set("access-control-allow-origin", "*");
    }
    headers.set("access-control-allow-methods", "GET, POST, OPTIONS");
    headers.set("access-control-allow-headers", "authorization, content-type, accept, mcp-protocol-version");
    headers.set("access-control-expose-headers", "ETag, X-ChartKit-Repairs, X-ChartKit-Warnings, X-ChartKit-Errors, X-ChartKit-Ok, X-ChartKit-Repair-Patch, X-ChartKit-Watermark, X-ChartKit-Cache, X-ChartKit-Key, X-RateLimit-Limit, X-RateLimit-Remaining, Retry-After");
  }
  headers.set("x-content-type-options", "nosniff");
  return headers;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
