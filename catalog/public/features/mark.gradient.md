# Gradient fills

ChartKit: **native**

Linear/radial gradient fills on areas/bars

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:827

## ChartKit spec

```json
{
  "version": "1",
  "type": "line",
  "data": [
    {
      "quarter": "Q1",
      "units": 40
    },
    {
      "quarter": "Q2",
      "units": 55
    }
  ],
  "encoding": {
    "x": "quarter",
    "y": "units"
  },
  "a11y": {
    "alt": "Units rose in Q2."
  },
  "size": {
    "width": 640,
    "height": 260
  },
  "mark": {
    "gradient": true
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | partial | Color | dts-path (strong) | chart.js/dist/types/color.d.ts:1 pass a canvas gradient object |
| Recharts | partial | linearGradient | dts-path (strong) | recharts/types/fill/fillDefinitions.d.ts:39 fill accepts a RechartsFill whose definition component renders an SVG linearGradient (3.11). You write the gradient; there is no preset. |
| Apache ECharts | native | LinearGradient | dts-path (strong) | echarts/types/dist/echarts.d.ts:41 new echarts.graphic.LinearGradient |
| Highcharts | native | GradientColorObject.linearGradient | dts-path (strong) | highcharts/highcharts.d.ts:11789 color.linearGradient |
| Plotly.js | native | trace.fillgradient | dts-path (strong) | plot-schema.json#traces.{scatter}.attributes.fillgradient |
| Nivo | native | Line.defs, Line.fill | dts-path (strong) | @nivo/core/index.d.ts:71, @nivo/core/index.d.ts:75 defs + fill rules |
| Victory | partial | VictoryArea.style | dts-path (strong) | victory-area/dist/victory-area.d.cts:8 url(#gradient) via svg defs |
| visx | native | LinearGradient, RadialGradient | dts-path (strong) | @visx/gradient/lib/gradients/LinearGradient.d.ts:35, @visx/gradient/lib/gradients/RadialGradient.d.ts:4 |
| ApexCharts | native | fill.gradient | dts-path (strong) | apexcharts/types/apexcharts.d.ts:4896 |
| Tremor (npm) | partial | AreaChart.showGradient | dts-path (strong) | @tremor/react/dist/index.d.ts:95 on/off only |
| Observable Plot | partial | MarkOptions.fill | dts-path (strong) | @observablehq/plot/src/mark.d.ts:334 url() refs; no gradient helper |
| Vega-Lite | native | MarkConfig.fill | dts-path (strong) | vega-lite/build/mark.d.ts:164 |
| AG Charts | native | AgGradientColor.type=gradient | dts-path (strong) | ag-charts-types/dist/types/src/series/cartesian/commonOptions.d.ts:81 fill gradient options |
| amCharts 5 | native | LinearGradient, RadialGradient | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/gradients/LinearGradient.d.ts:20, @amcharts/amcharts5/.internal/core/render/gradients/RadialGradient.d.ts:28 |
| Google Charts | partial | SankeyChartOptions.sankey.link.colorMode=gradient | dts-path (strong) | @types/google.visualization/index.d.ts:1796 Sankey links only. The other hits are annotation box gradients and a table colour format. |
| uPlot | partial | uPlot.Series.fill | dts-path (strong) | uplot/dist/uPlot.d.ts:935 fill: (u, si) => CanvasGradient |
| TradingView Lightweight Charts | native | AreaStyleOptions.topColor | dts-path (strong) | lightweight-charts/dist/typings.d.ts:434 area gradient top/bottom colours |
| MUI X Charts | partial | ContinuousColorConfig.color | dts-path (strong) | @mui/x-charts/models/colorMapping.d.ts:16 gradient on color scale / svg defs |
| Mermaid (chart-ish diagrams only) | partial | MermaidConfig.sankey.linkColor=gradient | dts-path (strong) | mermaid/dist/config.type.d.ts:2111 Sankey links only (linkColor: gradient). No gradient fill on xychart bars or pie. |
| AntV G2 | native | — | doc-cited (weak) | — Style page shows gradient strings 'l(0) 0:#fff 1:#1890ff' and CSS linear-gradient() for fill and stroke; not in the types |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
