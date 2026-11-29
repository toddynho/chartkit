# High-DPI rendering

ChartKit: **partial**

Device pixel ratio handling for crisp canvas

Matrix status: `partial`. Verification: `dts-grep` (weak).

vector output; resolution independent

Source: chartkit:packages/core/src/axis-extra.ts:2

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ~devicePixelRatio | dts-grep (weak) | chart.js/dist/types/index.d.ts:543 |
| Recharts | partial | ~svg | dts-grep (weak) | recharts/types/chart/types.d.ts:12 |
| Apache ECharts | native | ~devicePixelRatio | dts-grep (weak) | echarts/types/src/core/echarts.d.ts:155 |
| Highcharts | partial | ~svg | dts-grep (weak) | highcharts/highcharts.src.d.ts |
| Plotly.js | native | config.plotGlPixelRatio | dts-path (strong) | plot-schema.json#config.plotGlPixelRatio |
| Nivo | native | ~pixelRatio | dts-grep (weak) | @nivo/tree/dist/types/types.d.ts:239 |
| Victory | partial | ~svg | dts-grep (weak) | victory-selection-container/dist/selection-helpers.d.cts |
| visx | partial | ~svg | dts-grep (weak) | @visx/stats/lib/ViolinPlot.d.ts:1 |
| ApexCharts | partial | ~svg | dts-grep (weak) | apexcharts/types/unit-shapes.d.ts:215 |
| Tremor (npm) | partial | ~recharts | dts-grep (weak) | @tremor/react/package.json:32 SVG through Recharts scales with the display; no pixel-ratio option. |
| Observable Plot | partial | ~svg | dts-grep (weak) | @observablehq/plot/src/context.d.ts |
| Vega-Lite | plugin | — | npm (weak) | — scaleFactor |
| AG Charts | native | ~pixelRatio\|devicePixelRatio | dts-grep (weak) | ag-charts-types/dist/types/src/serverSideRenderingOptions.d.ts:13 |
| amCharts 5 | native | ~pixelRatio | dts-grep (weak) | @amcharts/amcharts5/.internal/plugins/exporting/Exporting.d.ts:271 |
| Google Charts | partial | — | doc-cited (weak) | — SVG output scales with the display (docs fetched 2026-11-28); no pixel-ratio option. |
| uPlot | native | ~pxRatio\|devicePixelRatio | dts-grep (weak) | uplot/dist/uPlot.d.ts:164 |
| TradingView Lightweight Charts | native | ~fancy-canvas | dts-grep (weak) | lightweight-charts/package.json:51 The canvas is sized for the device pixel ratio by the fancy-canvas dependency. No option to set; the types do not mention it. |
| MUI X Charts | partial | ~svg | dts-grep (weak) | @mui/x-charts/index.d.ts |
| Mermaid (chart-ish diagrams only) | partial | ~svg | dts-grep (weak) | mermaid/dist/utils.d.ts |
| AntV G2 | unknown | ~devicePixelRatio | unverified (unknown) | — Not decided: devicePixelRatio does not appear in @antv/g2 5.4.8. The canvas is created by @antv/g-canvas, which was not verified. |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
