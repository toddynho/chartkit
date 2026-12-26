# Raw drawing access

ChartKit: **none**

Draw directly on the canvas/SVG with library coordinates

Matrix status: `none`. Verification: `source-review` (strong).

static string; no coordinate API; probe hit reviewed: match is walker ctx variable

No spec snippet. ChartKit does not support this feature.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ~getPixelForValue | dts-grep (weak) | chart.js/dist/types/index.d.ts:1371 |
| Recharts | native | usePlotArea | dts-path (strong) | recharts/types/hooks.d.ts:324 v3 hooks expose scales |
| Apache ECharts | native | ECharts.convertToPixel | dts-path (strong) | echarts/types/dist/echarts.d.ts:9139 |
| Highcharts | native | Chart.renderer | dts-path (strong) | highcharts/highcharts.d.ts:113676 |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | native | Line.layers | dts-path (strong) | @nivo/line/dist/types/types.d.ts:171 layer receives scales |
| Victory | native | VictoryCommonProps.dataComponent | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:9 A custom dataComponent receives the scale and position props, scored like Nivo layers. The types show the prop only. |
| visx | native | createLinearScale | dts-indirect (weak) | @visx/scale/lib/scales/linear.d.ts:4 you own the scales. Indirect source: the linear scale factory; you build the colour scale or drawing code yourself. |
| ApexCharts | native | ApexPluginAPI.scales | dts-path (strong) | apexcharts/types/apexcharts.d.ts:1114 Plugin layer plus scales.x()/y() give drawing in data coordinates. |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | ~render | dts-grep (weak) | @observablehq/plot/src/mark.d.ts:139 |
| Vega-Lite | none | — | dts-absence (absence) | — |
| AG Charts | none | — | probe-review (absence) | — Hits are internal module contexts (ctx) in ag-charts-community; no drawing access on the public API. Hits not read one by one. |
| amCharts 5 | native | IGraphicsSettings.draw | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Graphics.d.ts:87 |
| Google Charts | native | ~getChartLayoutInterface | dts-grep (weak) | @types/google.visualization/index.d.ts:653 |
| uPlot | native | uPlot.valToPos | dts-path (strong) | uplot/dist/uPlot.d.ts:117 |
| TradingView Lightweight Charts | native | ISeriesApi.priceToCoordinate | dts-path (strong) | lightweight-charts/dist/typings.d.ts:2359 |
| MUI X Charts | native | useXScale | dts-path (strong) | @mui/x-charts/hooks/useScale.d.ts:10 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — Hits are diagnostic context parameters. |
| AntV G2 | native | CompositionNode.getCoordinate | dts-path (strong) | @antv/g2/lib/api/composition.d.ts:26 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
