# Lifecycle hooks / events

ChartKit: **native**

beforeDraw, afterRender etc.

Matrix status: `native`. Verification: `dts-grep` (weak).

DOM CustomEvents only

Source: chartkit:packages/core/schema/chartkit.schema.json:1900

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | Plugin.beforeDraw, Plugin.afterDraw | dts-path (strong) | chart.js/dist/types/index.d.ts:1061, chart.js/dist/types/index.d.ts:1069 |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | native | ~rendered\|finished | dts-grep (weak) | echarts/types/src/util/animation.d.ts:30 chart.on('finished') |
| Highcharts | native | chart.events.render, chart.events.load | dts-path (strong) | highcharts/highcharts.d.ts:6185, highcharts/highcharts.d.ts:6154 |
| Plotly.js | native | ~plotly_afterplot | dts-grep (weak) | @types/plotly.js/index.d.ts:432 |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | native | VictoryChart.events | dts-path (strong) | victory-chart/dist/victory-chart.d.cts:18 |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | native | chart.events.mounted, chart.events.updated | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2054, apexcharts/types/apexcharts.d.ts:2055 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | none | — | dts-absence (absence) | — |
| AG Charts | native | ~seriesNodeClick\|listeners | dts-grep (weak) | ag-charts-community/dist/types/src/core/eventsHub.d.ts |
| amCharts 5 | native | ~events\|framestarted | dts-grep (weak) | @amcharts/amcharts5/stock.d.ts:1 |
| Google Charts | native | ~addListener | dts-grep (weak) | @types/google.visualization/index.d.ts:1470 google.visualization.events.addListener for ready, error and select events (event names are strings and are not in the types). |
| uPlot | native | Options.hooks.draw, Options.hooks.ready | dts-path (strong) | uplot/dist/uPlot.d.ts:1171, uplot/dist/uPlot.d.ts:1174 |
| TradingView Lightweight Charts | native | ~subscribeCrosshairMove | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:1723 |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | native | ~postRenderCallback | dts-grep (weak) | mermaid/dist/mermaid.d.ts:32 |
| AntV G2 | native | ~afterrender\|on | dts-grep (weak) | @antv/g2/lib/index.d.ts |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
