# Text DSL input

ChartKit: **native**

Charts written in a text syntax

Matrix status: `native`. Verification: `dts-grep` (weak).

Mermaid -> ChartKit spec converter (pie, xychart, sankey, quadrant, gantt, timeline, venn, journey ...)

Source: chartkit:packages/core/src/mermaid-phase4.ts:1

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | none | — | probe-review (absence) | — Hits are a substring (axisExpandSlideTriggerArea). |
| Highcharts | none | — | probe-review (absence) | — Hits are substrings (PlotBandsLabelOptions). Hits not read one by one. |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | none | — | probe-review (absence) | — Hits are substrings (NonMemoizedSlices). |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | probe-review (absence) | — Hits are substrings (enableLegendSlider). |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | none | — | dts-absence (absence) | — |
| AG Charts | none | — | probe-review (absence) | — Hits are substrings (prependsList, appendsList). |
| amCharts 5 | none | — | probe-review (absence) | — The one hit is a substring (backgroundSlice). |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | probe-review (absence) | — Hits are substrings (ChartsLegendSlots). |
| Mermaid (chart-ish diagrams only) | native | Mermaid.render | dts-path (strong) | mermaid/dist/mermaid.d.ts:168 |
| AntV G2 | none | — | probe-review (absence) | — Hits are a venn layout helper (substring). |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
