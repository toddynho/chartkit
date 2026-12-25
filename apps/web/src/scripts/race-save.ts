/**
 * Save and remix helpers for /race. Pure, so they run under node --test.
 * Remix reads <cloud>/r/<id>.json. Save posts to <cloud>/api/races.
 */

export interface SavedSource {
  name: string;
  url: string;
  asOf: string;
  notes?: string;
}

export interface SavedRaceJson {
  id: string;
  url: string;
  spec: Record<string, unknown> & { title: string; subtitle?: string; unit?: string; duration?: number; x?: string; series?: Array<{ name: string; field?: string; color?: string; icon?: string }> };
  data: Array<Record<string, string | number | null>>;
  sources: SavedSource[];
  notes?: string;
  remixedFrom?: string;
}

const RACE_ID = /^[A-Za-z0-9_-]{12}$/;

const LOCAL = ["localhost", "127.0.0.1", "[::1]"];

/** The page's ?cloud= is only honored for the default origin, or for a local server when this page is local too. */
export function remixCloud(requested: string | null, fallback: string, pageHost = ""): string {
  if (!requested) return fallback;
  try {
    const url = new URL(requested);
    if (url.protocol !== "http:" && url.protocol !== "https:") return fallback;
    if (url.origin === new URL(fallback).origin) return url.origin;
    if (LOCAL.includes(url.hostname) && LOCAL.includes(pageHost)) return url.origin;
  } catch {
    return fallback;
  }
  return fallback;
}

/** Validates a saved race URL uses http:/https: and matches the expected cloud origin. */
export function safeCloudUrl(value: string, cloudOrigin: string): string | null {
  try {
    const url = new URL(value);
    const expected = new URL(cloudOrigin);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (expected.protocol !== "http:" && expected.protocol !== "https:") return null;
    if (url.origin !== expected.origin) return null;
    return url.href;
  } catch {
    return null;
  }
}

export function remixId(value: string | null): string | null {
  return value && RACE_ID.test(value) ? value : null;
}

function csvCell(value: string): string {
  return /[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

/**
 * CSV in the saved column order: the x field, then each series.
 * Headers are series names, so a renamed field keeps its name in the /race editor.
 */
export function savedCsv(saved: Pick<SavedRaceJson, "spec" | "data">): string {
  const first = saved.data[0] ?? {};
  const x = saved.spec.x || Object.keys(first)[0] || "x";
  const series = saved.spec.series?.length
    ? saved.spec.series.map((item) => ({ name: item.name, field: item.field ?? item.name }))
    : Object.keys(first).filter((key) => key !== x).map((key) => ({ name: key, field: key }));
  const lines = [[x, ...series.map((item) => item.name)].map(csvCell).join(",")];
  for (const row of saved.data) {
    const cells = [row[x], ...series.map((item) => row[item.field])];
    lines.push(cells.map((value) => csvCell(value == null ? "" : String(value))).join(","));
  }
  return `${lines.join("\n")}\n`;
}

/** Spec keys the /race form has no control for. A remix keeps them under the form's values. */
const CARRIED = ["scale", "digits", "connectNulls", "background", "fontFamily", "fps"] as const;

export function remixExtras(spec: SavedRaceJson["spec"]): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const key of CARRIED) if (spec[key] !== undefined) out[key] = spec[key];
  return out;
}

/** Puts the parent's series icons back on series the editor rebuilt by name. */
export function withParentIcons<T extends { name: string; icon?: string }>(series: T[], parent: SavedRaceJson["spec"]["series"]): T[] {
  if (!parent?.length) return series;
  return series.map((item) => {
    const icon = parent.find((p) => p.name === item.name)?.icon;
    return icon && !item.icon ? { ...item, icon } : item;
  });
}

export interface SaveForm {
  sources: SavedSource[];
  notes: string;
  remixedFrom: string | null;
}

/** Body for POST /api/races. The options carry their rows; they go out as data. */
export function saveBody(options: { data: unknown[] } & Record<string, unknown>, form: SaveForm): Record<string, unknown> {
  const { data, width: _w, height: _h, ...spec } = options;
  const body: Record<string, unknown> = { spec, data, sources: form.sources.map(trimSource) };
  if (form.notes.trim()) body.notes = form.notes.trim();
  if (form.remixedFrom) body.remixedFrom = form.remixedFrom;
  return body;
}

function trimSource(source: SavedSource): SavedSource {
  const out: SavedSource = { name: source.name.trim(), url: source.url.trim(), asOf: source.asOf.trim() };
  if (source.notes?.trim()) out.notes = source.notes.trim();
  return out;
}

/** The same rule the server applies, checked before the request so the form can say what is missing. */
export function missingSourceFields(sources: SavedSource[]): string[] {
  if (sources.length === 0) return ["a source"];
  const missing: string[] = [];
  sources.forEach((source, index) => {
    const label = sources.length > 1 ? ` (source ${index + 1})` : "";
    if (!source.name.trim()) missing.push(`source name${label}`);
    if (!/^https?:\/\/\S+$/.test(source.url.trim())) missing.push(`source URL${label}`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(source.asOf.trim())) missing.push(`data as-of date${label}`);
  });
  return missing;
}

const RACE_FORMAT_HINT = "The first column is the date (YYYY-MM or YYYY-MM-DD). Each other column is a line.";
const RACE_SAMPLE_HINT = "The sample is shaped like a lab-mentions promo. The numbers are illustrative, not a measurement.";
const RACE_ICON_HINT = "Tip icons are monograms. A series icon can be a base64 data:image URL.";

/** The note under the race data box. The sample caveat shows only while the box holds the sample. */
export function raceDataHint(text: string, sampleCsv: string): string {
  const same = text.replace(/\r\n?/g, "\n").trim() === sampleCsv.replace(/\r\n?/g, "\n").trim();
  return [RACE_FORMAT_HINT, same ? RACE_SAMPLE_HINT : "", RACE_ICON_HINT].filter(Boolean).join(" ");
}
