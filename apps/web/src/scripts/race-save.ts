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

/** The page's ?cloud= is only honored for the default origin or a local dev server. */
export function remixCloud(requested: string | null, fallback: string): string {
  if (!requested) return fallback;
  try {
    const url = new URL(requested);
    if (url.origin === new URL(fallback).origin) return url.origin;
    if (["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) return url.origin;
  } catch {
    return fallback;
  }
  return fallback;
}

export function remixId(value: string | null): string | null {
  return value && RACE_ID.test(value) ? value : null;
}

function csvCell(value: string): string {
  return /[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

/** CSV in the saved column order: the x field, then each series field. */
export function savedCsv(saved: Pick<SavedRaceJson, "spec" | "data">): string {
  const first = saved.data[0] ?? {};
  const x = saved.spec.x || Object.keys(first)[0] || "x";
  const fields = saved.spec.series?.length ? saved.spec.series.map((series) => series.field ?? series.name) : Object.keys(first).filter((key) => key !== x);
  const columns = [x, ...fields];
  const lines = [columns.map(csvCell).join(",")];
  for (const row of saved.data) lines.push(columns.map((column) => csvCell(row[column] == null ? "" : String(row[column]))).join(","));
  return `${lines.join("\n")}\n`;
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
