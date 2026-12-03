# Animated data updates

ChartKit: **native**

Smooth transitions when data changes

Matrix status: `native`. Verification: `dts-grep` (weak).

interact enter/update motion

Source: chartkit:packages/core/src/generated/schema.ts:399

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ~transitions | dts-grep (weak) | chart.js/dist/types/index.d.ts:1814 transitions.active / resize / show / hide |
| Recharts | native | Line.animateNewValues | dts-path (strong) | recharts/types/cartesian/Line.d.ts:65 |
| Apache ECharts | native | EChartsOption.animationDurationUpdate | dts-path (strong) | echarts/types/dist/echarts.d.ts:7681 |
| Highcharts | native | ChartOptions.animation | dts-path (strong) | highcharts/highcharts.d.ts:6275 series.setData animates |
| Plotly.js | native | ~animate | dts-grep (weak) | @types/plotly.js/index.d.ts:545 Plotly.animate |
| Nivo | native | Line.motionConfig | dts-path (strong) | @nivo/line/dist/types/types.d.ts:189 |
| Victory | native | VictoryChart.animate | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:20 onLoad / onExit / onEnter |
| visx | native | AnimatedLineSeries | dts-path (strong) | @visx/xychart/lib/components/series/AnimatedLineSeries.d.ts:3 |
| ApexCharts | native | chart.animations.dynamicAnimation | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2571 |
| Tremor (npm) | partial | LineChart.showAnimation | dts-path (strong) | @tremor/react/dist/index.d.ts:38 |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | none | — | probe-review (absence) | — The one hit is an encode block in the Vega output types. |
| AG Charts | native | AgBaseThemeableChartOptions.animation | dts-path (strong) | ag-charts-types/dist/types/src/chart/chartOptions.d.ts:268 |
| amCharts 5 | native | IComponentSettings.interpolationDuration | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Component.d.ts:78 |
| Google Charts | native | google.visualization.LineChartOptions.animation | dts-path (strong) | @types/google.visualization/index.d.ts:781 |
| uPlot | none | — | probe-review (absence) | — The one hit is a comment on a cursor hook. uPlot does not animate. |
| TradingView Lightweight Charts | none | — | probe-review (absence) | — Hits are update() methods and update markers; data updates are not animated. Hits not read one by one. |
| MUI X Charts | partial | LineChart.skipAnimation | dts-path (strong) | @mui/x-charts/LineChart/LineChart.d.mts:71 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — A chart is re-rendered from text; no transition. Hits are config and database update functions. Hits not read one by one. |
| AntV G2 | native | BaseMark.animate | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:54 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
