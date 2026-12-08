# Vue

ChartKit: **native**

Official or widely used Vue integration

Matrix status: `native`. Verification: `dts-grep` (weak).

Source: chartkit:packages/core/schema/chartkit.schema.json:5

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | plugin | — | npm (weak) | — |
| Highcharts | plugin | — | npm (weak) | — |
| Plotly.js | manual | newPlot | dts-indirect (weak) | @types/plotly.js/index.d.ts:496 Indirect source: no official wrapper for this framework; call Plotly.newPlot on mount. |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | plugin | — | npm (weak) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | manual | plot | dts-indirect (weak) | @observablehq/plot/src/plot.d.ts:434 Indirect source: no official wrapper; call plot() on mount and append the element it returns. |
| Vega-Lite | manual | compile | dts-indirect (weak) | vega-lite/build/compile/compile.d.ts:50 Indirect source: no official wrapper for this framework; compile the spec and mount the Vega view yourself (usually with vega-embed). |
| AG Charts | plugin | — | npm (weak) | — |
| amCharts 5 | manual | Root.new | dts-indirect (weak) | @amcharts/amcharts5/.internal/core/Root.d.ts:504 Indirect source: no wrapper; create the Root on mount and dispose it on unmount. |
| Google Charts | plugin | — | npm (weak) | — |
| uPlot | plugin | — | npm (weak) | — |
| TradingView Lightweight Charts | manual | createChart | dts-indirect (weak) | lightweight-charts/dist/typings.d.ts:212 Indirect source: no official wrapper; call createChart on mount and remove the chart on unmount. |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | manual | Mermaid.render | dts-mechanism (weak) | mermaid/dist/mermaidAPI.d.ts:82 No official wrapper (no @mermaid-js/vue on npm, checked 2026-11-28). Call mermaid.render() on mount. |
| AntV G2 | manual | Chart | dts-indirect (weak) | @antv/g2/lib/api/chart.d.ts:6 Indirect source: no official wrapper for this framework; create a Chart on mount and destroy it on unmount. |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
