import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createApp, type CloudApp } from "./app.ts";

export const MAX_BODY = 1_000_000;

export class BodyTooLargeError extends Error {
  constructor() {
    super("Request body is over 1 MB.");
    this.name = "BodyTooLargeError";
  }
}

export function createNodeHandler(app: CloudApp = createApp({ local: true }), port = Number(process.env.PORT || 8787)) {
  return async (req: IncomingMessage, res: ServerResponse): Promise<void> => {
    try {
      const request = await toRequest(req, port);
      const response = await app.handle(request, { remoteAddress: req.socket?.remoteAddress ?? undefined });
      await writeResponse(res, response);
    } catch (error) {
      if (error instanceof BodyTooLargeError) {
        res.statusCode = 413;
        res.setHeader("content-type", "application/json; charset=utf-8");
        res.setHeader("cache-control", "no-store");
        res.end(JSON.stringify({ ok: false, error: error.message }));
        return;
      }
      console.error("[chartkit-cloud] node error", error);
      res.statusCode = 500;
      res.setHeader("content-type", "application/json; charset=utf-8");
      res.setHeader("cache-control", "no-store");
      res.end(JSON.stringify({ ok: false, error: "Internal server error." }));
    }
  };
}

export async function toRequest(req: IncomingMessage, port = Number(process.env.PORT || 8787)): Promise<Request> {
  const host = req.headers.host || `127.0.0.1:${port}`;
  const url = `http://${host}${req.url || "/"}`;
  const method = req.method || "GET";
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (value === undefined) continue;
    headers.set(key, Array.isArray(value) ? value.join(", ") : value);
  }
  if (method === "GET" || method === "HEAD") {
    return new Request(url, { method, headers });
  }
  const declared = Number(req.headers["content-length"]);
  if (Number.isFinite(declared) && declared > MAX_BODY) {
    throw new BodyTooLargeError();
  }
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buf.length;
    if (total > MAX_BODY) {
      throw new BodyTooLargeError();
    }
    chunks.push(buf);
  }
  const body = Buffer.concat(chunks);
  return new Request(url, { method, headers, body });
}

async function writeResponse(res: ServerResponse, response: Response): Promise<void> {
  res.statusCode = response.status;
  response.headers.forEach((value, key) => {
    res.setHeader(key, value);
  });
  res.end(Buffer.from(await response.arrayBuffer()));
}

function isMain(): boolean {
  const entry = process.argv[1];
  if (!entry) return false;
  return pathToFileURL(resolve(entry)).href === import.meta.url;
}

if (isMain()) {
  const port = Number(process.env.PORT || 8787);
  const server = createServer(createNodeHandler(createApp({ local: true }), port));
  server.listen(port, "127.0.0.1", () => {
    process.stdout.write(`ChartKit Cloud listening on http://127.0.0.1:${port}\n`);
  });
}
