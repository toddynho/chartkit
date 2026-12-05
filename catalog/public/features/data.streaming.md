# Streaming / realtime append

ChartKit: **native**

Append points and shift window efficiently

Matrix status: `native`. Verification: `dts-path` (strong).

mount().append(rows, { window }) adds points, keeps a sliding window, and redraws in place

Source: chartkit:packages/vanilla/src/index.ts:22

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — |
| Recharts | partial | LineChart.data | dts-path (strong) | recharts/types/util/types.d.ts:1294 re-render with new data |
| Apache ECharts | native | ECharts.appendData | dts-path (strong) | echarts/types/dist/echarts.d.ts:9224 |
| Highcharts | native | Series.addPoint | dts-path (strong) | highcharts/highcharts.d.ts:115165 addPoint(point, redraw, shift) |
| Plotly.js | native | ~extendTraces | dts-grep (weak) | @types/plotly.js/index.d.ts:523 |
| Nivo | partial | Line.data | dts-path (strong) | @nivo/line/dist/types/types.d.ts:85 |
| Victory | partial | VictoryLine.data | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:8 |
| visx | partial | LinePath.data | dts-path (strong) | @visx/shape/lib/shapes/LinePath.d.ts:6 |
| ApexCharts | native | ~appendData | dts-grep (weak) | apexcharts/types/apexcharts.d.ts:207 |
| Tremor (npm) | partial | LineChart.data | dts-path (strong) | @tremor/react/dist/index.d.ts:56 |
| Observable Plot | none | — | dts-absence (absence) | — static render; re-render plot() |
| Vega-Lite | plugin | — | npm (weak) | — vega View changeset streaming |
| AG Charts | partial | AgTypedChartInstance.applyTransaction | dts-path (strong) | ag-charts-types/dist/types/src/chartBuilderOptions.d.ts:108 chart.update / updateDelta |
| amCharts 5 | native | ListData.push | dts-path (strong) | @amcharts/amcharts5/.internal/core/util/List.d.ts:190 data.push |
| Google Charts | partial | google.visualization.LineChart.draw | dts-path (strong) | @types/google.visualization/index.d.ts:751 redraw with new DataTable |
| uPlot | native | ~setData | dts-grep (weak) | uplot/dist/uPlot.d.ts:74 |
| TradingView Lightweight Charts | native | ISeriesApi.update | dts-path (strong) | lightweight-charts/dist/typings.d.ts:2466 update(bar) appends or replaces last bar |
| MUI X Charts | partial | LineChart.series | dts-path (strong) | @mui/x-charts/LineChart/LineChart.d.mts:26 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/mermaidAPI.d.ts:82 No append API; a chart is re-rendered from text. Hits are SVG append helpers. |
| AntV G2 | partial | ~changeData | dts-grep (weak) | @antv/g2/lib/api/mark.d.ts:12 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
