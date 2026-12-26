# Circle packing

ChartKit: **none**

Nested circles sized by value

Matrix status: `none`. Verification: `dts-absence` (absence).

No spec snippet. ChartKit does not support this feature.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | manual | series.type=custom | dts-mechanism (weak) | echarts/types/src/chart/custom/CustomSeries.d.ts:208 custom series example |
| Highcharts | native | series.type=packedbubble | dts-path (strong) | highcharts/options/packedbubble.d.ts:1301 |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | native | CirclePacking | dts-path (strong) | @nivo/circle-packing/dist/types/CirclePacking.d.ts:4 |
| Victory | none | — | dts-absence (absence) | — |
| visx | native | Pack | dts-path (strong) | @visx/hierarchy/lib/hierarchies/Pack.d.ts:34 |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | manual | ~render | dts-mechanism (weak) | @observablehq/plot/src/mark.d.ts:139 |
| Vega-Lite | manual | TopLevelSpec.layer | dts-mechanism (weak) | vega-lite/build/spec/layer.d.ts:27 |
| AG Charts | none | — | dts-absence (absence) | — |
| amCharts 5 | native | Pack | dts-path (strong) | @amcharts/amcharts5/.internal/charts/hierarchy/Pack.d.ts:59 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | MarkTypes=pack | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:13 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
