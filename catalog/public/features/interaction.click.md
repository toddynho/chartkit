# Click events on marks

ChartKit: **native**

Callback with the clicked datum

Matrix status: `native`. Verification: `runtime-probe` (strong).

Host events pointclick, seriesclick, and legendclick carry series, datum, index, x, y, value, and row. Enter or Space on a focused point emits pointclick. These are events, not spec keys.

Source: packages/core/src/interact.ts

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ~onClick | dts-grep (weak) | chart.js/dist/types/index.d.ts:1738 options.onClick + getElementsAtEventForMode |
| Recharts | native | Bar.onClick, LineChart.onClick | dts-path (strong) | recharts/types/cartesian/Bar.d.ts:321, recharts/types/chart/types.d.ts:12 |
| Apache ECharts | native | ECharts.on | dts-path (strong) | echarts/types/dist/echarts.d.ts:366 chart.on('click', handler) |
| Highcharts | native | plotOptions.series.point.events.click | dts-path (strong) | highcharts/highcharts.d.ts:97484 |
| Plotly.js | native | ~plotly_click | dts-grep (weak) | @types/plotly.js/index.d.ts:415 |
| Nivo | native | Bar.onClick | dts-path (strong) | @nivo/bar/dist/types/types.d.ts:133 |
| Victory | native | VictoryBar.events | dts-path (strong) | victory-bar/dist/victory-bar.d.cts:12 |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 DOM events on primitives |
| ApexCharts | native | chart.events.dataPointSelection, chart.events.click | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2063, apexcharts/types/apexcharts.d.ts:2058 |
| Tremor (npm) | native | LineChart.onValueChange | dts-path (strong) | @tremor/react/dist/index.d.ts:74 |
| Observable Plot | manual | plot | dts-indirect (weak) | @observablehq/plot/src/plot.d.ts:434 attach listeners to the SVG. Indirect source: plot() returns an SVG element; you attach your own listeners to it. |
| Vega-Lite | unknown | — | unverified (unknown) | — Not decided: no line in the 6.5.0 types and no docs page shows this (pointer review, 2026-12-03). The click callback is the Vega View API (addEventListener), which is not in the vega-lite package: no match for addEventListener in build/*.d.ts or the schema, and the Vega-Lite docs pages usage/embed.html, docs/parameter.html and ecosystem.html do not show it. Vega-Lite itself only declares click-driven selections (PointSelectionConfig.on). |
| AG Charts | native | AgBaseChartListeners.seriesNodeClick | dts-path (strong) | ag-charts-types/dist/types/src/chart/eventOptions.d.ts:289 |
| amCharts 5 | native | ISpriteEvents.click | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Sprite.d.ts:809 sprite.events.on('click') |
| Google Charts | native | google.visualization.events.addListener | dts-path (strong) | @types/google.visualization/index.d.ts:1470 'select' event |
| uPlot | native | Options.hooks | dts-path (strong) | uplot/dist/uPlot.d.ts:394 |
| TradingView Lightweight Charts | native | IChartApi.subscribeClick | dts-path (strong) | lightweight-charts/dist/typings.d.ts:1667 |
| MUI X Charts | native | LineChart.onMarkClick, BarChart.onItemClick | dts-path (strong) | @mui/x-charts/LineChart/LineChart.d.mts:66, @mui/x-charts/BarChart/BarPlot.d.mts:23 |
| Mermaid (chart-ish diagrams only) | partial | setClickEvent | dts-path (strong) | mermaid/dist/diagrams/gantt/ganttDb.d.ts:34 Gantt tasks only, among the chart-like diagrams: a click directive calls a function (setClickEvent) or opens a link (setLink). Pie, xychart, sankey, quadrant, timeline, venn and journey have no click handling. Flowchart, class and agentflow diagrams also have it, but they are not charts. Was recorded as native with a pointer into a theme file. |
| AntV G2 | native | Runtime.on | dts-path (strong) | @antv/g2/lib/api/runtime.d.ts:49 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
