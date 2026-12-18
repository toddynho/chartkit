# Network / force graph

ChartKit: **none**

Nodes and edges laid out by force or other algorithm

Matrix status: `none`. Verification: `dts-absence` (absence).

No spec snippet. ChartKit does not support this feature.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | native | series.type=graph | dts-path (strong) | echarts/types/dist/shared.d.ts:11176 |
| Highcharts | native | series.type=networkgraph | dts-path (strong) | highcharts/options/networkgraph.d.ts:1114 |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | native | Network | dts-path (strong) | @nivo/network/dist/types/Network.d.ts:4 |
| Victory | none | — | dts-absence (absence) | — |
| visx | native | Graph | dts-path (strong) | @visx/network/lib/Graph.d.ts:15 |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | manual | dot | dts-indirect (weak) | @observablehq/plot/src/marks/dot.d.ts:112 d3-force + dot/link (documented). Indirect source: built from the dot and link marks over a d3-force layout you compute, not from a custom render function; there is no dedicated mark. |
| Vega-Lite | none | — | dts-absence (absence) | — |
| AG Charts | unknown | — | unverified (unknown) | — Not decided: no line in the 14.3.0 types; the docs could not be checked for it (pointer review, 2026-12-03). There is no network series type in 14.3.0; networkOptions.d.ts only declares AgNetworkSeriesTreeLayout, a tree layout mixed into the organization series. Searched network, force, graph, nodes, links in ag-charts-types and read the AgStandaloneSeriesOptions union (organization, pyramid, treemap, sunburst, sankey, chord). No docs page was found for a network series. |
| amCharts 5 | native | ForceDirected | dts-path (strong) | @amcharts/amcharts5/.internal/charts/hierarchy/ForceDirected.d.ts:139 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | MarkTypes=forceGraph | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:13 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
