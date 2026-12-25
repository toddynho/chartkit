/**
 * Saved line-race pages: /r/<id>.
 *
 * A saved race is immutable. The id is a hash of everything on the page (options, rows, sources,
 * notes, and the parent id), so the same POST twice returns the same page, and a remix or an edit
 * always gets a new id. Rows are stored under ck:race:<id> with no TTL, apart from the chart rows.
 */
import { createHash } from "node:crypto";
import { createLineRace } from "../../../packages/core/src/race.ts";
import { csvEscape, lineRaceFromCsv, type LineRaceOptions, type LineRaceSeries } from "../../../packages/core/src/race-data.ts";
import { canonical } from "./charts.ts";
import { MAX_ROWS } from "./draw.ts";
import { backendFromEnv, type KvBackend, type StoreBindings } from "./keys.ts";

export const RACE_ID = /^[A-Za-z0-9_-]{12}$/;
const MAX_SERIES = 40;
const MAX_SOURCES = 12;
const MAX_TEXT = 300;
const MAX_NOTES = 4000;
const MAX_FONT_FAMILY = 80;
const MAX_ICON_LENGTH = 200_000;
const MAX_ICON_SIDE = 256;
const INVALID_FONT_FAMILY = /[<>"';{}()\\:$&\r\n\x00-\x1f\x7f]/;

export interface RaceSource {
  name: string;
  url: string;
  /** ISO date, YYYY-MM-DD. */
  asOf: string;
  notes?: string;
}

export interface SavedRace {
  v: 1;
  id: string;
  options: LineRaceOptions;
  sources: RaceSource[];
  /** Sanitizing or caveat notes for the whole page. */
  notes?: string;
  /** Id of the page this one was remixed from. */
  remixedFrom?: string;
  /** ISO time of the first save. Not part of the id. */
  createdAt: string;
}

export interface RaceInput {
  options: LineRaceOptions;
  sources: RaceSource[];
  notes?: string;
  remixedFrom?: string;
}

export interface RaceStore {
  /** Writes once. A second put with the same content returns the first row unchanged. */
  put(input: RaceInput, now?: Date): Promise<{ race: SavedRace; created: boolean }>;
  get(id: string): Promise<SavedRace | null>;
}

export type Checked = { ok: true; input: RaceInput } | { ok: false; status: number; errors: string[] };

/**
 * Read a POST /api/races body: { spec, data?, sources, notes?, remixedFrom? }.
 * `data` is wide rows or a CSV string, and wins over spec.data.
 */
export function checkRaceBody(body: unknown): Checked {
  if (!isRecord(body)) return fail(400, "POST /api/races expects { spec, data, sources }.");
  const errors: string[] = [];
  const rawSpec = typeof body.spec === "string" ? parseJson(body.spec) : body.spec;
  if (!isRecord(rawSpec)) return fail(400, "spec must be a line race options object (createLineRace from @chartkitdev/core/race).");

  let options: LineRaceOptions;
  try {
    options = readOptions(rawSpec, body.data);
  } catch (error) {
    return fail(422, `spec: ${message(error)}`);
  }
  if (options.data.length > MAX_ROWS) errors.push(`data has ${options.data.length} rows. The limit is ${MAX_ROWS}.`);
  if ((options.series?.length ?? 0) > MAX_SERIES) errors.push(`spec has ${options.series?.length} series. The limit is ${MAX_SERIES}.`);
  if (errors.length === 0) {
    try {
      const race = createLineRace(options);
      race.frame(1);
    } catch (error) {
      errors.push(`spec: ${message(error)}`);
    }
  }

  const sources = readSources(body.sources, errors);
  const notes = optionalText(body.notes, "notes", MAX_NOTES, errors);
  let remixedFrom: string | undefined;
  if (body.remixedFrom !== undefined && body.remixedFrom !== null && body.remixedFrom !== "") {
    if (typeof body.remixedFrom !== "string" || !RACE_ID.test(body.remixedFrom)) errors.push("remixedFrom must be a race id from /r/<id>.");
    else remixedFrom = body.remixedFrom;
  }
  if (errors.length > 0) return { ok: false, status: 422, errors };
  const input: RaceInput = { options, sources };
  if (notes) input.notes = notes;
  if (remixedFrom) input.remixedFrom = remixedFrom;
  return { ok: true, input };
}

export function raceId(input: RaceInput): string {
  return createHash("sha256").update(canonical({ race: 1, ...input })).digest("base64url").slice(0, 12);
}

export function memoryRaces(): RaceStore {
  const rows = new Map<string, string>();
  return backendRaces({
    async get(key) {
      return rows.get(key) ?? null;
    },
    async set(key, value) {
      rows.set(key, value);
    },
  } as KvBackend);
}

export function backendRaces(backend: KvBackend): RaceStore {
  return {
    async put(input, now = new Date()) {
      const id = raceId(input);
      const existing = await backend.get(`ck:race:${id}`);
      const previous = existing ? decodeRace(existing) : null;
      if (previous) return { race: previous, created: false };
      const race: SavedRace = { v: 1, id, ...input, createdAt: now.toISOString() };
      await backend.set(`ck:race:${id}`, JSON.stringify(race));
      return { race, created: true };
    },
    async get(id) {
      if (!RACE_ID.test(id)) return null;
      const value = await backend.get(`ck:race:${id}`);
      return value ? decodeRace(value) : null;
    },
  };
}

/** Same store as keys and charts: the CHARTKIT_KV binding, then REST, then memory. */
export function raceStoreFromEnv(env: NodeJS.ProcessEnv = process.env, bindings: StoreBindings = {}): RaceStore {
  const backend = backendFromEnv(env, bindings, "race store");
  return backend ? backendRaces(backend) : memoryRaces();
}

/** Columns in the order the page shows them: the x field, then each series field. */
export function raceColumns(options: LineRaceOptions): string[] {
  const x = options.x || Object.keys(options.data[0] ?? {})[0] || "x";
  const fields = options.series?.length ? options.series.map((series) => series.field ?? series.name) : Object.keys(options.data[0] ?? {}).filter((key) => key !== x);
  return [x, ...fields];
}

export function raceCsv(options: LineRaceOptions): string {
  const columns = raceColumns(options);
  const lines = [columns.map(csvEscape).join(",")];
  for (const row of options.data) {
    lines.push(columns.map((column) => csvEscape(cellText(row[column]))).join(","));
  }
  return `${lines.join("\n")}\n`;
}

export function cellText(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return "";
  return String(value);
}

/** The options a remix starts from, without the rows. */
export function specWithoutData(options: LineRaceOptions): Omit<LineRaceOptions, "data"> {
  const { data: _data, ...rest } = options;
  return rest;
}

const OPTION_KEYS = ["title", "subtitle", "unit", "x", "scale", "width", "height", "duration", "fps", "digits", "connectNulls", "background", "fontFamily"] as const;

function readOptions(spec: Record<string, unknown>, data: unknown): LineRaceOptions {
  const picked: Record<string, unknown> = {};
  for (const key of OPTION_KEYS) if (spec[key] !== undefined) picked[key] = spec[key];
  if (typeof picked.title !== "string" || !picked.title.trim()) throw new Error("title is required.");
  for (const key of ["title", "subtitle", "unit", "x", "background", "fontFamily"] as const) {
    if (picked[key] !== undefined && typeof picked[key] !== "string") throw new Error(`${key} must be a string.`);
    if (typeof picked[key] === "string" && (picked[key] as string).length > MAX_TEXT) throw new Error(`${key} is over ${MAX_TEXT} characters.`);
  }
  if (typeof picked.fontFamily === "string") {
    const family = picked.fontFamily.trim();
    if (family.length > MAX_FONT_FAMILY) throw new Error(`fontFamily is over ${MAX_FONT_FAMILY} characters.`);
    if (INVALID_FONT_FAMILY.test(family)) throw new Error("fontFamily contains invalid characters.");
    picked.fontFamily = family;
  }
  for (const key of ["width", "height", "duration", "fps", "digits"] as const) {
    if (picked[key] !== undefined && (typeof picked[key] !== "number" || !Number.isFinite(picked[key]))) throw new Error(`${key} must be a number.`);
  }
  if (picked.scale !== undefined && picked.scale !== "expand" && picked.scale !== "follow") throw new Error('scale must be "expand" or "follow".');
  if (picked.connectNulls !== undefined && typeof picked.connectNulls !== "boolean") throw new Error("connectNulls must be true or false.");
  const series = spec.series === undefined ? undefined : readSeries(spec.series);
  const source = data ?? spec.data;
  if (typeof source === "string") {
    const parsed = lineRaceFromCsv(source, { ...(picked as Partial<LineRaceOptions>), series });
    return clean({ ...(picked as Partial<LineRaceOptions>), x: parsed.x, data: parsed.data, series: parsed.series, title: picked.title as string });
  }
  if (!Array.isArray(source)) throw new Error("data must be an array of rows or a CSV string.");
  if (source.length < 2) throw new Error("A line race needs at least two rows.");
  const rows = source.map((row, index) => readRow(row, index));
  // Rows go through the same CSV reader as a CSV upload, so the stored rows are exactly what the
  // CSV download parses back to: every column kept, numeric strings as numbers, x as text.
  const csv = rowsToCsv(rows, typeof picked.x === "string" ? picked.x : undefined, series);
  return readOptions(spec, csv);
}

function rowsToCsv(rows: Array<Record<string, string | number | null>>, x: string | undefined, series: LineRaceSeries[] | undefined): string {
  const xField = x || Object.keys(rows[0] ?? {})[0] || "x";
  const seen = new Set<string>();
  const fields: string[] = [];
  if (series?.length) for (const item of series) fields.push(item.field ?? item.name);
  else
    for (const row of rows)
      for (const key of Object.keys(row)) {
        if (key === xField || seen.has(key)) continue;
        seen.add(key);
        fields.push(key);
      }
  const lines = [[xField, ...fields].map(csvEscape).join(",")];
  for (const row of rows) {
    const at = row[xField];
    const xText = typeof at === "number" && Math.abs(at) > 1e11 ? new Date(at).toISOString() : cellText(at);
    lines.push([xText, ...fields.map((field) => cellText(row[field]))].map(csvEscape).join(","));
  }
  return lines.join("\n");
}

function readSeries(value: unknown): LineRaceSeries[] {
  if (!Array.isArray(value)) throw new Error("series must be an array.");
  return value.map((item, index) => {
    if (!isRecord(item) || typeof item.name !== "string" || !item.name.trim()) throw new Error(`series[${index}] needs a name.`);
    const out: LineRaceSeries = { name: item.name.slice(0, MAX_TEXT) };
    if (typeof item.field === "string") out.field = item.field.slice(0, MAX_TEXT);
    if (typeof item.color === "string") out.color = item.color.slice(0, 32);
    if (item.icon !== undefined && item.icon !== null && item.icon !== "") {
      if (typeof item.icon !== "string") throw new Error(`series[${index}].icon must be a string.`);
      out.icon = validateRaceIcon(item.icon, index);
    }
    return out;
  });
}

function validateRaceIcon(raw: string, index: number): string {
  const plain = raw.trim();
  if (plain.length > 0 && plain.length <= 4 && !plain.includes(":") && !/[<>"]/.test(plain)) {
    return plain;
  }
  const trimmed = raw.trim().replace(/\s/g, "");
  if (!trimmed || trimmed.length > MAX_ICON_LENGTH) {
    throw new Error(`series[${index}].icon exceeds ${MAX_ICON_LENGTH} characters.`);
  }
  const match = /^data:image\/(png|jpeg|jpg|webp|gif);base64,([A-Za-z0-9+/=]+)$/i.exec(trimmed);
  if (!match) {
    throw new Error(`series[${index}].icon must be a base64 PNG, JPEG, WebP, or GIF data URL.`);
  }
  const format = match[1]!.toLowerCase();
  const bytes = Buffer.from(match[2]!, "base64");
  const size = rasterDimensions(format, bytes);
  if (!size || size.width < 1 || size.height < 1) {
    throw new Error(`series[${index}].icon is not a valid ${format.toUpperCase()} image.`);
  }
  if (size.width > MAX_ICON_SIDE || size.height > MAX_ICON_SIDE) {
    throw new Error(`series[${index}].icon dimensions ${size.width}x${size.height} exceed ${MAX_ICON_SIDE}x${MAX_ICON_SIDE}.`);
  }
  return trimmed;
}

function rasterDimensions(format: string, bytes: Buffer): { width: number; height: number } | null {
  if (format === "png") {
    if (
      bytes.length < 24 ||
      bytes[0] !== 0x89 ||
      bytes[1] !== 0x50 ||
      bytes[2] !== 0x4e ||
      bytes[3] !== 0x47 ||
      bytes[4] !== 0x0d ||
      bytes[5] !== 0x0a ||
      bytes[6] !== 0x1a ||
      bytes[7] !== 0x0a ||
      bytes[12] !== 0x49 ||
      bytes[13] !== 0x48 ||
      bytes[14] !== 0x44 ||
      bytes[15] !== 0x52
    ) {
      return null;
    }
    return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
  }
  if (format === "gif") {
    if (bytes.length < 10) return null;
    const header = bytes.subarray(0, 6).toString("ascii");
    if (header !== "GIF87a" && header !== "GIF89a") return null;
    return { width: bytes.readUInt16LE(6), height: bytes.readUInt16LE(8) };
  }
  if (format === "jpeg" || format === "jpg") {
    if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;
    let offset = 2;
    while (offset < bytes.length) {
      if (bytes[offset] !== 0xff) return null;
      while (offset < bytes.length && bytes[offset] === 0xff) offset += 1;
      if (offset >= bytes.length) return null;
      const marker = bytes[offset++]!;
      if (marker === 0xd9 || marker === 0xda) return null;
      if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) continue;
      if (offset + 2 > bytes.length) return null;
      const segLen = bytes.readUInt16BE(offset);
      if (segLen < 2 || offset + segLen > bytes.length) return null;
      const isSof = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
      if (isSof) {
        if (segLen < 7) return null;
        return { width: bytes.readUInt16BE(offset + 5), height: bytes.readUInt16BE(offset + 3) };
      }
      offset += segLen;
    }
    return null;
  }
  if (format === "webp") {
    if (bytes.length < 16) return null;
    if (bytes.subarray(0, 4).toString("ascii") !== "RIFF" || bytes.subarray(8, 12).toString("ascii") !== "WEBP") return null;
    const chunk = bytes.subarray(12, 16).toString("ascii");
    if (chunk === "VP8 ") {
      if (bytes.length < 30 || bytes[23] !== 0x9d || bytes[24] !== 0x01 || bytes[25] !== 0x2a) return null;
      return { width: bytes.readUInt16LE(26) & 0x3fff, height: bytes.readUInt16LE(28) & 0x3fff };
    }
    if (chunk === "VP8L") {
      if (bytes.length < 25 || bytes[20] !== 0x2f) return null;
      const bits = bytes.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    if (chunk === "VP8X") {
      if (bytes.length < 30) return null;
      const width = 1 + (bytes[24]! | (bytes[25]! << 8) | (bytes[26]! << 16));
      const height = 1 + (bytes[27]! | (bytes[28]! << 8) | (bytes[29]! << 16));
      return { width, height };
    }
    return null;
  }
  return null;
}

function readRow(row: unknown, index: number): Record<string, string | number | null> {
  if (!isRecord(row)) throw new Error(`data[${index}] must be an object.`);
  const out: Record<string, string | number | null> = {};
  for (const [key, value] of Object.entries(row)) {
    if (value === null || typeof value === "string" || (typeof value === "number" && Number.isFinite(value))) out[key] = value;
    else throw new Error(`data[${index}].${key} must be a number, a string, or null.`);
  }
  return out;
}

function clean(options: Partial<LineRaceOptions> & { title: string; data: LineRaceOptions["data"] }): LineRaceOptions {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(options)) if (value !== undefined && !(typeof value === "string" && value.trim() === "" && key !== "title")) out[key] = value;
  return out as unknown as LineRaceOptions;
}

function readSources(value: unknown, errors: string[]): RaceSource[] {
  if (!Array.isArray(value) || value.length === 0) {
    errors.push("sources: at least one source is required, each with name, url, and asOf (YYYY-MM-DD).");
    return [];
  }
  if (value.length > MAX_SOURCES) errors.push(`sources: the limit is ${MAX_SOURCES}.`);
  const out: RaceSource[] = [];
  value.slice(0, MAX_SOURCES).forEach((item, index) => {
    const at = `sources[${index}]`;
    if (!isRecord(item)) {
      errors.push(`${at} must be an object with name, url, and asOf.`);
      return;
    }
    const name = typeof item.name === "string" ? item.name.trim() : "";
    const url = typeof item.url === "string" ? item.url.trim() : "";
    const asOf = typeof item.asOf === "string" ? item.asOf.trim() : "";
    if (!name) errors.push(`${at}.name is required.`);
    else if (name.length > MAX_TEXT) errors.push(`${at}.name is over ${MAX_TEXT} characters.`);
    if (!url) errors.push(`${at}.url is required.`);
    else if (!httpUrl(url)) errors.push(`${at}.url must be an http or https URL.`);
    if (!asOf) errors.push(`${at}.asOf is required.`);
    else if (!isoDate(asOf)) errors.push(`${at}.asOf must be a date, YYYY-MM-DD.`);
    const notes = optionalText(item.notes, `${at}.notes`, MAX_NOTES, errors);
    const source: RaceSource = { name, url, asOf };
    if (notes) source.notes = notes;
    out.push(source);
  });
  return out;
}

function optionalText(value: unknown, field: string, limit: number, errors: string[]): string | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value !== "string") {
    errors.push(`${field} must be a string.`);
    return undefined;
  }
  const text = value.trim();
  if (text.length > limit) errors.push(`${field} is over ${limit} characters.`);
  return text || undefined;
}

function httpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return (url.protocol === "https:" || url.protocol === "http:") && Boolean(url.hostname);
  } catch {
    return false;
  }
}

function isoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function decodeRace(raw: string): SavedRace | null {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (isRecord(parsed) && parsed.v === 1 && typeof parsed.id === "string" && isRecord(parsed.options)) return parsed as unknown as SavedRace;
    return null;
  } catch {
    return null;
  }
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return null;
  }
}

function fail(status: number, error: string): Checked {
  return { ok: false, status, errors: [error] };
}

function message(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
