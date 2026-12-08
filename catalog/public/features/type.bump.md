# Bump chart

ChartKit: **none**

Rank over time

Matrix status: `none`. Verification: `dts-absence` (absence).

No spec snippet. ChartKit does not support this feature.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | manual | Plugin.afterDatasetsDraw | dts-mechanism (weak) | chart.js/dist/types/index.d.ts:1086 |
| Recharts | manual | Customized | dts-mechanism (weak) | recharts/types/component/Customized.d.ts:30 |
| Apache ECharts | manual | series.type=custom | dts-mechanism (weak) | echarts/types/src/chart/custom/CustomSeries.d.ts:208 |
| Highcharts | manual | SVGRenderer | dts-mechanism (weak) | highcharts/highcharts.d.ts:115777 |
| Plotly.js | manual | layout.shapes | dts-mechanism (weak) | plot-schema.json#layout.layoutAttributes.shapes |
| Nivo | native | Bump, AreaBump | dts-path (strong) | @nivo/bump/dist/types/bump/Bump.d.ts:4, @nivo/bump/dist/types/area-bump/AreaBump.d.ts:4 |
| Victory | manual | VictoryBarProps.dataComponent | dts-mechanism (weak) | victory-core/dist/victory-util/common-props.d.cts:9 |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | manual | line | dts-indirect (weak) | @observablehq/plot/src/marks/line.d.ts:113 line with reversed rank scale (documented example). Indirect source: built from the line mark on a reversed rank scale, not from a custom render function; there is no dedicated mark. |
| Vega-Lite | manual | TopLevelSpec.layer | dts-mechanism (weak) | vega-lite/build/spec/layer.d.ts:27 |
| AG Charts | none | — | dts-absence (absence) | — No bump series type and no custom-draw hook in the types (formatters and itemStyler only), so the assessed manual has no mechanism. |
| amCharts 5 | manual | Graphics | dts-mechanism (weak) | @amcharts/amcharts5/.internal/core/render/Graphics.d.ts:162 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | LineChart.series.curve=bumpX | dts-path (strong) | @mui/x-charts/models/seriesType/line.d.mts:111 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:48 Hits are sequence and C4 renderer position helpers (bumpVerticalPos). |
| AntV G2 | manual | register | dts-mechanism (weak) | @antv/g2/lib/api/library.d.ts:4 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
