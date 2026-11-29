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
| Recharts | native | ~usePlotArea\|useXAxisScale | dts-grep (weak) | recharts/types/index.d.ts:135 v3 hooks expose scales |
| Apache ECharts | native | ~convertToPixel\|graphic | dts-grep (weak) | echarts/types/src/core/echarts.d.ts |
| Highcharts | native | ~SVGRenderer\|toPixels | dts-grep (weak) | highcharts/highcharts.src.d.ts |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | native | Line.layers | dts-path (strong) | @nivo/line/dist/types/types.d.ts:171 layer receives scales |
| Victory | native | VictoryCommonProps.dataComponent | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:9 A custom dataComponent receives the scale and position props, scored like Nivo layers. The types show the prop only. |
| visx | native | ~scaleLinear | dts-grep (weak) | @visx/scale/lib/index.d.ts:3 you own the scales |
| ApexCharts | native | ApexPluginAPI.scales | dts-path (strong) | apexcharts/types/apexcharts.d.ts:1114 Plugin layer plus scales.x()/y() give drawing in data coordinates. |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | ~render | dts-grep (weak) | @observablehq/plot/src/mark.d.ts:139 |
| Vega-Lite | none | — | dts-absence (absence) | — |
| AG Charts | none | — | probe-review (absence) | — Hits are internal module contexts (ctx) in ag-charts-community; no drawing access on the public API. Hits not read one by one. |
| amCharts 5 | native | ~valueToPosition\|Graphics | dts-grep (weak) | @amcharts/amcharts5/index.d.ts:18 |
| Google Charts | native | ~getChartLayoutInterface | dts-grep (weak) | @types/google.visualization/index.d.ts:653 |
| uPlot | native | ~valToPos\|posToVal | dts-grep (weak) | uplot/dist/uPlot.d.ts:114 |
| TradingView Lightweight Charts | native | ~priceToCoordinate\|timeToCoordinate | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:1848 |
| MUI X Charts | native | ~useXScale\|useYScale\|useDrawingArea | dts-grep (weak) | @mui/x-charts/hooks/useScale.d.ts:10 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — Hits are diagnostic context parameters. |
| AntV G2 | native | ~getCoordinate\|getScale | dts-grep (weak) | @antv/g2/lib/api/mark.d.ts:20 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
