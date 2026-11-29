# Tile / slippy map base layer

ChartKit: **none**

Raster or vector tile backgrounds

Matrix status: `none`. Verification: `source-review` (strong).

ChartKit geo draws choropleth and point maps and does not draw a tile layer. The earlier probe hit was treemap layout.

No spec snippet. `@chartkitdev/geo` draws choropleth and point maps. It does not draw a tile or slippy base layer.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | none | — | probe-review (absence) | — The one hit is a Treemap comment. |
| Apache ECharts | plugin | — | npm (weak) | — via extensions |
| Highcharts | native | series.type=tiledwebmap | dts-path (strong) | highcharts/options/tiledwebmap.d.ts:359 |
| Plotly.js | native | trace.type=scattermap, trace.type=choroplethmap | dts-path (strong) | plot-schema.json#traces.scattermap, plot-schema.json#traces.choroplethmap |
| Nivo | none | — | probe-review (absence) | — Hits are box-plot quantiles (substring tile). @nivo/geo draws GeoJSON features only. Hits not read one by one. |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | probe-review (absence) | — Hits are treemap tiling methods. Hits not read one by one. |
| ApexCharts | none | — | probe-review (absence) | — Hits are waffle and unit-chart tile options (tileColumns, hexagon tilemap), not map tiles. |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | probe-review (absence) | — Hits are percentile and quantile (substring tile). |
| Vega-Lite | none | — | probe-review (absence) | — Hits are quantile transforms and scales (substring tile). |
| AG Charts | none | — | probe-review (absence) | — Hits are treemap tiles and an internal cache key. Map series have shape and line backgrounds only. Hits not read one by one. |
| amCharts 5 | native | MapRasterSeries | dts-path (strong) | @amcharts/amcharts5/.internal/charts/map/MapRasterSeries.d.ts:101 |
| Google Charts | native | Map | dts-path (strong) | @types/google.visualization/index.d.ts:1441 Google Maps based |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | probe-review (absence) | — Both hits are the SVG stitchTiles attribute. |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | none | — | probe-review (absence) | — Hits are the quantile scale (substring tile). |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
