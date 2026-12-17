# @chartkitdev/core

Framework-free ChartKit core. Zero runtime dependencies. The agent interface is a JSON spec. React props are a separate API; see the last section.

```bash
npm install @chartkitdev/core
```

- `schema/chartkit.schema.json` — ChartKit spec v1 (`$id`: `https://chartkit.dev/schema/v1.json`), exported as `@chartkitdev/core/schema.json`
- `validate(spec)` — `@chartkitdev/core/validate`. Structural and data-aware diagnostics (`CK1001`…`CK4004`). The runtime checker uses a stripped schema; codes, pointers, hints, and fixes match the published schema.
- `render(spec, target?)` — SVG. The package root is a registry. Chart modules are opt-in. An unregistered type returns an error SVG (`CK1010`) and does not throw. An omitted theme renders as Soft.

```ts
import { render } from "@chartkitdev/core/all";
import { validate } from "@chartkitdev/core/validate";
```

A line-only bundle registers just that chart:

```ts
import { createRenderer } from "@chartkitdev/core";
import { line } from "@chartkitdev/core/charts/line";

const render = createRenderer([line]);
```

Annotations, colour rules, the headline row, tooltip chrome, and the midnight, refined, and editorial presets stay out of that bundle. Import the features module before render when the spec uses them. `@chartkitdev/core/all` already does.

```ts
import "@chartkitdev/core/features";
```

Interaction is a separate entry. Static `render()` output does not include it.

```ts
import { attach, patchSvg } from "@chartkitdev/core/interact";

patchSvg(host, render(spec));
const chart = attach(host, spec, { render });
chart.update(nextSpec, render(nextSpec));
chart.destroy();
```

A line chart race is a separate entry, so the line bundle does not include it. `frame(t)` is a pure function of the rows and `t` in `[0, 1]`. The same call is a preview frame and an export frame. `motion` does not do this: it morphs two settled specs in the DOM, and `render()` ignores it.

```ts
import { createLineRace, exportLineRace, mountLineRace, podcastMentionsRace } from "@chartkitdev/core/race";

const race = createLineRace(podcastMentionsRace());
const svg = race.frame(0.5);
const player = mountLineRace(document.querySelector("#chart")!, race);
player.play();
const file = await exportLineRace(race);
```

An odds replay uses the same `frame(t)` contract and the same `exportLineRace`. Prices are steps: a value holds until the next row. The x axis is the full history, so the replay ends on the settled chart. `scale: "fit"` sizes the percent axis to that history and keeps it still. `scale: "unit"` is 0–100. `theme` is `"light"` or `"dark"`.

```ts
import { createOddsReplay, exportLineRace, matchOddsReplay } from "@chartkitdev/core/race";

const odds = createOddsReplay(matchOddsReplay());
odds.frame(1);
await exportLineRace(odds);
```

`mark.sampling` defaults to `"auto"`: line, stacked-area, sparkline, mini-area, spike, and combo line and area series downsample above twice the plot width. Columnar `data.sampling` (`lttb`, `minmax`, or `none`) overrides it. `render` is `"svg"`, `"canvas"`, or `"auto"`. `"auto"` uses canvas from 100,000 rows on line, stacked-area, scatter, bar, heatmap, and candlestick (`CANVAS_AT`). An omitted `render` stays SVG except scatter from 4,000 points, heatmap from 800 cells, mini-area from 64 points, and candlestick from 2,000 candles. See [SPEC.md](./SPEC.md).

Theme colors are CSS variables (`var(--ck-series-1, …)`, `--ck-text`, `--ck-background`, and the rest) so a host stylesheet wins. Omitting `theme` or setting it to `"auto"` or `"soft"` uses Soft. Its eight series start with blue, coral and mint. The plot is transparent, and `light-dark()` follows the host’s `color-scheme`. Set `color-scheme: light dark` on the host to follow the device, or pass `theme: { preset: "soft", mode: "dark" }` to force Soft dark. Set `--ck-background: light-dark(#f5f5f7, #1c1c1e)` for the optional Soft card.

`"refined"`, `"editorial"`, and `"midnight"` register from `@chartkitdev/core/themes/<name>` or `@chartkitdev/core/features`. `@chartkitdev/core/all` registers them. A name that has not been imported renders as midnight when that preset is registered, and as Soft otherwise. For compatibility, `theme: { mode: "dark" }` without a preset uses midnight when it is registered. A brand palette stays a separate import: `paletteFromBrand` from `@chartkitdev/core/themes/brand`, passed as `theme.tokens.series`. `mark.palette` overrides the series list for one spec. `mark.colorRules` on line, bar, area, and combo loads with `@chartkitdev/core/features` (scatter, donut, and pie keep their own copy) and recolours a bar, line point, scatter point, or slice when the value matches (`negative`, `positive`, or `lt` / `gt` / `eq`). A rule that paints bars is one square legend entry in that bar colour. Points on a combo line that match the same rule are outlines in that colour, so each colour appears once. A rule colour within CIE76 delta-E 25 of a series colour in the same theme, including a line stroke, shifts to a distinct shade. `mark.baseLabel` renames that series entry, for example Reading: Normal. `encoding.color.domain` maps category values onto `range`.

TypeScript types in `src/generated/schema.ts` are generated from the schema (`npm run generate:types`). Do not edit that file by hand.

Upgrading from `@derpdaderp/chartkit`: [chartkit.dev/docs/migrate](https://chartkit.dev/docs/migrate).

## Rules

- `version` is `"1"`. `a11y.alt` is one sentence and is required.
- `data` is a plain array of row objects. It is not `{ "values": [...] }`. Sparkline, mini-area, and spike may use a plain number array. Large data may use `{ "columns": { "field": [] } }`.
- `timezone` is an IANA zone for temporal axes, ticks, and tooltips. Omitted means UTC, so a server render and the client label the same instant the same way. `sort` is `{ "field", "order" }` or `{ "by": "value", "order" }` with `order` `ascending` or `descending`. `transform` runs before sort: `filter` (`field` plus `eq`, `gt`, `gte`, `lt`, or `lte`), `window` (`field`, `size`, `op` `mean` by default, `as`), or `aggregate` (`group`, `op` `sum`, `mean`, or `count`, `field`, `as`). `mount().append(rows, { window })` from `@chartkitdev/vanilla` adds points, keeps the last `window` rows, and redraws in place.
- The chart type goes in `type`. `mark` is an options object (`curve`, `sampling`, `layout`), not a string.
- Gauge, kpi, and progress-ring put the number in `metric`: `{ "value", "min", "max", "delta", "label" }`. Those keys are not top-level. A `data` object of the same fields moves into `metric`.
- Donut uses `encoding.x` (slice label) and `encoding.y` (slice value). Not `theta`, `angle`, or `label`.
- `encoding.*.axis` is the string `"y"` or `"y2"`. Titles go in `axes.y.title` or `axes.y2.title`.
- Field types are `quantitative`, `temporal`, `ordinal`, or `nominal`. Not `categorical`.
- A list of fields goes on `encoding.y`, not on `field`. On a combo, `bar`, `line`, and `area` go in `mark`, not in `type`. A series with `"axis": "y2"` needs `axes.y2`; `repair` adds it when it is missing.
- A bar splits series with `encoding.series`, or with `encoding.color` when that field is not `x`. `encoding.color` equal to `x` colours each bar and does not split series. `mark.stack` is `"stack"` or `"percent"`. `scale.type` `"log"` is a log axis. `axes.x`, `axes.y`, and `axes.y2` take `titlePosition` (`start`, `center`, `end`), `titleRotate`, `autoSkip`, `labelWidth`, `labelLines`, `line` (`true` or `{ show, color, width, dash }`), `tickMarks` (`inside`, `outside`, `none`), and `tickLength`. The baseline and tick marks stay off until set, including on `createRenderer([line])`. A temporal `x` is a time axis. `format` on an axis or channel is applied to the ticks. Rule, band, text, trendline (`mean`, `median`, `linear`), regression (`linear` or `loess`, optional `band`), and marker `annotations` are drawn by `@chartkitdev/core/all` and after importing `@chartkitdev/core/features`. A line-only `createRenderer([line])` omits them until then. `axes.x.bands` and `axes.y.bands` shade ranges the same way; `axes.x.bands` may be `"weekends"`. Tooltip, crosshair, x zoom, pan, brush, animation, and `legend.interactive` are client behavior and stay off unless set in `@chartkitdev/core/interact` (a separate entry, so a static bundle does not include it). `a11y.keyboard` (arrow keys between points and series) and `a11y.dataTable` (a visually hidden table for screen readers) are client behavior too, and both are on by default when an adapter mounts the chart; set either to `false` to turn it off. A static `render()` string is unchanged. Tooltip defaults on for a client-rendered line, bar, stacked area, scatter, combo, donut, or waterfall. Sankey nodes and links and waterfall bars are named on click and selection; `tooltip: false` turns it off. `tooltip.fields` lists the rows in order (`"cost"` or `{ "field", "title", "format" }`). `tooltip.position` is `auto`, `top`, `bottom`, `left`, or `right`. `tooltip.crosshairLabel: true` prints the x value on the guide. `interaction.select` is `"point"` or `"series"`. Clicks emit `pointclick`, `seriesclick`, and `legendclick` (`series`, `datum`, `index`, `x`, `y`, `value`, `row`). Enter or Space on a focused point emits `pointclick`. Shift, Ctrl, or Meta adds. Escape or a background click clears. `--ck-dim` and `--ck-selected` style the marks. Legend hover highlights that series. `mark.pointShape` is `circle`, `square`, `diamond`, `triangle`, `cross`, or `none`, and `mark.pointFill` is `filled` or `hollow`. A y series can override `pointShape`, `pointSize`, and `pointFill`, and the legend swatch uses that marker. `mark.labels` draws values on line, stacked area, scatter, bar, and donut. Line and sparkline labels need `@chartkitdev/core/features`; bar, stacked-area, and combo mount that layout themselves. `mark.labelPosition` places them (`top`, `bottom`, `left`, `right`, `center`, `inside`, `outside`). `mark.labelFormat` reuses a format preset. Overlapping labels are skipped. `mark.labelEnds` is `all`, `ends`, or `last` on a line. `mark.stackTotal` labels a stacked bar or stacked area. `select: true` repairs to `"point"`. `onClick` and `click` are not spec keys. The static SVG is unchanged apart from hook attributes the client sets after mount (`data-ck-interact` on the host, `tabindex` when keyboard is on). Zoom, pan, and brush stay off unless the spec asks; a candlestick with `zoom` omitted pans and zooms on x. Animation is off unless requested, and stays off for `prefers-reduced-motion` and for more than 2000 rows. The default theme is `auto` (Soft: `light-dark`, transparent plot, page scheme; optional card via `--ck-background`). `soft` is that same palette and stays in a line-only bundle. `refined`, `editorial`, and `midnight` register from `@chartkitdev/core/themes/<name>` or `@chartkitdev/core/features`. `@chartkitdev/core/all` registers them. A name that has not been imported renders as midnight when midnight is registered, and as Soft otherwise. A `headline` and tooltip chrome attributes paint when features are loaded. `--ck-*` or `--chart-N` still wins.
- `interaction.navigator` is `true` or `{ "height" }` from 28 to 96. The overview and range slider load with the interaction extra. The server SVG records `data-ck-nav`. `interaction.sync` is a group id for a shared crosshair, tooltip, and x window. `interaction.drilldown.children` maps a category to a child JSON spec. Click, Enter, or Space drills. Back and Escape pop. The server SVG lists the keys on `data-ck-drill`. CK3034–CK3039 warn, with a JSON Patch, for a navigator on the wrong chart, a height outside 28 to 96, an empty sync id, a drilldown with no children, a child with no type, and a key that is not a field.
- `toPNG(svg, { scale, background })`, `toSVG`, and `toCSV` live on `@chartkitdev/core/export` and are re-exported by the React, Vue, Svelte, and vanilla adapters. `interaction.export` (`png`, `svg`, `csv`) adds a keyboard menu that loads only when that list is set, so `createRenderer([line])` and tooltip-only interact stay free of canvas code. `toPNG` copies computed font properties and same-origin or `data:`/`blob:` `@font-face` rules. A cross-origin stylesheet throws and is skipped. Remote font files and external images are not embedded; a remote image taints the canvas. System fonts are named, not stored.
- `legend.position` is `top`, `right`, `bottom`, `left`, or `inside` (`anchor` places an inside legend). `align`, `orient`, `maxRows` (later rows page), `title`, `symbol`, `symbols`, and `hide` (omit from the legend, still draw the series) apply when set. The default top legend is unchanged. A funnel draws that legend when `legend` is set; with it omitted, the stage captions stay and no legend is added.
- `encoding.color.scale.type` may be `sequential`, `diverging` (`midpoint`), `quantize` (`bins`), or `threshold` (`thresholds`). `scheme` is `blue`, `teal`, `orange`, or `violet` (colour-blind-safe; midnight uses a brighter ramp of the same name). A `range` of two or more colours replaces the scheme. These types are not valid on x or y. Heatmap and calendar use the sequential ramp for a numeric colour with no constant; a constant keeps the opacity ramp. Bar, combo, scatter, and treemap paint a ramp when `encoding.color.scale` is set. A threshold legend labels the cuts (`<6`, `6–12`, `≥12`), not the data ends. Line, area, and sparkline keep their series colours, so `createRenderer([line])` carries legend layout and not the ramp. A missing heatmap cell is a hatched card, not the low stop. Each named scheme's low stop stays at least 3:1 against the Soft card (`#f5f5f7`) and the midnight card (`#0c0c0c`).
- A heatmap with `encoding.x`, `encoding.y`, and `encoding.color` is a grid. A calendar heatmap is a date `x` plus `color`, or `mark.layout: "calendar"`. `mark.weeks` on a grid warns CK3012. With no `size`, calendar cells stay 12px. A fixed size grows them, but they stay square or at most 1.5:1 and cap at 32px; extra width centres the grid. The last column is the week of the latest day. The colour legend sits under the first week. `mark.curve` defaults to `monotone`, which is monotone-x and does not overshoot a spike. `smooth`, `spline`, and `basis` repair to `monotone`. `mark.glow: true` paints a blurred understroke on line, sparkline, and combo; the filter is omitted unless it is set. Title, subtitle, axis titles, explicit ticks, `scale.domain`, and annotations paint on every cartesian chart, including area-range, bar-range, and errorbar. A colour-rule point within CIE76 delta-E 25 of a series colour in that theme, including a line stroke, shifts to a distinct shade, and the rule is named when a legend is already shown. On a combo the point stays that rule colour as an outline.
- Histogram bins `encoding.x` (`mark.bins` default 8, `mark.binWidth`, or `mark.bin` of count, width, sturges, sqrt, or fd). `encoding.y` is a pre-binned count. `mark.binLabel: true` prints the bin count at the top right, clear of the y ticks. Omit it and that label stays off. Boxplot uses `encoding.x` and observation `encoding.y`. Radar uses `encoding.x` and one or more `encoding.y` fields. Funnel uses `encoding.x` (stage) and `encoding.y`. `mark.shape` defaults to `"trapezoid"`: stages share edges and the width tapers with the value. `"bar"` draws centered rounded bars. Treemap uses `encoding.x`, `encoding.y`, and optional `encoding.color`. Leaves in a group use tints of that group's series color. Nested `children`, `encoding.path`, or `encoding.id` with `encoding.parent` draw nested levels; a flat treemap stays one level. Siblings in a branch shift lightness and keep a gap. A leaf label uses the ink that clears 4.5:1 against its fill, and the formatted value sits under the name when the tile fits it. Sunburst uses that same hierarchy and the same label ink, as concentric rings (`mark.innerRadius`, `mark.depth`) from `@chartkitdev/core/charts/sunburst`. Sankey uses `encoding.source`, `encoding.target`, and `encoding.y`. Bullet uses `encoding.x`, `encoding.y`, optional `encoding.target`, and `mark.ranges`. Waterfall uses `encoding.x` and delta `encoding.y`; `mark.total` names a field that marks an absolute total. These eight types render from `@chartkitdev/core/extra`, or from `@chartkitdev/core/charts/<type>` one at a time. `area-range` draws a band between low and high, with an optional centre line (`mark.line: false` draws the band only). A band layered with that line uses the line colour: the wider interval is a lighter fill and the inner one is stronger, with no outline unless `mark.stroke` is true. `mark.strokeDash` dashes the line where the band starts. A `color` on the band keeps that colour. A combo y item with `mark: "range"` and `lo`/`hi` paints that band under the other series. `bar-range` draws a floating bar from low to high. `errorbar` draws whiskers on a point (`mark.error: "point"`) or a bar (`"bar"`), from low and high or from `encoding.error` as ± around y. `arearange`, `columnrange`, and `errorbars` repair to those types. They render from `@chartkitdev/core/extra` or `@chartkitdev/core/charts/<type>` one at a time, so `createRenderer([line])` does not include them. Adapters load that chart module when `spec.type` needs it. Their SSR entry imports `@chartkitdev/core/extra` statically. `radial-bar` draws categories around a circle; length is the radius, and `mark.stack` `stack` or `percent` runs outward. `rose` keeps equal angles and maps the value to the radius (polar area, nightingale). Both take `layout.coordinate` `polar`, load from `@chartkitdev/core/charts/<type>` or `extra`, and stay out of `createRenderer([line])`. `polar` and `radialBar` repair to `radial-bar`. `polarArea`, `nightingale`, and `rose-chart` repair to `rose`. A polar coordinate on a bar repairs to `radial-bar`, and on a pie or donut to `rose`. Negative radii, a hole past 0.85, a gap past 8 degrees, and a radius domain that excludes zero are CK3073–CK3080.
- Gantt, timeline, quadrant, venn, and journey use the same on-demand path. Mermaid for those five is `@chartkitdev/core/mermaid/phase4`, or `fromMermaidAsync` on the base entry. `validate()` accepts those five names and warns CK1011; `validateAsync()` loads the field rules. `validatePhase4()` and `repairPhase4()` from `@chartkitdev/core/validate/phase4` check them (CK1400–CK1412). Gantt takes start plus end or duration, status done/active/crit, dependencies, milestones, progress, and a today marker. Timeline takes events and period spans. Quadrant takes x/y in a domain (default 0..1) and `quadrants`: top-left, top-right, bottom-left, bottom-right. `subtitle` stays a subtitle. Venn takes 2 or 3 sets; two are area-proportional and three are approximate. Journey takes sections, steps, a 1–5 score, and actors.

## line

```json
{
  "version": "1",
  "type": "line",
  "data": [
    { "quarter": "Q1", "units": 40 },
    { "quarter": "Q2", "units": 55 },
    { "quarter": "Q3", "units": 48 }
  ],
  "encoding": { "x": "quarter", "y": "units" },
  "a11y": { "alt": "Units peaked in Q2." }
}
```

## bar

```json
{
  "version": "1",
  "type": "bar",
  "data": [
    { "lane": "A", "stops": 12 },
    { "lane": "B", "stops": 7 },
    { "lane": "C", "stops": 15 }
  ],
  "encoding": { "x": "lane", "y": "stops" },
  "a11y": { "alt": "Lane C has the most stops." }
}
```

## pie

```json
{
  "version": "1",
  "type": "pie",
  "data": [
    { "wood": "Oak", "boards": 8 },
    { "wood": "Pine", "boards": 5 },
    { "wood": "Maple", "boards": 3 }
  ],
  "encoding": { "x": "wood", "y": "boards" },
  "mark": { "labels": true, "padAngle": 1.5 },
  "a11y": { "alt": "Oak is the largest share of boards." }
}
```

## donut

```json
{
  "version": "1",
  "type": "donut",
  "data": [
    { "wood": "Oak", "boards": 8 },
    { "wood": "Pine", "boards": 5 },
    { "wood": "Maple", "boards": 3 }
  ],
  "encoding": { "x": "wood", "y": "boards" },
  "a11y": { "alt": "Oak is the largest share of boards." }
}
```

## stacked-area

```json
{
  "version": "1",
  "type": "stacked-area",
  "data": [
    { "year": "2022", "rail": 20, "road": 30 },
    { "year": "2023", "rail": 24, "road": 28 }
  ],
  "encoding": { "x": "year", "y": ["rail", "road"] },
  "a11y": { "alt": "Road stayed larger than rail." }
}
```

## scatter

```json
{
  "version": "1",
  "type": "scatter",
  "data": [
    { "temp": 16, "yieldKg": 3 },
    { "temp": 22, "yieldKg": 5 },
    { "temp": 27, "yieldKg": 4 }
  ],
  "encoding": { "x": "temp", "y": "yieldKg" },
  "a11y": { "alt": "Yield is highest at 22 degrees." }
}
```

## combo

```json
{
  "version": "1",
  "type": "combo",
  "data": [
    { "week": "W1", "orders": 30, "rate": 0.4 },
    { "week": "W2", "orders": 36, "rate": 0.55 }
  ],
  "encoding": {
    "x": "week",
    "y": [
      { "field": "orders", "mark": "bar" },
      { "field": "rate", "mark": "line", "axis": "y2" }
    ]
  },
  "axes": { "y2": { "title": "Fill rate" } },
  "a11y": { "alt": "Orders and the fill rate both rose." }
}
```

## heatmap

```json
{
  "version": "1",
  "type": "heatmap",
  "data": [
    { "bin": "A", "band": "Low", "level": 1 },
    { "bin": "B", "band": "Low", "level": 4 },
    { "bin": "A", "band": "High", "level": 2 }
  ],
  "encoding": { "x": "bin", "y": "band", "color": "level" },
  "a11y": { "alt": "Bin B in the low band is the darkest cell." }
}
```

## gauge

```json
{
  "version": "1",
  "type": "gauge",
  "metric": { "label": "Capacity", "value": 64, "min": 0, "max": 100 },
  "a11y": { "alt": "Capacity is 64 out of 100." }
}
```

## kpi

`metric.thresholds` is `{value, color}` steps. The surface uses the last step at or below `metric.value`.

```json
{
  "version": "1",
  "type": "kpi",
  "metric": { "label": "Tickets", "value": 18, "delta": -0.05 },
  "a11y": { "alt": "Open tickets are 18, slightly down." }
}
```

## sparkline

```json
{
  "version": "1",
  "type": "sparkline",
  "data": [4, 6, 5, 9, 8],
  "a11y": { "alt": "The sparkline ends higher than it starts." }
}
```

## mini-area

```json
{
  "version": "1",
  "type": "mini-area",
  "data": [2, 3, 3, 6, 5],
  "a11y": { "alt": "The mini area rises, then eases." }
}
```

## progress-ring

`mark.rings` draws concentric rings, outer first. Each item is `{value, max, color, label}`. Without it, the ring is `metric`.

```json
{
  "version": "1",
  "type": "progress-ring",
  "metric": { "label": "Done", "value": 3, "min": 0, "max": 8 },
  "a11y": { "alt": "3 of 8 items are done." }
}
```

## spike

```json
{
  "version": "1",
  "type": "spike",
  "data": [
    { "slot": "t1", "hits": 0 },
    { "slot": "t2", "hits": 6 },
    { "slot": "t3", "hits": 1 }
  ],
  "encoding": { "x": "slot", "y": "hits" },
  "a11y": { "alt": "Hits spike at t2." }
}
```

## candlestick

`encoding.volume` names the volume field. Those bars sit under the candles.

```json
{
  "version": "1",
  "type": "candlestick",
  "data": [
    { "day": "D1", "open": 5, "high": 7, "low": 4, "close": 6 },
    { "day": "D2", "open": 6, "high": 6, "low": 3, "close": 4 }
  ],
  "encoding": { "x": "day", "open": "open", "high": "high", "low": "low", "close": "close" },
  "a11y": { "alt": "The second session closed below its open." }
}
```

## histogram

```json
{
  "version": "1",
  "type": "histogram",
  "data": [
    { "score": 1 },
    { "score": 2 },
    { "score": 2 },
    { "score": 8 }
  ],
  "encoding": { "x": "score" },
  "mark": { "bins": 2 },
  "a11y": { "alt": "Scores cluster at the low end." }
}
```

## boxplot

```json
{
  "version": "1",
  "type": "boxplot",
  "data": [
    { "group": "A", "value": 1 },
    { "group": "A", "value": 3 },
    { "group": "A", "value": 9 },
    { "group": "B", "value": 2 },
    { "group": "B", "value": 4 },
    { "group": "B", "value": 5 }
  ],
  "encoding": { "x": "group", "y": "value" },
  "a11y": { "alt": "Group A stretches higher than group B." }
}
```

## strip

```json
{"version":"1","type":"strip","data":[{"g":"A","v":1},{"g":"A","v":4},{"g":"B","v":2},{"g":"B","v":3}],"encoding":{"x":"v","y":"g"},"a11y":{"alt":"A spreads wider."}}
```

## streamgraph

The baseline moves. `mark.streamOffset` is `wiggle` unless set to `center`, `zero`, or `expand`. Layer names stay whole.

```json
{
  "version": "1",
  "type": "streamgraph",
  "data": [
    { "year": "2020", "fiction": 20, "history": 12 },
    { "year": "2022", "fiction": 22, "history": 30 }
  ],
  "encoding": { "x": "year", "y": ["fiction", "history"] },
  "a11y": { "alt": "History overtook fiction. The baseline is not zero." }
}
```

## tree

One parent per node. `mark.tree` `cluster` lines the leaves up. `mark.orient` is `LR`, `RL`, `TB`, or `BT`. Names are not shortened.

```json
{
  "version": "1",
  "type": "tree",
  "data": [
    { "id": "Support", "parent": "" },
    { "id": "Inbox", "parent": "Support" },
    { "id": "Docs", "parent": "Support" }
  ],
  "encoding": { "id": "id", "parent": "parent" },
  "a11y": { "alt": "Support has Inbox and Docs." }
}
```

## density

The rows are the sample. `mark.bandwidth` `auto` is Scott's rule. `encoding.color` draws one curve per group.

```json
{
  "version": "1",
  "type": "density",
  "data": [{ "wait": 12 }, { "wait": 15 }, { "wait": 40 }],
  "encoding": { "x": "wait" },
  "a11y": { "alt": "Most waits sit near 15, with a tail to 40." }
}
```

## radar

```json
{
  "version": "1",
  "type": "radar",
  "data": [
    { "spoke": "Speed", "car": 4, "bike": 2 },
    { "spoke": "Cost", "car": 2, "bike": 5 },
    { "spoke": "Ease", "car": 3, "bike": 4 }
  ],
  "encoding": { "x": "spoke", "y": ["car", "bike"] },
  "a11y": { "alt": "The bike scores higher on cost and ease." }
}
```

## funnel

```json
{
  "version": "1",
  "type": "funnel",
  "data": [
    { "stage": "Visit", "count": 80 },
    { "stage": "Start", "count": 40 },
    { "stage": "Pay", "count": 12 }
  ],
  "encoding": { "x": "stage", "y": "count" },
  "a11y": { "alt": "12 of 80 visits pay." }
}
```

## treemap

```json
{
  "version": "1",
  "type": "treemap",
  "data": [
    { "name": "Oak", "size": 8, "group": "Wood" },
    { "name": "Pine", "size": 5, "group": "Wood" },
    { "name": "Steel", "size": 6, "group": "Metal" }
  ],
  "encoding": { "x": "name", "y": "size", "color": "group" },
  "a11y": { "alt": "Oak is the largest tile." }
}
```

## sankey

```json
{
  "version": "1",
  "type": "sankey",
  "data": [
    { "from": "Source", "to": "Mill", "flow": 10 },
    { "from": "Mill", "to": "Shop", "flow": 6 }
  ],
  "encoding": { "source": "from", "target": "to", "y": "flow" },
  "a11y": { "alt": "The mill sends flow on to the shop." }
}
```

## bullet

```json
{
  "version": "1",
  "type": "bullet",
  "data": [{ "name": "Revenue", "value": 275, "target": 250, "good": 300 }],
  "encoding": { "x": "name", "y": "value", "target": "target" },
  "mark": { "ranges": ["good"] },
  "a11y": { "alt": "Revenue is past its target." }
}
```

## waterfall

```json
{
  "version": "1",
  "type": "waterfall",
  "data": [
    { "step": "Open", "amount": 120, "total": true },
    { "step": "Won", "amount": 40 },
    { "step": "Close", "amount": 160, "total": true }
  ],
  "encoding": { "x": "step", "y": "amount" },
  "a11y": { "alt": "The close is 160." }
}
```

## area-range

```json
{
  "version": "1",
  "type": "area-range",
  "data": [
    { "month": "Jan", "revenue": 40, "lo": 36, "hi": 48 },
    { "month": "Feb", "revenue": 55, "lo": 46, "hi": 66 }
  ],
  "encoding": { "x": "month", "y": "revenue", "low": "lo", "high": "hi" },
  "a11y": { "alt": "Revenue is forecast inside a widening band." }
}
```

## bar-range

```json
{
  "version": "1",
  "type": "bar-range",
  "data": [
    { "month": "Jan", "min": -2, "max": 6 },
    { "month": "Jul", "min": 17, "max": 29 }
  ],
  "encoding": { "x": "month", "low": "min", "high": "max" },
  "a11y": { "alt": "July ranges from 17 to 29." }
}
```

## sunburst

```json
{
  "version": "1",
  "type": "sunburst",
  "data": [
    { "name": "Ads", "children": [{ "name": "Search", "value": 25 }, { "name": "Social", "value": 15 }] }
  ],
  "a11y": { "alt": "Search is most of Ads." }
}
```

## errorbar

```json
{
  "version": "1",
  "type": "errorbar",
  "data": [{ "assay": "Glucose", "mean": 5.2, "lo": 4.9, "hi": 5.5 }],
  "encoding": { "x": "assay", "y": "mean", "low": "lo", "high": "hi" },
  "a11y": { "alt": "Glucose is 5.2, from 4.9 to 5.5." }
}
```

## gantt

```json
{"version":"1","type":"gantt","data":[{"id":"a","task":"Spec","section":"Plan","start":"2026-03-02","end":"2026-03-13","status":"done"},{"id":"b","task":"Ship","start":"2026-04-06","milestone":true,"depends":"a"}],"a11y":{"alt":"Ship follows the spec."}}
```

## timeline

```json
{"version":"1","type":"timeline","data":[{"label":"Founded","date":"2014-06-01"},{"label":"Platform","start":"2024-01-01","end":"2026-01-01","kind":"period"}],"a11y":{"alt":"The company started in 2014."}}
```

## quadrant

```json
{"version":"1","type":"quadrant","quadrants":["Quick wins","Big bets","Fill-ins","Reconsider"],"data":[{"name":"SSO","x":0.2,"y":0.8},{"name":"Reports","x":0.8,"y":0.3}],"encoding":{"x":"x","y":"y"},"a11y":{"alt":"SSO is a quick win."}}
```

## venn

```json
{"version":"1","type":"venn","data":[{"set":"Search","size":12},{"set":"Filters","size":8},{"set":"Search+Filters","size":3}],"a11y":{"alt":"Search and filters overlap."}}
```

## journey

```json
{"version":"1","type":"journey","data":[{"section":"Pay","step":"Enter card","score":2,"actors":"Shopper"}],"a11y":{"alt":"Entering a card scores 2."}}
```

## radial-bar

Categories around a circle. Length is the radius. This chart is in `@chartkitdev/core/extra`, not in `@chartkitdev/core/all` until `adopt()`.

```json
{
  "version": "1",
  "type": "radial-bar",
  "data": [
    { "desk": "Music", "minutes": 40 },
    { "desk": "Talk", "minutes": 22 }
  ],
  "encoding": { "x": "desk", "y": "minutes" },
  "a11y": { "alt": "Music runs longer than talk." }
}
```

## rose

Equal angles. The radius is the value. Same load path as radial-bar.

```json
{
  "version": "1",
  "type": "rose",
  "data": [
    { "place": "Hale", "listeners": 42 },
    { "place": "Quay", "listeners": 56 }
  ],
  "encoding": { "x": "place", "y": "listeners" },
  "a11y": { "alt": "Quay has the larger share." }
}
```

## bar-list

Ranked rows. Not registered on `@chartkitdev/core/all` or `@chartkitdev/core/extra`. Import `@chartkitdev/core/charts/bar-list`.

```json
{
  "version": "1",
  "type": "bar-list",
  "data": [
    { "page": "/pricing", "visits": 1840 },
    { "page": "/docs", "visits": 1420 }
  ],
  "encoding": { "x": "page", "y": "visits" },
  "a11y": { "alt": "Pricing leads the page list." }
}
```

## React components (not the JSON spec)

`@chartkitdev/react` exports dashboard components. Props such as `dataKey`, `leftAxis`, and `value` on `GaugeChart` are not spec keys. To render a spec, use `<Chart spec={...} />`.

`@chartkitdev/vue`, `@chartkitdev/svelte`, `@chartkitdev/astro`, `@chartkitdev/solid`, `@chartkitdev/qwik`, `@chartkitdev/angular`, `@chartkitdev/vanilla`, and `@chartkitdev/element` render this same spec. Vue SSR and SvelteKit include the SVG. The Astro component validates the spec and prints static SVG, and ships no client script unless `client` is set. Solid SSR includes the SVG and hydrates with `mount()`. Qwik prints static SVG, then calls `mount()` in a visible task. Angular's standalone `<ck-chart>` writes the SVG during SSR and calls `mount()` from `afterNextRender`. `mount(element, spec)` returns `{ update(spec), destroy() }`. `<chart-kit>` reads the same spec from a property, an attribute, or a child JSON script. None of them add spec keys. Install the element with `npm install @chartkitdev/element`. Maps are `npm install @chartkitdev/geo`, which is not part of this package.
