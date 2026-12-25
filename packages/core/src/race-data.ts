/**
 * Tabular input for a line chart race.
 * Wide rows: one date column, one numeric column per series.
 * The v1 chart spec does not grow a `race` key (`additionalProperties` is false,
 * and `render()` would still be a single settled frame). This options object is the API.
 */
import { inkContrast, labelInk } from "./ink.js";
import { softDark, softLight } from "./themes/soft-colors.js";

export interface LineRaceSeries {
  /** Column name. Defaults to `name`. */
  field?: string;
  name: string;
  color?: string;
  /** One or two letters, or a base64 `data:image/...` URL drawn at the tip label. */
  icon?: string;
}

export interface LineRaceOptions {
  title: string;
  subtitle?: string;
  /** Printed after each tip value, for example "episodes/mo". */
  unit?: string;
  /** Date column. Defaults to the first column. */
  x?: string;
  /**
   * `expand` keeps the y domain at the highest value revealed so far, so earlier
   * data stays squashed. `follow` sizes the domain to the values at the playhead.
   * Default `expand`.
   */
  scale?: "expand" | "follow";
  series?: LineRaceSeries[];
  data: Array<Record<string, string | number | null>>;
  width?: number;
  height?: number;
  /** Milliseconds from the first date to the last. Default 9000. */
  duration?: number;
  /** Hint for export. Default 30. */
  fps?: number;
  /** Whole digits shown on the tip. Default 0. */
  digits?: number;
  /** Draw across missing values. Default true. */
  connectNulls?: boolean;
  background?: string;
  fontFamily?: string;
}

const NAMED_COLORS: Record<string, string> = {
  openai: "#2D3A8C",
  google: "#C77A29",
  anthropic: "#3B824B",
  "hugging face": "#8A3E98",
  huggingface: "#8A3E98",
  xai: "#333333",
  mistral: "#C4A035",
  meta: "#4A90E2",
};

/** Exported frames need concrete colours even without a page's color-scheme. */
export const replayThemes = {
  light: {
    bg: "#ffffff",
    ink: "#1d1d1f",
    muted: "#6e6e73",
    grid: "rgba(0, 0, 0, 0.08)",
    leader: "rgba(0, 0, 0, 0.2)",
    series: softLight,
  },
  dark: {
    bg: "#1c1c1e",
    ink: "#f5f5f7",
    muted: "#a1a1a6",
    grid: "rgba(255, 255, 255, 0.11)",
    leader: "rgba(255, 255, 255, 0.24)",
    series: softDark,
  },
};

export function raceTheme(background?: string) {
  const bg = background?.trim();
  if (!bg || !/^#(?:[0-9a-f]{3}){1,2}$/i.test(bg)) return replayThemes.light;
  const theme = inkContrast("#fff", bg) > inkContrast("#000", bg) ? replayThemes.dark : replayThemes.light;
  const ink = labelInk(bg);
  return { ...theme, bg, ink, muted: inkContrast(theme.muted, bg) >= 4.5 ? theme.muted : ink };
}

const NUMERIC_CSV = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?$/;

export function csvEscape(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) && !NUMERIC_CSV.test(value) ? `'${value}` : value;
  if (/[",\n\r]/.test(safe)) return `"${safe.replace(/"/g, '""')}"`;
  return safe;
}

export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  const source = text.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  for (let i = 0; i < source.length; i++) {
    const ch = source[i] ?? "";
    if (quoted) {
      if (ch === '"') {
        if (source[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else quoted = false;
      } else cell += ch;
      continue;
    }
    if (ch === '"') {
      quoted = true;
      continue;
    }
    if (ch === ",") {
      row.push(cell);
      cell = "";
      continue;
    }
    if (ch === "\n") {
      row.push(cell);
      cell = "";
      if (row.some((value) => value.trim() !== "")) rows.push(row);
      row = [];
      continue;
    }
    cell += ch;
  }
  row.push(cell);
  if (row.some((value) => value.trim() !== "")) rows.push(row);
  return rows;
}

export function raceColor(name: string, index: number, used: Set<string>, palette: readonly string[], explicit?: string): string {
  if (explicit && /^#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/.test(explicit)) {
    used.add(explicit.toLowerCase());
    return explicit;
  }
  const named = NAMED_COLORS[name.trim().toLowerCase()];
  if (typeof named === "string" && !used.has(named.toLowerCase())) {
    used.add(named.toLowerCase());
    return named;
  }
  for (let step = 0; step < palette.length; step++) {
    const color = palette[(index + step) % palette.length];
    if (!used.has(color.toLowerCase())) {
      used.add(color.toLowerCase());
      return color;
    }
  }
  return palette[index % palette.length];
}

function fromRows(data: LineRaceOptions["data"], x: string, fields: string[], options?: Partial<LineRaceOptions>): LineRaceOptions {
  const used = new Set<string>();
  const palette = raceTheme(options?.background).series;
  const series = fields
    .filter((header) => header !== x && header.trim() !== "")
    .map((header, index) => {
      const match = options?.series?.find((series) => (series.field ?? series.name) === header || series.name === header);
      const name = match?.name || header;
      return {
        name,
        field: header,
        color: raceColor(name, index, used, palette, match?.color),
        icon: match?.icon,
      };
    });
  return { ...options, title: options?.title || "Line chart race", x, data, series };
}

function rowsFromMatrix(matrix: string[][]): { x: string; series: string[]; data: Array<Record<string, string | number | null>> } {
  const header = matrix[0]?.map((cell) => cell.trim()) ?? [];
  if (header.length < 2) throw new Error("The table needs a date column and at least one series.");
  const x = header[0] ?? "x";
  const fields = header.slice(1).filter((field) => field !== "");
  const data: Array<Record<string, string | number | null>> = [];
  for (let r = 1; r < matrix.length; r++) {
    const cells = matrix[r] ?? [];
    const row: Record<string, string | number | null> = {};
    const rawX = (cells[0] ?? "").trim();
    if (rawX === "") continue;
    row[x] = rawX;
    header.forEach((field, index) => {
      if (index === 0 || field === "") return;
      const raw = (cells[index] ?? "").trim();
      if (raw === "" || raw.toLowerCase() === "null" || raw.toLowerCase() === "na") {
        row[field] = null;
        return;
      }
      const value = Number(raw.replace(/,/g, ""));
      if (!Number.isFinite(value)) throw new Error(`"${raw}" in ${field} is not a number.`);
      row[field] = value;
    });
    data.push(row);
  }
  if (data.length < 2) throw new Error("A line race needs at least two rows.");
  return { x, series: fields, data };
}

/** First column is the date. Remaining columns are series. */
export function lineRaceFromCsv(csv: string, override?: Partial<LineRaceOptions>): LineRaceOptions {
  const matrix = parseCsv(csv);
  const table = rowsFromMatrix(matrix);
  return fromRows(table.data, table.x, table.series, override);
}

/** A JSON options object, or a bare array of wide rows. */
export function lineRaceFromJson(text: string, override?: Partial<LineRaceOptions>): LineRaceOptions {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("That JSON did not parse.");
  }
  if (Array.isArray(parsed)) {
    if (parsed.length < 2 || !parsed.every((row) => row && typeof row === "object" && !Array.isArray(row))) {
      throw new Error("A row array needs at least two objects.");
    }
    const rows = parsed as Array<Record<string, string | number | null>>;
    const x = override?.x || Object.keys(rows[0] ?? {})[0];
    if (!x) throw new Error("The rows need a date field.");
    const fields = Object.keys(rows[0] ?? {}).filter((field) => field !== x);
    return fromRows(rows, x, fields, override);
  }
  if (!parsed || typeof parsed !== "object" || !Array.isArray((parsed as LineRaceOptions).data)) {
    throw new Error("JSON should be a race options object or an array of rows.");
  }
  const options = parsed as LineRaceOptions;
  const x = options.x || override?.x || Object.keys(options.data[0] ?? {})[0];
  if (!x) throw new Error("The rows need a date field.");
  const fields =
    options.series?.map((series) => series.field ?? series.name) ??
    Object.keys(options.data[0] ?? {}).filter((field) => field !== x);
  return fromRows(options.data, x, fields, { ...options, ...override, series: override?.series ?? options.series });
}
