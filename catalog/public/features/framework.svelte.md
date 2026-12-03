# Svelte

ChartKit: **native**

Svelte integration

Matrix status: `native`. Verification: `dts-grep` (weak).

@chartkitdev/svelte

Source: chartkit:packages/core/schema/chartkit.schema.json:5

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | plugin | — | npm (weak) | — |
| Highcharts | plugin | — | npm (weak) | — |
| Plotly.js | manual | layout.shapes | dts-mechanism (weak) | plot-schema.json#layout.layoutAttributes.shapes |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | plugin | — | npm (weak) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | manual | ~render | dts-mechanism (weak) | @observablehq/plot/src/mark.d.ts:139 |
| Vega-Lite | plugin | — | npm (weak) | — |
| AG Charts | manual | AgCharts.create | dts-mechanism (weak) | ag-charts-types/dist/types/src/api/agCharts.d.ts:5 No official Svelte package (React, Angular and Vue only). Call AgCharts.create() on mount. |
| amCharts 5 | manual | Graphics | dts-mechanism (weak) | @amcharts/amcharts5/.internal/core/render/Graphics.d.ts:162 |
| Google Charts | manual | LineChart.draw | dts-mechanism (weak) | @types/google.visualization/index.d.ts:751 No Svelte wrapper found on npm (svelte-google-charts does not exist, checked 2026-11-28). Call draw() on mount. |
| uPlot | manual | Options.hooks | dts-mechanism (weak) | uplot/dist/uPlot.d.ts:394 |
| TradingView Lightweight Charts | manual | ICustomSeriesPaneView | dts-mechanism (weak) | lightweight-charts/dist/typings.d.ts:1862 |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | manual | Mermaid.render | dts-mechanism (weak) | mermaid/dist/mermaidAPI.d.ts:82 No official wrapper (no @mermaid-js/svelte on npm, checked 2026-11-28). Call mermaid.render() on mount. |
| AntV G2 | manual | register | dts-mechanism (weak) | @antv/g2/lib/api/library.d.ts:4 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
