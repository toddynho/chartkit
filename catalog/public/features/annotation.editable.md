# Interactive / draggable annotations

ChartKit: **none**

User can draw, drag or edit annotations

Matrix status: `none`. Verification: `dts-absence` (absence).

No spec snippet. ChartKit does not support this feature.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | partial | GraphicComponentBaseElementOption.draggable | dts-path (strong) | echarts/types/dist/echarts.d.ts:1310 Elements of the graphic component can be made draggable. markLine and markPoint cannot, and there are no drawing tools. Hits not read one by one. |
| Highcharts | native | AnnotationsOptions.draggable | dts-path (strong) | highcharts/highcharts.d.ts:2346 annotations draggable + Stock tools |
| Plotly.js | native | config.edits, config.editable | dts-path (strong) | plot-schema.json#config.edits, plot-schema.json#config.editable |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | none | — | dts-absence (absence) | — |
| visx | native | EditableAnnotation | dts-path (strong) | @visx/annotation/lib/components/EditableAnnotation.d.ts:32 |
| ApexCharts | native | annotations.xaxis.draggable | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2977 Draggable annotations; needs the ink feature import. |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | none | — | dts-absence (absence) | — |
| AG Charts | native (ent) | AgBaseCartesianChartOptions.annotations | dts-path (strong) | ag-charts-types/dist/types/src/chart/cartesianOptions.d.ts:181 financial chart toolbar drawing |
| amCharts 5 | native | DrawingSeries | dts-path (strong) | @amcharts/amcharts5/.internal/charts/stock/drawing/DrawingSeries.d.ts:88 stock drawing tools |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | plugin | ~ISeriesPrimitive | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:4806 drawing tools via plugins |
| MUI X Charts | none | — | probe-review (absence) | — The one hit is a substring in the tooltip cell's styled-component props. |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | none | — | dts-absence (absence) | — |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
