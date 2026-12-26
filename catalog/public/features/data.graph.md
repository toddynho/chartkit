# Node/link (graph) data input

ChartKit: **native**

Nodes + links for sankey/network

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:603, chartkit:packages/core/src/generated/schema.ts:621

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | probe-review (absence) | — Both hits are linkScales(). Graph charts come from the chartjs-chart-graph plugin, scored under the chart types. |
| Recharts | native | Sankey.data, Sankey.data.links | dts-path (strong) | recharts/types/chart/Sankey.d.ts:142, recharts/types/chart/Sankey.d.ts:75 |
| Apache ECharts | native | series.links, series.nodes | dts-path (strong) | echarts/types/dist/shared.d.ts:11633, echarts/types/dist/shared.d.ts:11631 |
| Highcharts | native | Highcharts.SeriesSankeyOptions.nodes | dts-path (strong) | highcharts/options/sankey.d.ts:1058 series.nodes + data [from,to,weight] |
| Plotly.js | native | trace.link, trace.node | dts-path (strong) | plot-schema.json#traces.{sankey}.attributes.link, plot-schema.json#traces.{sankey}.attributes.node |
| Nivo | native | Sankey.data, SankeyDataProps.data.links | dts-path (strong) | @nivo/sankey/dist/types/types.d.ts:62, @nivo/sankey/dist/types/types.d.ts:64 |
| Victory | none | — | dts-absence (absence) | — |
| visx | native | Sankey, Graph.links | dts-path (strong) | @visx/sankey/lib/Sankey.d.ts:52, @visx/network/lib/types.d.ts:10 |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | none | — | probe-review (absence) | — The one hit is a dataflow consistency check. |
| AG Charts | native | AgSankeySeriesOptionsKeys.fromKey | dts-path (strong) | ag-charts-types/dist/types/src/series/standalone/sankeyOptions.d.ts:114 |
| amCharts 5 | native | IFlowSettings.sourceIdField | dts-path (strong) | @amcharts/amcharts5/.internal/charts/flow/Flow.d.ts:53 |
| Google Charts | native | Sankey | dts-path (strong) | @types/google.visualization/index.d.ts:1783 rows [from, to, weight] |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | SankeyChart, SankeyData.links | dts-path (strong) | @mui/x-charts-pro/SankeyChart/SankeyChart.d.mts:31, @mui/x-charts-pro/SankeyChart/sankey.types.d.ts:143 |
| Mermaid (chart-ish diagrams only) | native | MermaidConfig.sankey | dts-indirect (weak) | mermaid/dist/config.type.d.ts:369 Indirect source: the sankey config section; sankey input is CSV text of source, target and value. |
| AntV G2 | native | ~links | dts-grep (weak) | @antv/g2/lib/spec/mark.d.ts:93 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
