# Plugin system

ChartKit: **none**

Register plugins/modules that hook into the lifecycle

Matrix status: `none`. Verification: `dts-absence` (absence).

no plugin API; types load via open()/core/load

No spec snippet. ChartKit does not support this feature.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | Plugin, Chart.register | dts-path (strong) | chart.js/dist/types/index.d.ts:861, chart.js/dist/types/index.d.ts:602 Chart.register(plugin) |
| Recharts | partial | Customized | dts-path (strong) | recharts/types/component/Customized.d.ts:30 component composition instead of plugins |
| Apache ECharts | native | use | dts-path (strong) | echarts/types/dist/echarts.d.ts:3345 echarts.use([...]) modules + registerTransform/registerLayout |
| Highcharts | native | addEvent | dts-path (strong) | highcharts/highcharts.d.ts:116686 modules + Highcharts.wrap / addEvent |
| Plotly.js | native | ~register | dts-grep (weak) | @types/plotly.js/index.d.ts:544 Plotly.register (internal modules) |
| Nivo | partial | Line.layers | dts-path (strong) | @nivo/line/dist/types/types.d.ts:171 custom layers |
| Victory | partial | VictoryChart | dts-indirect (weak) | victory-chart/dist/victory-chart.d.cts:3 composition. Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| visx | partial | Group | dts-indirect (weak) | @visx/group/lib/Group.d.ts:15 composition. Indirect source: the SVG group primitive; this follows from composing your own SVG, and nothing in the types names it. |
| ApexCharts | native | ApexCharts.registerPlugin | dts-path (strong) | apexcharts/types/apexcharts.d.ts:501 Weave plugin platform (hooks afterParse, afterScales, draw, afterUpdate, destroy). |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | initializer | dts-path (strong) | @observablehq/plot/src/transforms/basic.d.ts:108 custom transforms/initializers |
| Vega-Lite | none | — | dts-absence (absence) | — compile to Vega for extension |
| AG Charts | native | AgChartParams.modules | dts-path (strong) | ag-charts-types/dist/types/src/api/chartParams.d.ts:17 ModuleRegistry |
| amCharts 5 | unknown | — | unverified (unknown) | — Not decided: no line in the 5.24.1 types and no docs page shows this (pointer review, 2026-12-03). amCharts ships plugin modules (exporting, sliceGrouper, colorPicker, json) but no plugin registration or lifecycle-hook API. Grepped plugin and register in .internal/**/*.d.ts: only class doc comments, stock registerClass (serialization class map), map registerProjection and the Root registry; docs concepts/plugins answers 404. |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | native | Options.plugins | dts-path (strong) | uplot/dist/uPlot.d.ts:396 |
| TradingView Lightweight Charts | native | ISeriesApi.attachPrimitive | dts-path (strong) | lightweight-charts/dist/typings.d.ts:2601 primitives/plugins API |
| MUI X Charts | native | ChartsContainerProps.plugins | dts-path (strong) | @mui/x-charts/context/ChartsProvider/ChartsProvider.types.d.ts:25 |
| Mermaid (chart-ish diagrams only) | native | ~registerExternalDiagrams | dts-grep (weak) | mermaid/dist/mermaid.d.ts:85 external diagram registration |
| AntV G2 | native | register | dts-path (strong) | @antv/g2/lib/api/library.d.ts:4 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
