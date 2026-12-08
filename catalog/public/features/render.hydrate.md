# Hydration / progressive enhancement

ChartKit: **native**

Static SVG on server, interactivity added on client

Matrix status: `native`. Verification: `dts-grep` (weak).

same static SVG; @chartkitdev/core/interact adds tooltip etc.

Source: chartkit:packages/core/schema/chartkit.schema.json:101

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | partial | LineChart | dts-indirect (weak) | recharts/types/chart/LineChart.d.ts:9 React hydration. Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| Apache ECharts | native | hydrate | dts-path (strong) | echarts/ssr/client/types/index.d.ts:17 hydrate() from echarts/ssr/client adds interaction to a server-rendered SVG. |
| Highcharts | none | — | dts-absence (absence) | — |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | partial | Line | dts-indirect (weak) | @nivo/line/dist/types/Line.d.ts:4 Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| Victory | partial | VictoryChart | dts-indirect (weak) | victory-chart/dist/victory-chart.d.cts:3 Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| visx | partial | LinePath | dts-indirect (weak) | @visx/shape/lib/shapes/LinePath.d.ts:18 Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| ApexCharts | native | ApexCharts.hydrate | dts-path (strong) | apexcharts/types/apexcharts.d.ts:672 From the apexcharts/client or apexcharts/ssr entry. |
| Tremor (npm) | partial | LineChart | dts-indirect (weak) | @tremor/react/dist/index.d.ts:130 Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | none | — | dts-absence (absence) | — |
| AG Charts | none | — | dts-absence (absence) | — |
| amCharts 5 | none | — | dts-absence (absence) | — |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | partial | LineChart | dts-indirect (weak) | @mui/x-charts/LineChart/LineChart.d.mts:88 Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | none | — | dts-absence (absence) | — |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
