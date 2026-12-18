# Server-side rendering (no DOM)

ChartKit: **native**

Render on the server without a browser

Matrix status: `native`. Verification: `dts-grep` (weak).

pure string render; phase 4 median for a 100,000-point line is on /benchmarks

Source: chartkit:packages/vanilla/src/ssr.ts:5

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — Community package that renders through node-canvas. Chart.js itself needs a canvas. |
| Recharts | partial | LineChart | dts-indirect (weak) | recharts/types/chart/LineChart.d.ts:9 React SSR emits SVG when sized explicitly (ResponsiveContainer needs DOM). Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| Apache ECharts | native | EChartsInitOpts.ssr | dts-path (strong) | echarts/types/dist/echarts.d.ts:9022 init(null, null, {renderer:'svg', ssr:true}) |
| Highcharts | plugin | — | npm (weak) | — headless export server |
| Plotly.js | none | — | dts-absence (absence) | — needs a browser (Kaleido/Puppeteer) |
| Nivo | plugin | — | npm (weak) | — server-side static images |
| Victory | partial | VictoryChart | dts-indirect (weak) | victory-chart/dist/victory-chart.d.cts:3 React SSR SVG. Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| visx | partial | LinePath | dts-indirect (weak) | @visx/shape/lib/shapes/LinePath.d.ts:18 React SSR SVG. Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| ApexCharts | native | ~renderToString\|ssr | dts-grep (weak) | apexcharts/types/apexcharts.d.ts:648 keyword match only; SSR helper semantics not reviewed |
| Tremor (npm) | partial | LineChart | dts-indirect (weak) | @tremor/react/dist/index.d.ts:130 React SSR via Recharts. Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| Observable Plot | partial | PlotOptions.document | dts-path (strong) | @observablehq/plot/src/plot.d.ts:188 plot({document}) with jsdom/linkedom |
| Vega-Lite | plugin | — | npm (weak) | — vega View.toSVG() in Node |
| AG Charts | native | AgChartsServerSideApi.render | dts-path (strong) | ag-charts-types/dist/types/src/serverSideRenderingOptions.d.ts:42 serverSideRenderingOptions |
| amCharts 5 | none | — | probe-review (absence) | — Hits are substrings (progressRectangle). |
| Google Charts | none | — | probe-review (absence) | — The one hit is a substring (datalessRegionColor). The loader runs only in a browser. |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | partial | LineChart | dts-indirect (weak) | @mui/x-charts/LineChart/LineChart.d.mts:88 React SSR (with explicit size). Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| Mermaid (chart-ish diagrams only) | plugin | — | npm (weak) | — needs headless browser |
| AntV G2 | plugin | — | npm (weak) | — |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
