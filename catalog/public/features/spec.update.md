# Incremental update API

ChartKit: **native**

Update an existing chart with a new spec/options

Matrix status: `native`. Verification: `dts-grep` (weak).

mount(el, spec).update(spec)

Source: chartkit:packages/core/schema/chartkit.schema.json:1947

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | Chart.update | dts-path (strong) | chart.js/dist/types/index.d.ts:564 |
| Recharts | partial | LineChart | dts-indirect (weak) | recharts/types/chart/LineChart.d.ts:9 React re-render. Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| Apache ECharts | native | SetOptionOpts.notMerge | dts-path (strong) | echarts/types/dist/echarts.d.ts:8976 notMerge / replaceMerge |
| Highcharts | native | Chart.update | dts-path (strong) | highcharts/highcharts.d.ts:114043 chart.update(options) |
| Plotly.js | native | react | dts-path (strong) | @types/plotly.js/index.d.ts:536 Plotly.react |
| Nivo | partial | Line | dts-indirect (weak) | @nivo/line/dist/types/Line.d.ts:4 Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| Victory | partial | VictoryChart | dts-indirect (weak) | victory-chart/dist/victory-chart.d.cts:3 Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| visx | partial | LinePath | dts-indirect (weak) | @visx/shape/lib/shapes/LinePath.d.ts:18 Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| ApexCharts | native | ~updateOptions | dts-grep (weak) | apexcharts/types/apexcharts.d.ts:175 |
| Tremor (npm) | partial | LineChart | dts-indirect (weak) | @tremor/react/dist/index.d.ts:130 Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| Observable Plot | none | — | dts-absence (absence) | — re-render whole plot |
| Vega-Lite | plugin | — | npm (weak) | — re-embed or changesets via vega View |
| AG Charts | native | AgTypedChartInstance.updateDelta | dts-path (strong) | ag-charts-types/dist/types/src/chartBuilderOptions.d.ts:102 |
| amCharts 5 | native | Entity.setAll | dts-path (strong) | @amcharts/amcharts5/.internal/core/util/Entity.d.ts:628 |
| Google Charts | native | google.visualization.ChartWrapper.setOptions | dts-path (strong) | @types/google.visualization/index.d.ts:83 |
| uPlot | native | uPlot.setData | dts-path (strong) | uplot/dist/uPlot.d.ts:74 |
| TradingView Lightweight Charts | native | IChartApiBase.applyOptions | dts-path (strong) | lightweight-charts/dist/typings.d.ts:1753 |
| MUI X Charts | partial | LineChart | dts-indirect (weak) | @mui/x-charts/LineChart/LineChart.d.mts:88 Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/mermaidAPI.d.ts:82 No chart instance to update; calling render() again redraws from text. Hits are config and database setters. Hits not read one by one. |
| AntV G2 | native | ~options | dts-grep (weak) | @antv/g2/lib/api/runtime.d.ts:46 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
