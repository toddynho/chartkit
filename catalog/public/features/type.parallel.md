# Parallel coordinates

ChartKit: **none**

Multivariate lines across parallel axes

Matrix status: `none`. Verification: `dts-absence` (absence).

No spec snippet. ChartKit does not support this feature.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | native | series.type=parallel | dts-path (strong) | echarts/types/src/chart/parallel/ParallelSeries.d.ts:19 |
| Highcharts | native | chart.parallelCoordinates | dts-path (strong) | highcharts/highcharts.d.ts:6469 |
| Plotly.js | native | trace.type=parcoords | dts-path (strong) | plot-schema.json#traces.parcoords |
| Nivo | manual | Line.layers | dts-mechanism (weak) | @nivo/line/dist/types/types.d.ts:171 @nivo/parallel-coordinates exists but ships no types in 0.99 |
| Victory | none | — | probe-review (absence) | — Both hits are label orientation values. |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | manual | ~render | dts-mechanism (weak) | @observablehq/plot/src/mark.d.ts:139 |
| Vega-Lite | manual | TopLevelSpec.layer | dts-mechanism (weak) | vega-lite/build/spec/layer.d.ts:27 documented fold/window recipe |
| AG Charts | none | — | probe-review (absence) | — Hits are axis layout flags and the parallel-channel annotation. No parallel-coordinates series. Hits not read one by one. |
| amCharts 5 | none | — | probe-review (absence) | — Hits are the stock-chart parallel channel drawing tool. |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | probe-review (absence) | — Hits are geo projection parallels in the map utilities. |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — The one hit is gitGraph parallelCommits. |
| AntV G2 | native | ~parallel | dts-grep (weak) | @antv/g2/lib/index.d.ts:56 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
