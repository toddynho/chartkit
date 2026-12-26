# Icicle / partition

ChartKit: **none**

Rectangular hierarchy partition

Matrix status: `none`. Verification: `dts-absence` (absence).

No spec snippet. ChartKit does not support this feature.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | manual | series.type=custom | dts-mechanism (weak) | echarts/types/src/chart/custom/CustomSeries.d.ts:208 |
| Highcharts | manual | SVGRenderer | dts-mechanism (weak) | highcharts/highcharts.d.ts:115777 |
| Plotly.js | native | trace.type=icicle | dts-path (strong) | plot-schema.json#traces.icicle The icicle trace is in the 4.3.1 plot-schema; the docs page cited before (plotly.com/javascript/icicle-charts/) now returns 404. |
| Nivo | native | Icicle | dts-path (strong) | @nivo/icicle/dist/types/Icicle.d.ts:4 |
| Victory | none | — | dts-absence (absence) | — |
| visx | native | Partition | dts-path (strong) | @visx/hierarchy/lib/hierarchies/Partition.d.ts:26 |
| ApexCharts | native | chart.type=icicle | dts-path (strong) | apexcharts/types/apexcharts.d.ts:1984 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | manual | ~render | dts-mechanism (weak) | @observablehq/plot/src/mark.d.ts:139 |
| Vega-Lite | manual | TopLevelSpec.layer | dts-mechanism (weak) | vega-lite/build/spec/layer.d.ts:27 |
| AG Charts | none | — | dts-absence (absence) | — |
| amCharts 5 | native | Partition | dts-path (strong) | @amcharts/amcharts5/.internal/charts/hierarchy/Partition.d.ts:70 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | MarkTypes=partition | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:13 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
