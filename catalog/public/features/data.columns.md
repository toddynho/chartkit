# Columnar arrays

ChartKit: **native**

Data as one array per field (structure of arrays)

Matrix status: `native`. Verification: `dts-path` (strong).

data.columns for 10k+ points

Source: chartkit:packages/core/src/generated/schema.ts:59

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ChartConfiguration.data.labels, ChartConfiguration.data.datasets.data | dts-path (strong) | chart.js/dist/types/index.d.ts:3903, chart.js/dist/types/index.d.ts:3867 |
| Recharts | none | — | dts-absence (absence) | — rows only |
| Apache ECharts | native | dataset.source | dts-path (strong) | echarts/types/dist/shared.d.ts:5301 2D array or column object |
| Highcharts | native | series.data | dts-path (strong) | highcharts/options/arcdiagram.d.ts:1025 number arrays per series |
| Plotly.js | native | trace.x, trace.y | dts-path (strong) | plot-schema.json#traces.{bar,box,candlestick,carpet,cone,contour,…}.attributes.x, plot-schema.json#traces.{bar,box,carpet,cone,contour,funnel,…}.attributes.y |
| Nivo | none | — | probe-review (absence) | — Hits are grid column counts for waffle and calendar layouts. Data props take arrays of records. |
| Victory | none | — | dts-absence (absence) | — rows only |
| visx | none | — | probe-review (absence) | — Hits are GridColumns components. Shapes take an array with accessor functions. |
| ApexCharts | native | series.data, xaxis.categories | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2787, apexcharts/types/apexcharts.d.ts:5287 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | ChannelValue | dts-path (strong) | @observablehq/plot/src/channel.d.ts:134 columnar via {length} + typed arrays |
| Vega-Lite | none | — | probe-review (absence) | — Hits are facet and legend column counts. Inline data is an array of records. Hits not read one by one. |
| AG Charts | none | — | probe-review (absence) | — Hits are internal data-model columns. AgChartOptions.data is an array of row objects. Hits not read one by one. |
| amCharts 5 | none | — | probe-review (absence) | — Hits are the bundled xlsx types and column series. Data is an array of row objects. Hits not read one by one. |
| Google Charts | partial | DataTable | dts-path (strong) | @types/google.visualization/index.d.ts:141 column-defined table |
| uPlot | native | uPlot.AlignedData | dts-path (strong) | uplot/dist/uPlot.d.ts:220 [xs, ys1, ys2] typed arrays |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | LineChart.series.data, LineChart.xAxis.data | dts-path (strong) | @mui/x-charts/models/seriesType/line.d.mts:36, @mui/x-charts/models/axis.d.mts:513 |
| Mermaid (chart-ish diagrams only) | native | MermaidConfig.xyChart | dts-indirect (weak) | mermaid/dist/config.type.d.ts:361 x-axis [..] and line [..] arrays. Indirect source: the xychart config section; the diagram text and theme carry this, and no config member names it. |
| AntV G2 | none | — | probe-review (absence) | — Hits are an internal helper and a comment. Data is an array of records. |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
