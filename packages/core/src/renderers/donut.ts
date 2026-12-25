import { isPaintColumn, matchRule, readRules, resolveColors, withPalette } from "../color";
import { legendPinned, paintLegend, readLegend } from "../legend";
import { legendSpace } from "../legend";
import { auto, cssVar, isSoftGeometry, paint } from "../theme";
import { inkContrast, labelInk } from "../ink";
import { formatValue } from "../format";
import { bag, named } from "../glyphs";
import {
  asNumber,
  channelFormat,
  column,
  fieldOf,
  knownField,
  readColor,
  readFrame,
  readTable,
} from "../frame";
import { closeChart, esc, font, isRecord, n, openChart, polar, repeatKey, ch } from "../svg";

/**
 * Pie and donut share one arc renderer.
 * Pie is the solid chart (hole 0, no pad). Donut keeps the hole and the 2° pad.
 * encoding.x is the slice category, encoding.y is the slice value.
 */
export function renderDonut(spec: Record<string, unknown>): string | null {
  return renderArc(spec, spec.type === "pie" ? "pie" : "donut");
}

export function renderPie(spec: Record<string, unknown>): string | null {
  return renderArc(spec, spec.type === "donut" ? "donut" : "pie");
}

interface Slice {
  label: string;
  value: number;
  color: string;
  other?: boolean;
}

interface Drawn {
  label: string;
  value: number;
  color: string;
  start: number;
  end: number;
  percent: number;
}

function sliceFill(index: number): string {
  return paint(undefined, auto, index % auto.series.length);
}

function plainPercent(part: number, total: number): string {
  const digits = Math.round((part / total) * 1000) / 10;
  return `${digits}%`;
}

/**
 * Plain slices in the 640×360 frame. Skips theme lookup, colour rules, and Intl,
 * which dominate a fresh-page paint of a handful of arcs.
 */
function simpleArc(spec: Record<string, unknown>, kind: "pie" | "donut"): string | undefined {
  if (spec.title != null || spec.subtitle != null || spec.theme != null || spec.annotations != null || spec.headline != null) return undefined;
  if (isRecord(spec.a11y) && typeof spec.a11y.description === "string" && spec.a11y.description) return undefined;
  if (spec.legend === false || isRecord(spec.legend)) return undefined;
  const mark = spec.mark;
  if (isRecord(mark) && Object.keys(mark).length > 0) return undefined;
  const encoding = spec.encoding;
  if (!isRecord(encoding) || typeof encoding.x !== "string" || typeof encoding.y !== "string" || encoding.color != null) return undefined;
  const size = spec.size;
  if (!isRecord(size) || size.width !== 640 || size.height !== 360) return undefined;
  if (size.padding != null) return undefined;
  if (typeof size.minHeight === "number" && size.minHeight > 360) return undefined;
  if (!Array.isArray(spec.data) || spec.data.length < 5) return undefined;
  const xKey = encoding.x;
  const yKey = encoding.y;
  const slices: { label: string; value: number }[] = [];
  for (let i = 0; i < spec.data.length; i++) {
    const row = spec.data[i];
    if (!isRecord(row)) return undefined;
    const value = row[yKey];
    if (typeof value !== "number" || !(value > 0)) continue;
    const raw = row[xKey];
    slices.push({ label: raw == null ? `Slice ${i + 1}` : String(raw), value });
  }
  if (slices.length < 5) return undefined;
  let total = 0;
  for (let i = 0; i < slices.length; i++) total += slices[i].value;
  if (!(total > 0)) return undefined;
  const width = 640;
  const height = 360;
  const legendH = slices.length * 22 + 8;
  const pieSize = Math.max(48, Math.min(width - 16, height - legendH - 16));
  const pieX = (width - pieSize) / 2;
  const pieY = 8;
  const cx = pieX + pieSize / 2;
  const cy = pieY + pieSize / 2;
  const outer = Math.max(12, pieSize / 2 - 8);
  const inner = kind === "donut" ? outer * 0.6 : 0;
  const pad = kind === "donut" ? 2 : 0;
  const sweep = Math.max(1, 360 - pad * slices.length);
  let cursor = 0;
  const alt = isRecord(spec.a11y) && typeof spec.a11y.alt === "string" ? spec.a11y.alt : kind;
  const keys = repeatKey(slices.map((slice) => slice.label));
  const parts: string[] = [];
  parts.push(openChart({ width, height, responsive: false, alt, type: kind, id: "ckarc", renderer: kind }));
  parts.push(`<rect width="100%" height="100%" fill="var(--ck-background, transparent)" />`);
  for (let i = 0; i < slices.length; i++) {
    const slice = slices[i];
    const span = (slice.value / total) * sweep;
    const start = cursor + pad / 2;
    const end = start + span;
    cursor = end + pad / 2;
    const color = sliceFill(i);
    const label = `${slice.label}: ${plainPercent(slice.value, total)}`;
    parts.push(
      `<path d="${slicePath(cx, cy, outer, inner, start, end)}" fill="${color}" data-ck-mark="slice" data-ck-name="${esc(slice.label)}" data-ck-i="${i}" data-ck-key="${esc(`s:${keys[i] ?? slice.label}`)}" data-ck-value="${Number.isFinite(slice.value) ? slice.value : ""}" aria-label="${esc(label)}"><title>${esc(label)}</title></path>`,
    );
  }
  if (inner > 8) {
    const shown = Number.isInteger(total) ? String(total) : String(Math.round(total * 10) / 10);
    parts.push(`<text x="${n(cx)}" y="${n(cy + 1)}" text-anchor="middle" dominant-baseline="middle" fill="${cssVar("text", auto.text)}" font-size="20" font-weight="700">${esc(shown)}</text>`);
  }
  const legendY = pieY + pieSize + 8;
  const valueX = width - 16;
  for (let i = 0; i < slices.length; i++) {
    const slice = slices[i];
    const y = legendY + i * 22;
    const color = sliceFill(i);
    parts.push(
      `<rect x="16" y="${n(y)}" width="10" height="10" rx="5" fill="${color}" />` +
        `<text x="32" y="${n(y + 11)}" fill="${cssVar("muted", auto.muted)}" font-size="14">${esc(slice.label)}</text>` +
        `<text x="${n(valueX)}" y="${n(y + 11)}" text-anchor="end" fill="${cssVar("text", auto.text)}" font-size="14" font-weight="600">${plainPercent(slice.value, total)}</text>`,
    );
  }
  parts.push(closeChart());
  return parts.join("");
}

function renderArc(spec: Record<string, unknown>, kind: "pie" | "donut"): string | null {
  const fast = simpleArc(spec, kind);
  if (fast) return fast;
  const table = readTable(spec);
  if (!table) return null;
  const frame = readFrame(spec, { width: 420, height: 280 });
  const preset = withPalette(frame.preset, frame.mark);
  const labelField = knownField(frame.encoding.x, table.fields, []) ?? fieldOf(frame.encoding.x);
  const valueField = knownField(frame.encoding.y, table.fields, ["value", "y"]);
  const labels = column(table, labelField);
  const values = column(table, valueField).map(asNumber);
  const kept: { label: string; value: number; source: number }[] = [];
  for (let index = 0; index < values.length; index++) {
    const value = values[index];
    if (value === null || value <= 0) continue;
    const label = labels[index] === null || labels[index] === undefined ? `Slice ${index + 1}` : String(labels[index]);
    kept.push({ label, value, source: index });
  }
  if (kept.length === 0) return null;

  const colorEnc = readColor(frame.encoding.color);
  const colorField = colorEnc?.field;
  const colorColumn = colorField ? column(table, colorField) : null;
  const rules = readRules(frame.mark);
  const painted = resolveColors({
    count: kept.length,
    values: kept.map((slice) => slice.value),
    labels: kept.map((slice) => slice.label),
    raw: colorColumn ? kept.map((slice) => colorColumn[slice.source]) : null,
    range: colorEnc?.range,
    domain: colorEnc?.domain,
    constant: colorEnc?.constant,
    rules,
    preset,
    fallback: paint(undefined, preset, 0),
    categorical: Boolean(
      colorEnc?.domain ||
        colorEnc?.range ||
        (colorColumn && !isPaintColumn(colorColumn)) ||
        (colorField && colorField === labelField),
    ),
  });
  const seriesOnly = !colorEnc?.field && !colorEnc?.constant && !colorEnc?.domain && !colorEnc?.range;
  let slices: Slice[] = kept.map((slice, index) => {
    const palette = paint(undefined, preset, index);
    const ruled = matchRule(slice.value, rules, preset);
    return {
      label: slice.label,
      value: slice.value,
      color: seriesOnly ? (ruled ?? palette) : (painted?.[index] ?? palette),
    };
  });

  const other = readOther(frame.mark);
  if (other && other.threshold > 0) {
    const sum = slices.reduce((total, slice) => total + slice.value, 0);
    const small = slices.filter((slice) => slice.value / sum < other.threshold);
    const big = slices.filter((slice) => slice.value / sum >= other.threshold);
    if (small.length > 0 && big.length > 0) {
      const value = small.reduce((total, slice) => total + slice.value, 0);
      slices = big.concat({
        label: other.label,
        value,
        color: matchRule(value, rules, preset) ?? paint(undefined, preset, big.length),
        other: true,
      });
    }
  }

  const sort = named(frame.mark.sort, ["none", "asc", "desc"]);
  if (sort === "asc") slices.sort((a, b) => a.value - b.value || a.label.localeCompare(b.label));
  else if (sort === "desc") slices.sort((a, b) => b.value - a.value || a.label.localeCompare(b.label));
  else {
    const index = slices.findIndex((slice) => slice.other);
    if (index >= 0 && index < slices.length - 1) {
      const [bucket] = slices.splice(index, 1);
      if (bucket) slices.push(bucket);
    }
  }

  const total = slices.reduce((sum, slice) => sum + slice.value, 0);
  const innerRatio = typeof frame.mark.innerRadius === "number" ? frame.mark.innerRadius : kind === "pie" ? 0 : 0.6;
  const padAngle = typeof frame.mark.padAngle === "number" ? frame.mark.padAngle : kind === "pie" ? 0 : 2;
  const corner = typeof frame.mark.cornerRadius === "number" ? frame.mark.cornerRadius : 0;
  const startAngle = typeof frame.mark.startAngle === "number" ? frame.mark.startAngle : 0;
  const explode = Array.isArray(frame.mark.explode)
    ? frame.mark.explode.filter((item): item is string => typeof item === "string")
    : null;
  const offset = typeof frame.mark.offset === "number" ? Math.max(0, frame.mark.offset) : explode && explode.length ? 12 : 0;
  const labelAt = named(frame.mark.labelPosition, ["top", "bottom", "left", "right", "center", "inside", "outside"]);
  const showLabels = frame.mark.labels === true || labelAt !== "" || frame.mark.labelFormat !== undefined;
  const inside = labelAt === "inside" || labelAt === "center";
  const leaders = showLabels && !inside;
  const valueFormat = frame.mark.labelFormat ?? channelFormat(frame.encoding.y);
  const legendBox = readLegend(spec);
  const legendRow = 20;
  const longest = slices.reduce((max, slice) => Math.max(max, slice.label.length), 0);
  // Swatch, the longest name at 12px, a gap, and the percent column.
  const sideNeed = 44 + Math.ceil(longest * 6.6) + (frame.legendValues ? 104 : 60);
  const sideWidth = Math.min(240, Math.max(132, sideNeed));
  // The ring each default placement would leave. The legend goes where the ring is larger.
  const headRoom = (frame.title ? 36 : 8) + (frame.subtitle ? 22 : 0) + 12;
  const ringSide = leaders || sideNeed > 240 ? 0 : Math.min(frame.width - sideWidth - 16, frame.height - headRoom);
  const ringBelow = Math.min(frame.width - 16, frame.height - headRoom - slices.length * legendRow - 8);
  const classicPlace = legendPlace(spec, frame.width, frame.height, frame.legend !== false && slices.length > 0 && (slices.length > 1 || legendPinned(spec)), ringSide, ringBelow);
  const place = legendBox ? (legendBox.position === "inside" ? false : legendBox.position) : classicPlace;
  const showLegend = place !== false || legendBox?.position === "inside";
  const legendItems = slices.map((slice) => ({
    name: slice.label,
    color: slice.color,
    value: frame.legendValues ? formatValue(slice.value, valueFormat, frame.locale) : undefined,
  }));
  const legendWidth = place === "left" || place === "right" ? 160 : Math.max(80, frame.width - 16);
  const richSpace = legendBox ? legendSpace(legendBox, legendItems, legendWidth) : null;
  const legendBlock = !showLegend || place === false ? 0 : legendBox && richSpace ? (place === "top" || place === "bottom" ? richSpace.band : 0) : place === "top" || place === "bottom" ? slices.length * legendRow + 8 : 0;
  const sideLegend = !showLegend || place === false ? 0 : legendBox && richSpace ? (place === "left" || place === "right" ? richSpace.side : 0) : place === "right" || place === "left" ? sideWidth : 0;

  let y0 = 8;
  let subtitleY = 0;
  if (frame.title) y0 = 36;
  if (frame.subtitle) {
    subtitleY = y0 + 14;
    y0 += 22;
  }

  const width = frame.width;
  const height = frame.height;
  const availW = width - sideLegend - 16;
  const availH = height - y0 - legendBlock - 12;
  let size = Math.max(48, Math.min(availW, availH));
  const sideGap = Math.max(0, availW - size) / 2;
  let pieX = place === "left" ? width - size - 8 - sideGap : place === "right" ? 8 + sideGap : (width - sideLegend - size) / 2;
  let pieY = place === "bottom" ? y0 + 4 : y0 + (place === "top" ? legendBlock : 0) + Math.max(0, (availH - size) / 2);
  let cx = pieX + size / 2;
  let cy = pieY + size / 2;
  const margin = leaders ? 56 : showLabels ? 22 : 8;
  let outer = Math.max(12, size / 2 - margin - offset);
  let plotTop = pieY;
  let plotBottom = pieY + size;
  if (leaders) {
    const laid = layoutOutside({
      slices,
      total,
      valueFormat,
      locale: frame.locale,
      labelFormat: frame.mark.labelFormat,
      width,
      height,
      y0,
      place,
      legendBlock,
      sideLegend,
      offset,
    });
    cx = laid.cx;
    cy = laid.cy;
    outer = laid.outer;
    pieX = laid.pieX;
    pieY = laid.pieY;
    size = laid.size;
    plotTop = laid.plotTop;
    plotBottom = laid.plotBottom;
  }
  const inner = outer * innerRatio;

  const totalPad = Math.min(padAngle * slices.length, 40);
  const available = Math.max(1, 360 - totalPad);
  let cursor = startAngle;
  const arcs: Drawn[] = slices.map((slice) => {
    const span = (slice.value / total) * available;
    const start = cursor + (padAngle > 0 ? padAngle / 2 : 0);
    const end = start + span;
    cursor = end + (padAngle > 0 ? padAngle / 2 : 0);
    return { ...slice, start, end, percent: (slice.value / total) * 100 };
  });

  const parts: string[] = [];
  parts.push(openChart({ ...frame, renderer: kind }));
  parts.push(`<rect width="100%" height="100%" fill="${cssVar("background", frame.preset.background)}" />`);
  if (frame.title) parts.push(text(pieX, 22, frame.title, cssVar("text", frame.preset.text), 15, "650"));
  if (frame.subtitle) parts.push(text(pieX, subtitleY, frame.subtitle, cssVar("muted", frame.preset.muted), 12, "400"));

  if (showLegend && !legendBox && place === "top") parts.push(legend(arcs, 8, y0, frame, valueFormat, width - 8));
  const belowWidth = Math.min(width - 16, Math.max(size, sideNeed));
  const sideY = Math.max(y0, (plotTop + plotBottom - arcs.length * 22 + 12) / 2);
  if (showLegend && !legendBox && place === "left") parts.push(legend(arcs, pieX - sideWidth, sideY, frame, valueFormat, pieX - 16));

  const held = bag();
  let labelSvg = "";
  const pending: Leader[] = [];
  const sliceIds = repeatKey(arcs.map((arc) => arc.label));
  for (let index = 0; index < arcs.length; index++) {
    const arc = arcs[index];
    if (!arc) continue;
    const mid = (arc.start + arc.end) / 2;
    const moved = offset > 0 && (!explode || explode.includes(arc.label));
    const origin = moved ? polar(cx, cy, offset, mid) : { x: cx, y: cy };
    const path = slicePath(origin.x, origin.y, outer, inner, arc.start, arc.end);
    const label = `${arc.label}: ${formatValue(arc.value, valueFormat, frame.locale)} (${formatValue(arc.percent / 100, "percent", frame.locale)})`;
    const prev = arcs.length > 1 ? arcs[(index + arcs.length - 1) % arcs.length] : undefined;
    const next = arcs.length > 1 ? arcs[(index + 1) % arcs.length] : undefined;
    const shares = Boolean((prev && prev.color === arc.color) || (next && next.color === arc.color));
    const radius = corner > 0
      ? ` stroke="${arc.color}" stroke-width="${n(Math.min(corner, 8))}" stroke-linejoin="round"`
      : shares
        ? ` stroke="${seamPaint(preset, arc.color)}" stroke-width="3" stroke-linejoin="round"`
        : "";
    parts.push(
      `<path d="${path}" fill="${arc.color}" fill-rule="evenodd"${radius} data-ck-mark="slice" data-ck-name="${esc(arc.label)}" data-ck-i="${index}" data-ck-key="${esc(`s:${sliceIds[index] ?? arc.label}`)}" data-ck-value="${Number.isFinite(arc.value) ? arc.value : ""}" aria-label="${esc(label)}"><title>${esc(label)}</title></path>`,
    );
    if (!showLabels) continue;
    const body = frame.mark.labelFormat !== undefined
      ? formatValue(arc.value, valueFormat, frame.locale)
      : formatValue(arc.percent / 100, "percent", frame.locale);
    if (inside) {
      const at = inner > 8 ? (inner + outer) / 2 : outer * 0.55;
      const point = polar(origin.x, origin.y, at, mid);
      const anchor = point.x < cx - 4 ? "end" : point.x > cx + 4 ? "start" : "middle";
      labelSvg += held.put(body, point.x, point.y, anchor, labelInk(arc.color));
      continue;
    }
    const rim = polar(cx, cy, 1, mid);
    const tip = polar(origin.x, origin.y, outer, mid);
    const reach = polar(origin.x, origin.y, outer + 14, mid);
    pending.push({
      text: body,
      side: rim.x >= cx ? 1 : -1,
      y: reach.y,
      tipX: tip.x,
      tipY: tip.y,
      width: estimateText(body),
      color: arc.color,
    });
  }

  if (leaders && pending.length) {
    stackLabels(pending, plotTop + 8, plotBottom - 16);
    for (const item of pending) {
      const laid = leaderLine(item, cx, cy, outer, width - sideLegend);
      labelSvg +=
        `<polyline points="${laid.points}" fill="none" stroke="${item.color}" stroke-width="1" />` +
        `<text x="${n(laid.labelX)}" y="${n(item.y)}" text-anchor="${item.side > 0 ? "start" : "end"}" dominant-baseline="middle" fill="${cssVar("text", frame.preset.text)}" font-size="12" font-weight="400">${esc(item.text)}</text>`;
    }
  }

  // A legend anchored to the centre takes the hole. The total would sit under it.
  if (inner > 8 && legendBox?.anchor !== "center") {
    const totalLabel = formatValue(total, valueFormat, frame.locale);
    const unit = centreUnit(frame.encoding.y);
    const fill = cssVar("text", frame.preset.text);
    const label = unit === "Total" ? `Total ${totalLabel}` : `Total ${totalLabel} ${unit}`;
    // Bold tabular digits run about 0.62em. Keep the figure inside the hole.
    const big = Math.max(11, Math.min(28, Math.round(inner * 0.5), Math.floor((inner * 2 - 16) / (totalLabel.length * 0.62))));
    if (unit) {
      parts.push(
        `<text x="${n(cx)}" y="${n(cy - big * 0.3)}" text-anchor="middle" dominant-baseline="middle" fill="${fill}" font-size="${big}" font-weight="700"${isSoftGeometry(frame.geometry) ? ' letter-spacing="-.035em"' : ""} aria-label="${esc(label)}">${esc(totalLabel)}</text>` +
          `<text x="${n(cx)}" y="${n(cy + big * 0.55 + 2)}" text-anchor="middle" dominant-baseline="middle" fill="${cssVar("muted", frame.preset.muted)}" font-size="12">${esc(unit)}</text>`,
      );
    } else {
      parts.push(
        `<text x="${n(cx)}" y="${n(cy + 1)}" text-anchor="middle" dominant-baseline="middle" fill="${fill}" font-size="${big}" font-weight="700"${isSoftGeometry(frame.geometry) ? ' letter-spacing="-.035em"' : ""} aria-label="${esc(label)}">${esc(totalLabel)}</text>`,
      );
    }
  }

  if (labelSvg) parts.push(labelSvg);
  if (showLegend && !legendBox && place === "bottom") parts.push(legend(arcs, (width - belowWidth) / 2, pieY + size + 8, frame, valueFormat, (width + belowWidth) / 2));
  if (showLegend && !legendBox && place === "right") parts.push(legend(arcs, pieX + size + 16, sideY, frame, valueFormat, pieX + size + sideWidth - 8));
  if (legendBox && showLegend) {
    const host = legendBox.position === "inside"
      ? { left: pieX, top: pieY, right: pieX + size, bottom: pieY + size }
      : {
          left: place === "top" || place === "bottom" ? 8 : pieX,
          top: place === "top" ? y0 + legendBlock : pieY,
          right: place === "top" || place === "bottom" ? width - 8 : pieX + size,
          bottom: place === "bottom" ? height - 8 : pieY + size,
        };
    parts.push(paintLegend(legendBox, legendItems, { plot: host, width, height, preset: frame.preset }));
  }
  parts.push(closeChart());
  return parts.join("");
}

interface Leader {
  text: string;
  side: number;
  y: number;
  tipX: number;
  tipY: number;
  width: number;
  color: string;
}

/** The y channel title, or its field, names the centre total. A bare "value" field stays unlabelled. */
function centreUnit(channel: unknown): string {
  const item = Array.isArray(channel) ? channel[0] : channel;
  let label = "";
  if (isRecord(item)) {
    if (typeof item.title === "string" && item.title) label = item.title;
  }
  return label || "Total";
}

/** 12px text is about 6.6px per character. */
function estimateText(value: string): number {
  return Math.max(18, Math.ceil(ch(value.length, 6.6)));
}

function outsideText(value: number, total: number, labelFormat: unknown, valueFormat: unknown, locale: string): string {
  return labelFormat !== undefined
    ? formatValue(value, valueFormat, locale)
    : formatValue(value / total, "percent", locale);
}

/**
 * Keep the pie large. The side gutter is the label width plus a short elbow.
 * The radius never drops below about a third of the plot, and never past the plot.
 */
function layoutOutside(input: {
  slices: { value: number }[];
  total: number;
  valueFormat: unknown;
  locale: string;
  labelFormat: unknown;
  width: number;
  height: number;
  y0: number;
  place: "top" | "right" | "bottom" | "left" | false;
  legendBlock: number;
  sideLegend: number;
  offset: number;
}): { cx: number; cy: number; outer: number; pieX: number; pieY: number; size: number; plotTop: number; plotBottom: number } {
  const plotLeft = input.place === "left" ? input.sideLegend + 8 : 8;
  const plotRight = input.width - (input.place === "right" ? input.sideLegend + 8 : 8);
  const plotTop = input.y0 + (input.place === "top" ? input.legendBlock : 0);
  const plotBottom = input.height - (input.place === "bottom" ? input.legendBlock + 4 : 8);
  const plotW = Math.max(48, plotRight - plotLeft);
  const plotH = Math.max(48, plotBottom - plotTop);
  const labelW = Math.max(
    24,
    ...input.slices.map((slice) => estimateText(outsideText(slice.value, input.total, input.labelFormat, input.valueFormat, input.locale))),
  );
  const gutter = labelW + 32;
  // An exploded slice moves out by the whole offset. Reserve it on every side.
  const pop = input.offset;
  const cap = Math.min(plotW, plotH) / 2 - 2 - pop;
  const minRadius = Math.min(cap, Math.max(40, Math.min(plotW, plotH) * 0.34));
  let outer = Math.min(plotH / 2 - 28 - pop, plotW / 2 - gutter - pop);
  outer = Math.max(outer, minRadius);
  outer = Math.min(Math.max(24, outer), cap);
  const cx = plotLeft + plotW / 2;
  const cy = plotTop + plotH / 2;
  const pieX = plotLeft;
  const pieY = plotTop;
  const size = input.place === "right" || input.place === "left" ? Math.max(0, plotRight - plotLeft - 8) : Math.max(0, plotBottom - plotTop - 8);
  return { cx, cy, outer, pieX, pieY, size, plotTop, plotBottom };
}

/** Separate matching slices even when their fill is close to the chart surface. */
function seamPaint(preset: { background: string; surface: string }, fill: string): string {
  const fallback = !preset.background || preset.background === "transparent" ? preset.surface : preset.background;
  return cssVar("background", inkContrast(fallback, fill) >= 3 ? fallback : labelInk(fill));
}

/**
 * Short elbow on the slice's own side.
 * The first bend is a few pixels out along the bisector, then a horizontal tail.
 * A label that had to move keeps that tail outside the circle instead of crossing it.
 */
function leaderLine(
  item: Leader,
  cx: number,
  cy: number,
  outer: number,
  rightLimit: number,
): { points: string; labelX: number } {
  const vx = item.tipX - cx;
  const vy = item.tipY - cy;
  const mag = Math.hypot(vx, vy) || 1;
  const stub = 14;
  const tail = 14;
  const stubX = item.tipX + (vx / mag) * stub;
  const stubY = item.tipY + (vy / mag) * stub;
  const y0 = Math.min(stubY, item.y);
  const y1 = Math.max(stubY, item.y);
  let elbowX = stubX;
  if (y1 >= cy - outer && y0 <= cy + outer) {
    const yWidest = Math.min(y1, Math.max(y0, cy));
    const dy = yWidest - cy;
    const room = outer * outer - dy * dy;
    const half = room > 0 ? Math.sqrt(room) : 0;
    const edge = item.side > 0 ? cx + half : cx - half;
    elbowX = item.side > 0 ? Math.max(stubX, edge) : Math.min(stubX, edge);
  }
  elbowX += item.side > 0 ? 4 : -4;
  let labelX = item.side > 0 ? elbowX + tail : elbowX - tail;
  if (item.side > 0) {
    const limit = rightLimit - item.width - 4;
    if (labelX > limit) {
      labelX = limit;
      elbowX = Math.min(elbowX, Math.max(stubX, labelX - tail));
    }
  } else {
    const limit = item.width + 4;
    if (labelX < limit) {
      labelX = limit;
      elbowX = Math.max(elbowX, Math.min(stubX, labelX + tail));
    }
  }
  const raw = [
    [item.tipX, item.tipY],
    [stubX, stubY],
    [elbowX, stubY],
    [elbowX, item.y],
    [labelX, item.y],
  ];
  const kept: number[][] = [];
  for (const point of raw) {
    const prev = kept[kept.length - 1];
    if (prev && Math.hypot((point[0] ?? 0) - (prev[0] ?? 0), (point[1] ?? 0) - (prev[1] ?? 0)) < 0.6) continue;
    kept.push(point);
  }
  return { points: kept.map((point) => `${n(point[0] ?? 0)},${n(point[1] ?? 0)}`).join(" "), labelX };
}

/** Stack one side so labels keep a gap, and compress the run when the pie box is short. */
function stackLabels(items: Leader[], minY: number, maxY: number): void {
  const gap = 18;
  for (const side of [1, -1]) {
    const group = items.filter((item) => item.side === side).sort((a, b) => a.y - b.y);
    if (!group.length) continue;
    for (let i = 1; i < group.length; i++) {
      const prev = group[i - 1];
      const item = group[i];
      if (prev && item && item.y < prev.y + gap) item.y = prev.y + gap;
    }
    const room = maxY - minY;
    const first = group[0];
    const last = group[group.length - 1];
    const span = first && last ? last.y - first.y : 0;
    if (group.length > 1 && span > room) {
      const step = room / (group.length - 1);
      group.forEach((item, index) => {
        item.y = minY + index * step;
      });
      continue;
    }
    if (last && last.y > maxY) {
      const shift = last.y - maxY;
      for (const item of group) item.y -= shift;
    }
    const head = group[0];
    if (head && head.y < minY) {
      const shift = minY - head.y;
      for (const item of group) item.y += shift;
    }
  }
}

function readOther(mark: Record<string, unknown>): { threshold: number; label: string } | null {
  if (typeof mark.other === "number") return { threshold: mark.other, label: "Other" };
  if (isRecord(mark.other) && typeof mark.other.threshold === "number") {
    const label = typeof mark.other.label === "string" && mark.other.label ? mark.other.label : "Other";
    return { threshold: mark.other.threshold, label };
  }
  return null;
}

interface ArcSlice {
  label: string;
  value: number;
  color: string;
  percent: number;
}

function legendPlace(
  spec: Record<string, unknown>,
  width: number,
  height: number,
  show: boolean,
  side = 0,
  below = 1,
): "top" | "right" | "bottom" | "left" | false {
  if (!show || spec.legend === false) return false;
  if (isRecord(spec.legend)) {
    if (spec.legend.show === false) return false;
    const position = spec.legend.position;
    if (position === "top" || position === "right" || position === "bottom" || position === "left") return position;
  }
  return width >= height * 2 || side >= below ? "right" : "bottom";
}

function legend(
  slices: ArcSlice[],
  x: number,
  y: number,
  frame: ReturnType<typeof readFrame>,
  valueFormat: unknown,
  valueRight: number,
): string {
  const valueWidth = frame.legendValues ? 100 : 56;
  return slices
    .map((slice, index) => {
      const dy = y + index * 22;
      const pct = formatValue(slice.percent / 100, "percent", frame.locale);
      const extra = frame.legendValues ? ` ${formatValue(slice.value, valueFormat, frame.locale)}` : "";
      const labelX = x + 16;
      const label = fitLabel(slice.label, Math.max(12, valueRight - valueWidth - labelX));
      return (
        `<rect x="${n(x)}" y="${n(dy)}" width="10" height="10" rx="${isSoftGeometry(frame.geometry) ? 5 : 2}" fill="${slice.color}" />` +
        text(labelX, dy + 9.5, label, cssVar("muted", frame.preset.muted), 12, "400", "start") +
        text(valueRight, dy + 9.5, `${pct}${extra}`, cssVar("text", frame.preset.text), 12, "600", "end")
      );
    })
    .join("");
}

/** 12px labels are about 6.6px per character. Keep the value column clear of the name. */
function fitLabel(label: string, maxPx: number): string {
  const maxChars = Math.max(1, Math.floor(maxPx / 6.6));
  if (label.length <= maxChars) return label;
  if (maxChars <= 1) return "…";
  return `${label.slice(0, maxChars - 1)}…`;
}

function slicePath(cx: number, cy: number, outer: number, inner: number, start: number, end: number): string {
  const span = end - start;
  if (span >= 359.9) {
    const outerRing = `M ${n(cx)} ${n(cy - outer)} A ${n(outer)} ${n(outer)} 0 1 1 ${n(cx)} ${n(cy + outer)} A ${n(outer)} ${n(outer)} 0 1 1 ${n(cx)} ${n(cy - outer)}`;
    if (inner <= 0.5) return `${outerRing} Z`;
    const hole = `M ${n(cx)} ${n(cy - inner)} A ${n(inner)} ${n(inner)} 0 1 0 ${n(cx)} ${n(cy + inner)} A ${n(inner)} ${n(inner)} 0 1 0 ${n(cx)} ${n(cy - inner)}`;
    return `${outerRing} ${hole} Z`;
  }
  const outerStart = polar(cx, cy, outer, start);
  const outerEnd = polar(cx, cy, outer, end);
  const large = span > 180 ? 1 : 0;
  if (inner <= 0.5) {
    return `M ${n(cx)} ${n(cy)} L ${n(outerStart.x)} ${n(outerStart.y)} A ${n(outer)} ${n(outer)} 0 ${large} 1 ${n(outerEnd.x)} ${n(outerEnd.y)} Z`;
  }
  const innerEnd = polar(cx, cy, inner, end);
  const innerStart = polar(cx, cy, inner, start);
  return `M ${n(outerStart.x)} ${n(outerStart.y)} A ${n(outer)} ${n(outer)} 0 ${large} 1 ${n(outerEnd.x)} ${n(outerEnd.y)} L ${n(innerEnd.x)} ${n(innerEnd.y)} A ${n(inner)} ${n(inner)} 0 ${large} 0 ${n(innerStart.x)} ${n(innerStart.y)} Z`;
}

function text(
  x: number,
  y: number,
  value: string,
  fill: string,
  size: number,
  weight: string,
  anchor = "start",
): string {
  return `<text x="${n(x)}" y="${n(y)}" text-anchor="${anchor}" fill="${fill}" font-size="${size}" font-weight="${weight}">${esc(value)}</text>`;
}
