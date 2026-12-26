# SVG output

ChartKit: **native**

Renders to SVG

Matrix status: `native`. Verification: `dts-grep` (weak).

SVG string

Source: chartkit:packages/core/src/axis-extra.ts:2

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — canvas only |
| Recharts | native | Surface | dts-path (strong) | recharts/types/container/Surface.d.ts:26 |
| Apache ECharts | native | EChartsInitOpts.renderer=svg | dts-path (strong) | echarts/types/dist/echarts.d.ts:9017 renderer: 'svg' \| 'canvas' |
| Highcharts | native | SVGRenderer | dts-path (strong) | highcharts/highcharts.d.ts:115777 |
| Plotly.js | native | — | doc-cited (weak) | — The Plotly.js landing page states that most Plotly graphs are drawn with SVG; the types have no renderer option (Icon.svg is a modebar icon). |
| Nivo | native | Line | dts-indirect (weak) | @nivo/line/dist/types/Line.d.ts:4 SVG variants (+Canvas variants). Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| Victory | native | Path | dts-path (strong) | victory-core/dist/victory-primitives/path.d.cts:3 |
| visx | native | Group | dts-indirect (weak) | @visx/group/lib/Group.d.ts:15 Indirect source: the SVG group primitive; this follows from composing your own SVG, and nothing in the types names it. |
| ApexCharts | native | ApexChart.renderer=svg | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2349 |
| Tremor (npm) | native | — | doc-cited (weak) | — Page description states Tremor is built on top of Tailwind CSS and Recharts, and the live examples mount in a recharts-responsive-container; the page does not itself say "SVG" in prose |
| Observable Plot | native | plot | dts-path (strong) | @observablehq/plot/src/plot.d.ts:434 |
| Vega-Lite | plugin | — | npm (weak) | — vega renderer 'svg' |
| AG Charts | none | — | probe-review (absence) | — Canvas renderer. toSVG() and __toSVG() are on internal classes in ag-charts-community, not on the AgChartInstance API in ag-charts-types. |
| amCharts 5 | none | — | probe-review (absence) | — Canvas renderer. Hits are SVG path strings used as shapes and the SVG export format. Hits not read one by one. |
| Google Charts | native | — | doc-cited (weak) | — Docs: charts are rendered using HTML5/SVG (fetched 2026-11-28). |
| uPlot | none | — | dts-absence (absence) | — canvas |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — canvas |
| MUI X Charts | native | ChartsSurface | dts-path (strong) | @mui/x-charts/ChartsSurface/ChartsSurface.d.ts:27 |
| Mermaid (chart-ish diagrams only) | native | RenderResult.svg | dts-path (strong) | mermaid/dist/types.d.ts:120 |
| AntV G2 | plugin | — | npm (weak) | — G renderer plugin |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
