# Choropleth map

ChartKit: **native**

Regions coloured by value

Matrix status: `native`. Verification: `source-review` (strong).

@chartkitdev/geo, not in the line or all bundles. No tiles, no pan/zoom, no US counties, no NUTS-2. Small states missing from Natural Earth 110m, including Malta, are points.

Source: packages/geo/src/render.ts

No spec snippet from core `validate()`. `@chartkitdev/geo` renders this type. Install it with `npm install @chartkitdev/geo`. It is not in the line or all bundles. Its own `validate()` reports CK3050–CK3056.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | native | series.type=map | dts-path (strong) | echarts/types/src/chart/map/MapSeries.d.ts:27 |
| Highcharts | native | series.type=map | dts-path (strong) | highcharts/options/map.d.ts:1221 Highcharts Maps |
| Plotly.js | native | trace.type=choropleth | dts-path (strong) | plot-schema.json#traces.choropleth |
| Nivo | native | Choropleth | dts-path (strong) | @nivo/geo/index.d.ts:133 |
| Victory | none | — | dts-absence (absence) | — |
| visx | native | Mercator, AlbersUsa | dts-path (strong) | @visx/geo/lib/projections/Mercator.d.ts:6, @visx/geo/lib/projections/AlbersUsa.d.ts:6 |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | geo | dts-path (strong) | @observablehq/plot/src/marks/geo.d.ts:57 |
| Vega-Lite | native | mark=geoshape | dts-path (strong) | vega-lite/build/spec/unit.d.ts:19 |
| AG Charts | native (ent) | series.type=map-shape | dts-path (strong) | ag-charts-types/dist/types/src/series/topology/mapShapeOptions.d.ts:54 |
| amCharts 5 | native | MapPolygonSeries | dts-path (strong) | @amcharts/amcharts5/.internal/charts/map/MapPolygonSeries.d.ts:52 |
| Google Charts | native | GeoChart | dts-path (strong) | @types/google.visualization/index.d.ts:366 |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native (premium) | MapShapeSeriesType.colorAxisId | dts-path (strong) | @mui/x-charts-premium/models/seriesType/mapShape.d.ts:47 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | ~geoPath | dts-grep (weak) | @antv/g2/lib/index.d.ts:185 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
