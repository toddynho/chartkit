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
| Chart.js | native | ChartOptions.devicePixelRatio | dts-path (strong) | chart.js/dist/types/index.d.ts:1718 |
| Recharts | partial | Surface | dts-indirect (weak) | recharts/types/container/Surface.d.ts:26 Indirect source: SVG output scales with the display; there is no pixel-ratio declaration. |
| Apache ECharts | native | EChartsInitOpts.devicePixelRatio | dts-path (strong) | echarts/types/dist/echarts.d.ts:9018 |
| Highcharts | partial | BoostOptions.pixelRatio | dts-path (strong) | highcharts/highcharts.d.ts:5572 |
| Plotly.js | native | config.plotGlPixelRatio | dts-path (strong) | plot-schema.json#config.plotGlPixelRatio |
| Nivo | native | LineCanvasProps.pixelRatio | dts-path (strong) | @nivo/line/dist/types/types.d.ts:204 |
| Victory | partial | Path | dts-indirect (weak) | victory-core/dist/victory-primitives/path.d.cts:3 Indirect source: SVG output scales with the display; there is no pixel-ratio declaration. |
| visx | partial | Group | dts-indirect (weak) | @visx/group/lib/Group.d.ts:15 Indirect source: SVG output scales with the display; there is no pixel-ratio declaration. |
| ApexCharts | partial | ApexChart.renderer=svg | dts-indirect (weak) | apexcharts/types/apexcharts.d.ts:2349 Indirect source: the default SVG renderer scales with the display; there is no pixel-ratio declaration. |
| Tremor (npm) | partial | — | doc-cited (weak) | — Same page: built on Recharts (SVG); no pixel-ratio option is declared in dist/index.d.ts (searched pixel, dpr, ratio) |
| Observable Plot | unknown | — | unverified (unknown) | — Not decided: no line in the 0.6.19 types; the docs could not be checked for it (pointer review, 2026-12-03). no pixel-ratio option or type exists: searched devicePixelRatio, pixelRatio, svg in src/**/*.d.ts (only RasterOptions.pixelSize, unrelated); the bundle reads window.devicePixelRatio once, internally, for a half-pixel crisp-edge offset; output is SVG (see render.svg); docs site not readable (bot checkpoint) |
| Vega-Lite | plugin | — | npm (weak) | — scaleFactor |
| AG Charts | native | ~pixelRatio\|devicePixelRatio | dts-grep (weak) | ag-charts-types/dist/types/src/serverSideRenderingOptions.d.ts:13 |
| amCharts 5 | native | IRootSettings.useSafeResolution | dts-path (strong) | @amcharts/amcharts5/.internal/core/Root.d.ts:60 |
| Google Charts | partial | — | doc-cited (weak) | — SVG output scales with the display (docs fetched 2026-11-28); no pixel-ratio option. |
| uPlot | native | ~pxRatio\|devicePixelRatio | dts-grep (weak) | uplot/dist/uPlot.d.ts:164 |
| TradingView Lightweight Charts | native | — | doc-cited (weak) | — Docs page explains media vs bitmap coordinate spaces and the device pixel ratio, with horizontalPixelRatio / verticalPixelRatio given to renderers; no option exists in the types. |
| MUI X Charts | partial | ChartImageExportOptions.pixelRatio | dts-indirect (weak) | @mui/x-charts-pro/internals/plugins/useChartProExport/useChartProExport.types.d.ts:79 only pixelRatio declaration is on the pro image export (defaults to devicePixelRatio); on-screen rendering is SVG. Indirect source: pixelRatio exists only on the Pro image export; on-screen rendering is SVG. |
| Mermaid (chart-ish diagrams only) | unknown | — | unverified (unknown) | — Not decided: no line in the 12.4.0 types; the docs could not be checked for it (pointer review, 2026-12-03). No devicePixelRatio or resolution option in config.type.d.ts, mermaid.d.ts or mermaidAPI.d.ts (searched pixelRatio, devicePixel, dpr, resolution, scale; documentation not checked); output is SVG only (RenderResult.svg), which does not itself show DPR handling. |
| AntV G2 | unknown | ~devicePixelRatio | unverified (unknown) | — Not decided: devicePixelRatio does not appear in @antv/g2 5.4.8. The canvas is created by @antv/g-canvas, which was not verified. |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
