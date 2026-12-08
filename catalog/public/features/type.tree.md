# Tree / org chart / dendrogram

ChartKit: **native**

Hierarchical node-link layout

Matrix status: `native`. Verification: `dts-path` (strong).

Tidy and cluster. Dots, not boxes.

Source: chartkit:packages/core/src/charts/tree.ts

No spec snippet. This row is not a single option that `validate()` can show.
## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — tree/dendrogram controllers |
| Recharts | none | — | probe-review (absence) | — All hits are Treemap types. No node-link tree component. |
| Apache ECharts | native | series.type=tree | dts-path (strong) | echarts/types/dist/shared.d.ts:11176 |
| Highcharts | native | series.type=organization, series.type=treegraph | dts-path (strong) | highcharts/options/organization.d.ts:1118, highcharts/options/abands.d.ts:1386 |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | native | Tree | dts-path (strong) | @nivo/tree/dist/types/Tree.d.ts:4 |
| Victory | none | — | dts-absence (absence) | — |
| visx | native | Tree, Cluster | dts-path (strong) | @visx/hierarchy/lib/hierarchies/Tree.d.ts:42, @visx/hierarchy/lib/hierarchies/Cluster.d.ts:39 |
| ApexCharts | plugin | — | npm (weak) | — separate ApexTree product |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | tree, cluster | dts-path (strong) | @observablehq/plot/src/marks/tree.d.ts:44, @observablehq/plot/src/marks/tree.d.ts:56 |
| Vega-Lite | none | — | probe-review (absence) | — The one hit is a dataflow optimizer class. |
| AG Charts | native (ent) | series.type=organization | dts-path (strong) | ag-charts-types/dist/types/src/series/standalone/organizationOptions.d.ts:10 |
| amCharts 5 | native | Tree | dts-path (strong) | @amcharts/amcharts5/.internal/charts/hierarchy/Tree.d.ts:82 |
| Google Charts | native | OrgChart | dts-path (strong) | @types/google.visualization/index.d.ts:1678 |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | probe-review (absence) | — Both hits are the aria-haspopup literal "tree" in SVG prop types. |
| Mermaid (chart-ish diagrams only) | unknown | — | conflict (unknown) | — Not decided: Mermaid 12.4.0 ships mindmap and treeView diagrams (config.type.d.ts), which are hierarchical, but this matrix scores Mermaid on chart-like diagrams only (README caveat). |
| AntV G2 | native | MarkTypes=tree | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:13 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
