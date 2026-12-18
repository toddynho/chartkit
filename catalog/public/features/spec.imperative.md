# Imperative / builder API

ChartKit: **none**

Charts built by calling methods

Matrix status: `none`. Verification: `dts-absence` (absence).

No spec snippet. ChartKit does not support this feature.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | Chart | dts-path (strong) | chart.js/dist/types/index.d.ts:529 new Chart + update() |
| Recharts | none | — | probe-review (absence) | — Hits are a comment and animateNewValues. React components only. |
| Apache ECharts | native | ECharts.setOption | dts-path (strong) | echarts/types/dist/echarts.d.ts:9082 |
| Highcharts | native | Chart.addSeries | dts-path (strong) | highcharts/highcharts.d.ts:113803 |
| Plotly.js | native | newPlot | dts-path (strong) | @types/plotly.js/index.d.ts:496 |
| Nivo | none | — | probe-review (absence) | — Hits are substrings (lineWidth). React components only. Hits not read one by one. |
| Victory | none | — | probe-review (absence) | — Hits are component constructor signatures. React components only. Hits not read one by one. |
| visx | none | — | probe-review (absence) | — The one hit is a ResizeObserver constructor type. |
| ApexCharts | native | ~updateSeries\|appendSeries | dts-grep (weak) | apexcharts/types/apexcharts.d.ts:187 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | plot | dts-path (strong) | @observablehq/plot/src/plot.d.ts:434 function composition |
| Vega-Lite | none | — | probe-review (absence) | — Hits are rename methods on the compiler model. |
| AG Charts | native | AgTypedChartInstance.update | dts-path (strong) | ag-charts-types/dist/types/src/chartBuilderOptions.d.ts:90 |
| amCharts 5 | native | Entity.new | dts-path (strong) | @amcharts/amcharts5/.internal/core/util/Entity.d.ts:725 Class.new(root, settings); children.push |
| Google Charts | native | ~draw | dts-grep (weak) | @types/google.visualization/index.d.ts:61 |
| uPlot | native | ~uPlot | dts-grep (weak) | uplot/dist/uPlot.d.ts:1 |
| TradingView Lightweight Charts | native | ~createChart\|addSeries | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:212 |
| MUI X Charts | none | — | probe-review (absence) | — Hits are a typed-array constructor parameter and newProps in animation hooks. React components only. |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/mermaidAPI.d.ts:82 Text DSL only; the API renders a string. Hits are parser instances and substrings. |
| AntV G2 | native | API | dts-path (strong) | @antv/g2/lib/api/extend.d.ts:13 chainable API chart.interval().encode() |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
