# React

ChartKit: **native**

Official React components or wrapper

Matrix status: `native`. Verification: `dts-grep` (weak).

@chartkitdev/react

Source: chartkit:packages/core/schema/chartkit.schema.json:5

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — community wrapper (most used) |
| Recharts | native | LineChart | dts-path (strong) | recharts/types/chart/LineChart.d.ts:9 React-only library |
| Apache ECharts | plugin | — | npm (weak) | — community wrapper |
| Highcharts | plugin | — | npm (weak) | — |
| Plotly.js | plugin | — | npm (weak) | — |
| Nivo | native | Line | dts-path (strong) | @nivo/line/dist/types/Line.d.ts:4 React-only |
| Victory | native | VictoryChart | dts-path (strong) | victory-chart/dist/victory-chart.d.cts:3 React-only |
| visx | native | LinePath | dts-path (strong) | @visx/shape/lib/shapes/LinePath.d.ts:18 React-only |
| ApexCharts | plugin | — | npm (weak) | — |
| Tremor (npm) | native | LineChart | dts-path (strong) | @tremor/react/dist/index.d.ts:130 React-only |
| Observable Plot | manual | plot | dts-indirect (weak) | @observablehq/plot/src/plot.d.ts:434 call plot() in an effect. Indirect source: no official wrapper; call plot() on mount and append the element it returns. |
| Vega-Lite | plugin | — | npm (weak) | — |
| AG Charts | plugin | — | npm (weak) | — |
| amCharts 5 | manual | Root.new | dts-indirect (weak) | @amcharts/amcharts5/.internal/core/Root.d.ts:504 documented React integration (no wrapper). Indirect source: no wrapper; create the Root on mount and dispose it on unmount. |
| Google Charts | plugin | — | npm (weak) | — |
| uPlot | plugin | — | npm (weak) | — |
| TradingView Lightweight Charts | manual | createChart | dts-indirect (weak) | lightweight-charts/dist/typings.d.ts:212 documented React tutorial. Indirect source: no official wrapper; call createChart on mount and remove the chart on unmount. |
| MUI X Charts | native | LineChart | dts-path (strong) | @mui/x-charts/LineChart/LineChart.d.mts:88 React-only |
| Mermaid (chart-ish diagrams only) | manual | Mermaid.render | dts-mechanism (weak) | mermaid/dist/mermaidAPI.d.ts:82 No official wrapper (no @mermaid-js/react on npm, checked 2026-11-28). Call mermaid.render() in an effect. |
| AntV G2 | plugin | — | npm (weak) | — Ant Design Charts React components, which depend on @antv/g2 (checked on npm 2026-11-28). |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
