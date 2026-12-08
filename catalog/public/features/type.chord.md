# Chord / dependency wheel

ChartKit: **none**

Flows between groups around a circle

Matrix status: `none`. Verification: `dts-absence` (absence).

No spec snippet. ChartKit does not support this feature.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | native | series.type=chord | dts-path (strong) | echarts/types/src/chart/chord/ChordSeries.d.ts:55 |
| Highcharts | native | series.type=dependencywheel | dts-path (strong) | highcharts/options/dependencywheel.d.ts:1012 |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | native | Chord | dts-path (strong) | @nivo/chord/dist/types/Chord.d.ts:2 |
| Victory | none | — | dts-absence (absence) | — |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 @visx/chord not in this install |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | manual | ~render | dts-mechanism (weak) | @observablehq/plot/src/mark.d.ts:139 |
| Vega-Lite | manual | TopLevelSpec.layer | dts-mechanism (weak) | vega-lite/build/spec/layer.d.ts:27 |
| AG Charts | native (ent) | series.type=chord | dts-path (strong) | ag-charts-types/dist/types/src/series/standalone/chordOptions.d.ts:9 |
| amCharts 5 | native | ChordDirected | dts-path (strong) | @amcharts/amcharts5/.internal/charts/flow/ChordDirected.d.ts:29 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — The one hit is gitGraph mainBranchOrder (substring match). No chord diagram directory in dist/diagrams. |
| AntV G2 | native | MarkTypes=chord | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:13 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
