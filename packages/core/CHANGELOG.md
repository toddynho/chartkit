# Changelog

## Unreleased

## 0.5.2

- **Security:** Escaped Sankey node labels (`esc(fit(name, 96, 12))`) so special characters such as `&` render safely and split-tag payloads across node names cannot inject markup into SVG output (including through `@chartkitdev/markdown`).
- **Security:** Replaced prefix-only color checks in `paintLike()`, `colorOverride()`, and ChartKit Cloud's `readBackground()`/`explicitBackground()` with a full CSS color validator (`isCssColor()` / `isSafePaint()`), and applied validation and attribute escaping across `paint()`, `literalPaint()`, `cssVar()`, `theme.tokens.series`/`lines`, `mark.palette`, `axes.*.line.color`, custom color scale ranges, `data-ck-intent`, and tooltip swatch styles. Non-color labels such as `#1 Region` are now treated as categories instead of colors.
- **Security:** Restricted `animation.easing` in `data-ck-intent` to safe identifier characters and escaped `data-ck-intent` in `density`, `streamgraph`, and `tree` renderers.
- **Security (ChartKit Cloud):** Escaped plate fills and added strict `Content-Security-Policy` headers on `/s` share pages and all `image/svg+xml` responses.

## 0.5.1

- Soft, the default theme, now starts with blue, coral and mint. All eight series keep their order across lines, fills and map markers in light and dark mode. Each solid colour clears 3:1 on both Soft backgrounds in its scheme. The plot stays transparent. Use `--ck-series-N`, `--ck-line-N` or `theme.tokens` to override the defaults.
- Light and dark Soft colours now carry through Canvas mini-areas, numeric maps, replay charts and downloads. To lock a chart to Soft dark, use `theme: { preset: "soft", mode: "dark" }`. The existing `theme: { mode: "dark" }` Midnight shortcut still works when Midnight is registered.
- KPI cards show unchanged values without an arrow. Labels and deltas adapt to threshold fills. Journey scores keep their expressions readable in dark mode.
- Soft uses neutral grey gridlines and labels, with white or graphite surfaces for KPI cards and tooltips. Area fills start at 15% opacity and fade to transparent. Lines are 2.35px wide (2px in compact charts), with round keys in the legend. Axis labels grow to 11.5px on charts at least 480×240. Pie and donut charts keep the same palette at 640×360 as at other sizes.
- Tooltips separate the heading from the values, align numbers with tabular figures and skip duplicate headings. A finer guide and outlined markers highlight the active points. Tree and streamgraph tooltips also follow keyboard focus.
- Line, bar, stacked-area and combo default to 640×320 when the spec has no `size` (was 640×240).
- A category axis shows up to twelve labels when they fit, so twelve months are no longer thinned to six.
- Donut and pie: the legend sits beside the ring when that leaves the larger ring, with the percent next to the name; long names keep a legend underneath. The centre total scales to the hole. Its caption is the y channel's `title`, or "Total" when there is none. A raw field name is no longer shown.
- A line with a single point, or a point between two gaps, draws as a dot.
- A value label past the tip of a stacked bar segment takes its ink from the segment it lands on. Inside labels on pie and donut slices take the slice ink.
- Soft heatmaps use a blue gradient. Higher values darken in light mode and brighten in dark mode. Diverging scales run from blue through neutral grey to orange. Empty cells and sunburst outside labels follow dark mode.
- Race counters display numeric years without thousands separators.

## 0.5.0

- Smaller install: 2.8 MB packed, 12.1 MB unpacked (was 3.7 MB and 15.7 MB). The ESM `charts/*`, `themes/*` and helper entries share code through `dist/chunk-*.js`. Import paths, types and the CJS files are unchanged. Two things follow for ESM: chart entries loaded on demand no longer each carry a renderer, and `fromMermaidAsync` from `@chartkitdev/core/mermaid` now returns gantt, timeline, journey, venn and quadrant specs (the built `mermaid/phase4` entry used to register into its own copy of the parser; the CJS build still does).
- Odds replay, prototype. `createOddsReplay` draws step lines for a two-outcome market and replays them with `frame(t)`. The y axis fits the series (`scale: "fit"`) or locks to 0–100 (`"unit"`). `theme` is `light` or `dark`. `exportLineRace` records it. The builder switch is on `/race`.
- Line chart race, prototype. `@chartkitdev/core/race` exports `createLineRace` and `frame(t)`. `t` runs from 0 to 1 and each call returns one SVG, so playback and export share a frame. It is not a spec `type` and it is not in the line bundle. `exportLineRace` writes an MP4 in browsers that can encode H.264, otherwise WebM. The builder is at `/race` on the site.
- Presets `tape`, `kite`, `mustard`, and `violet`. Tape and Kite are the named ideas. Mustard (`#ca8a04`) and Violet (`#6d28d9`) freeze the light and dark output of `createTheme`. Import them from `@chartkitdev/core/themes/<name>` or `@chartkitdev/core/themes/all`. They are not in the line bundle.
- `createTheme({ brand })` and `theme: { brand: "#hex" }` derive a light and a dark preset, then adjust for contrast and for deuteranopia and protanopia. `validate` and `repair` canonicalize the hex (CK3085). The colour math stays in `@chartkitdev/core/themes/brand`, off the line bundle.
- `colorsFromSvg` reads SVG fills. `sampleImageData` reads pixels. `colorsFromBitmap` samples a browser canvas at 48px. Node does not decode PNG or JPEG.
- `createTheme().textures` suggests riso for Mustard and Violet. Pattern tiles are not painted.
- The line entry does not import these themes. `@chartkitdev/core/all` registers tape, kite, mustard, and violet with the other named presets.
- Motion is in beta. The API may change. `motion: "auto"` opts an update into a 320ms ease-out. Omitted and `"none"` stay still, which is the default. `render()` and export ignore it, so SSR and PNG/SVG export stay still. The runtime lives in the interact chunk. Bundled alone it is 4,478 bytes gzip. Morphs stop above 2,000 rows. A same-length canvas window strokes in place.
- Minimal `createRenderer([...])` setups now need `import "@chartkitdev/core/features"` for annotations, color rules, headlines, tooltip chrome, line labels and the midnight, refined and editorial themes.
- Themes can also be imported individually from `@chartkitdev/core/themes/<name>`.
