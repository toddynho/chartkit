# Vanilla JS / framework-agnostic core

ChartKit: **native**

Usable without any UI framework

Matrix status: `native`. Verification: `dts-grep` (weak).

@chartkitdev/vanilla mount(el, spec)

Source: chartkit:packages/vanilla/src/global-charts.ts:4

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | Chart | dts-path (strong) | chart.js/dist/types/index.d.ts:529 new Chart(canvas, config) |
| Recharts | none | — | dts-absence (absence) | — React only |
| Apache ECharts | native | init | dts-path (strong) | echarts/types/dist/echarts.d.ts:9240 echarts.init(el) |
| Highcharts | native | chart | dts-path (strong) | highcharts/highcharts.d.ts:116769 Highcharts.chart(el, options) |
| Plotly.js | native | ~newPlot | dts-grep (weak) | @types/plotly.js/index.d.ts:496 |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | native | ~class ApexCharts | dts-grep (weak) | apexcharts/types/apexcharts.d.ts:162 new ApexCharts(el, options) |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | plot | dts-path (strong) | @observablehq/plot/src/plot.d.ts:434 |
| Vega-Lite | plugin | — | npm (weak) | — |
| AG Charts | native | AgChartsApi.create | dts-path (strong) | ag-charts-types/dist/types/src/api/agCharts.d.ts:5 AgCharts.create(options) |
| amCharts 5 | native | Root.new | dts-path (strong) | @amcharts/amcharts5/.internal/core/Root.d.ts:504 am5.Root.new(el) |
| Google Charts | native | LineChart | dts-path (strong) | @types/google.visualization/index.d.ts:750 new google.visualization.LineChart(el) |
| uPlot | native | ~uPlot | dts-grep (weak) | uplot/dist/uPlot.d.ts:1 new uPlot(opts, data, el) |
| TradingView Lightweight Charts | native | ~createChart | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:212 |
| MUI X Charts | none | — | dts-absence (absence) | — React only |
| Mermaid (chart-ish diagrams only) | native | Mermaid.run | dts-path (strong) | mermaid/dist/mermaid.d.ts:173 |
| AntV G2 | native | Chart | dts-path (strong) | @antv/g2/lib/index.d.ts:188 new Chart({container}) |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
