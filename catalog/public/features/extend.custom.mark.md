# Custom marks / series renderers

ChartKit: **none**

Define a new mark type or drawing routine

Matrix status: `none`. Verification: `source-review` (strong).

probe hit reviewed: match is CustomEvent emit

No spec snippet. ChartKit does not support this feature.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ~DatasetController | dts-grep (weak) | chart.js/dist/types/index.d.ts:161 custom controllers |
| Recharts | native | Bar.shape, Customized | dts-path (strong) | recharts/types/cartesian/Bar.d.ts:173, recharts/types/component/Customized.d.ts:30 |
| Apache ECharts | native | ~renderItem | dts-grep (weak) | echarts/types/src/extension.d.ts:10 custom series |
| Highcharts | native | ~seriesType | dts-grep (weak) | highcharts/highcharts-autoload.src.d.ts:1143 Highcharts.seriesType() |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | native | Line.layers | dts-path (strong) | @nivo/line/dist/types/types.d.ts:171 |
| Victory | native | VictoryBar.dataComponent | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:9 |
| visx | native | Group | dts-path (strong) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | native | ApexPluginAPI.layer | dts-path (strong) | apexcharts/types/apexcharts.d.ts:1113 A plugin draws into its own layer on the draw hook. There is no custom series type registry. |
| Tremor (npm) | none | — | probe-review (absence) | — Hits are customTooltip props; no custom series or shape prop. Hits not read one by one. |
| Observable Plot | native | ~render | dts-grep (weak) | @observablehq/plot/src/mark.d.ts:139 custom render function on any mark |
| Vega-Lite | none | — | probe-review (absence) | — Hits are custom sort and custom format types. No custom mark API. |
| AG Charts | none | — | probe-review (absence) | — Hits are an internal grouping function and a legend marker flag. No custom series API. |
| amCharts 5 | native | Graphics | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Graphics.d.ts:162 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | native | Options.series.paths | dts-path (strong) | uplot/dist/uPlot.d.ts:920 |
| TradingView Lightweight Charts | native | ~ICustomSeriesPaneView\|addCustomSeries | dts-grep (weak) | lightweight-charts/dist/typings.d.ts |
| MUI X Charts | native | ChartsContainer | dts-path (strong) | @mui/x-charts/ChartsContainer/ChartsContainer.d.mts:34 compose primitives with hooks |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:48 No custom plot type for xychart. Hits are gitGraph and icon options. |
| AntV G2 | native | ~register\|shape | dts-grep (weak) | @antv/g2/lib/index.d.ts:84 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
