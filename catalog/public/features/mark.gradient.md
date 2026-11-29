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
| Chart.js | partial | ~CanvasGradient | dts-grep (weak) | chart.js/dist/types/color.d.ts:1 pass a canvas gradient object |
| Recharts | partial | ~RechartsFill | dts-grep (weak) | recharts/types/fill/RechartsFill.d.ts:57 fill accepts a RechartsFill whose definition component renders an SVG linearGradient (3.11). You write the gradient; there is no preset. |
| Apache ECharts | native | ~LinearGradient | dts-grep (weak) | echarts/types/src/visual/helper.d.ts:9 new echarts.graphic.LinearGradient |
| Highcharts | native | ~linearGradient | dts-grep (weak) | highcharts/highcharts-autoload.src.d.ts:208 color.linearGradient |
| Plotly.js | native | trace.fillgradient | dts-path (strong) | plot-schema.json#traces.{scatter}.attributes.fillgradient |
| Nivo | native | Line.defs, Line.fill | dts-path (strong) | @nivo/core/index.d.ts:71, @nivo/core/index.d.ts:75 defs + fill rules |
| Victory | partial | VictoryArea.style | dts-path (strong) | victory-area/dist/victory-area.d.cts:8 url(#gradient) via svg defs |
| visx | native | LinearGradient, RadialGradient | dts-path (strong) | @visx/gradient/lib/gradients/LinearGradient.d.ts:35, @visx/gradient/lib/gradients/RadialGradient.d.ts:4 |
| ApexCharts | native | fill.gradient | dts-path (strong) | apexcharts/types/apexcharts.d.ts:4896 |
| Tremor (npm) | partial | AreaChart.showGradient | dts-path (strong) | @tremor/react/dist/index.d.ts:95 on/off only |
| Observable Plot | partial | ~fill | dts-grep (weak) | @observablehq/plot/src/symbol.d.ts url() refs; no gradient helper |
| Vega-Lite | native | ~gradient | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:270 |
| AG Charts | native | ~gradient | dts-grep (weak) | ag-charts-types/dist/types/src/main.d.ts:26 fill gradient options |
| amCharts 5 | native | LinearGradient, RadialGradient | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/gradients/LinearGradient.d.ts:20, @amcharts/amcharts5/.internal/core/render/gradients/RadialGradient.d.ts:28 |
| Google Charts | partial | SankeyChartOptions.sankey.link.colorMode=gradient | dts-path (strong) | @types/google.visualization/index.d.ts:1796 Sankey links only. The other hits are annotation box gradients and a table colour format. |
| uPlot | partial | ~fill | dts-grep (weak) | uplot/dist/uPlot.d.ts:303 fill: (u, si) => CanvasGradient |
| TradingView Lightweight Charts | native | ~topColor\|bottomColor | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:419 area gradient top/bottom colours |
| MUI X Charts | partial | ~gradient | dts-grep (weak) | @mui/x-charts/ChartsLegend/continuousColorLegendClasses.d.ts:11 gradient on color scale / svg defs |
| Mermaid (chart-ish diagrams only) | partial | MermaidConfig.sankey.linkColor=gradient | dts-path (strong) | mermaid/dist/config.type.d.ts:2111 Sankey links only (linkColor: gradient). No gradient fill on xychart bars or pie. |
| AntV G2 | native | ~linear\|gradient | dts-grep (weak) | @antv/g2/lib/index.d.ts:91 color string 'l(0) 0:#fff 1:#000' |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
