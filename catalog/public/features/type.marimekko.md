# Marimekko / variable-width bar

ChartKit: **none**

Bars with width proportional to a second measure

Matrix status: `none`. Verification: `dts-absence` (absence).

No spec snippet. ChartKit does not support this feature.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | manual | series.type=custom | dts-mechanism (weak) | echarts/types/src/chart/custom/CustomSeries.d.ts:208 |
| Highcharts | native | series.type=variwide | dts-path (strong) | highcharts/options/variwide.d.ts:1422 |
| Plotly.js | partial | trace.width | dts-path (strong) | plot-schema.json#traces.{bar,barpolar,box,funnel,violin,waterfall}.attributes.width per-bar width array |
| Nivo | native | Marimekko | dts-path (strong) | @nivo/marimekko/dist/types/Marimekko.d.ts:4 |
| Victory | manual | VictoryBarProps.dataComponent | dts-mechanism (weak) | victory-core/dist/victory-util/common-props.d.cts:9 |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | manual | rect | dts-indirect (weak) | @observablehq/plot/src/marks/rect.d.ts:244 rect with stacked x intervals (documented). Indirect source: built from the rect mark with stacked x intervals, not from a custom render function; there is no dedicated mark. |
| Vega-Lite | manual | TopLevelSpec.layer | dts-mechanism (weak) | vega-lite/build/spec/layer.d.ts:27 |
| AG Charts | none | — | dts-absence (absence) | — No marimekko or variable-width bar series and no custom-draw hook in the types (formatters and itemStyler only), so the assessed manual has no mechanism. |
| amCharts 5 | manual | Graphics | dts-mechanism (weak) | @amcharts/amcharts5/.internal/core/render/Graphics.d.ts:162 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | manual | register | dts-mechanism (weak) | @antv/g2/lib/api/library.d.ts:4 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
