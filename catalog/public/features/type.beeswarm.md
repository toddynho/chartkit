# Beeswarm / strip plot

ChartKit: **native**

Jittered or packed 1D points

Matrix status: `native`. Verification: `dts-path` (strong).

Strip plot. mark.jitter auto packs dots that would overlap. There is no separate beeswarm type.

Source: packages/core/src/charts/strip.ts

No spec snippet. This row is not a single option that `validate()` can show.
## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | native | XAXisOption.jitter | dts-path (strong) | echarts/types/dist/echarts.d.ts:2655 axis jitter (ECharts 6) |
| Highcharts | native | plotOptions.scatter.jitter | dts-path (strong) | highcharts/options/scatter.d.ts:2838 |
| Plotly.js | partial | trace.boxpoints | dts-path (strong) | plot-schema.json#traces.{box}.attributes.boxpoints box with all points + jitter |
| Nivo | native | SwarmPlot | dts-path (strong) | @nivo/swarmplot/dist/types/SwarmPlot.d.ts:4 |
| Victory | none | — | dts-absence (absence) | — |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | native | ApexPlotOptions.unit.scatter | dts-path (strong) | apexcharts/types/apexcharts.d.ts:4205 unit chart (apexcharts/unit) beeswarm layout |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | dodgeY, dodgeX | dts-path (strong) | @observablehq/plot/src/transforms/dodge.d.ts:74, @observablehq/plot/src/transforms/dodge.d.ts:62 |
| Vega-Lite | partial | Encoding.xOffset | dts-path (strong) | vega-lite/build/encoding.d.ts:23 random offset recipe |
| AG Charts | none | — | dts-absence (absence) | — |
| amCharts 5 | none | — | dts-absence (absence) | — |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | ~beeswarm | dts-grep (weak) | @antv/g2/lib/index.d.ts:88 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
