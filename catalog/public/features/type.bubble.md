# Bubble chart

ChartKit: **native**

Scatter with a size encoding

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:488

## ChartKit spec

```json
{
  "version": "1",
  "type": "scatter",
  "data": [
    {
      "x": 16,
      "y": 3,
      "size": 4
    },
    {
      "x": 22,
      "y": 5,
      "size": 10
    }
  ],
  "encoding": {
    "x": "x",
    "y": "y",
    "size": "size"
  },
  "a11y": {
    "alt": "Y peaks at 22."
  },
  "size": {
    "width": 640,
    "height": 260
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ChartTypeRegistry.bubble | dts-path (strong) | chart.js/dist/types/index.d.ts:3786 |
| Recharts | native | ZAxis.range | dts-path (strong) | recharts/types/cartesian/ZAxis.d.ts:34 |
| Apache ECharts | native | series.symbolSize | dts-path (strong) | echarts/types/dist/shared.d.ts:7758 callback |
| Highcharts | native | series.type=bubble | dts-path (strong) | highcharts/options/bubble.d.ts:1604 |
| Plotly.js | native | trace.marker.size | dts-path (strong) | plot-schema.json#traces.{box,scatter,scatter3d,scattercarpet,scattergeo,scattergl,…}.attributes.marker.size |
| Nivo | native | ScatterPlot.nodeSize | dts-path (strong) | @nivo/scatterplot/dist/types/types.d.ts:97 |
| Victory | native | VictoryScatter.bubbleProperty | dts-path (strong) | victory-scatter/dist/victory-scatter.d.cts:5 |
| visx | native | GlyphSeries | dts-path (strong) | @visx/xychart/lib/components/series/GlyphSeries.d.ts:5 size accessor |
| ApexCharts | native | chart.type=bubble | dts-path (strong) | apexcharts/types/apexcharts.d.ts:1984 |
| Tremor (npm) | native | ScatterChart.size | dts-path (strong) | @tremor/react/dist/index.d.ts:142 |
| Observable Plot | native | dot, DotOptions.r | dts-path (strong) | @observablehq/plot/src/marks/dot.d.ts:112, @observablehq/plot/src/marks/dot.d.ts:28 r channel |
| Vega-Lite | native | Encoding.size | dts-path (strong) | vega-lite/build/encoding.d.ts:138 |
| AG Charts | native | series.type=bubble | dts-path (strong) | ag-charts-types/dist/types/src/series/cartesian/bubbleOptions.d.ts:116 |
| amCharts 5 | native | ISeriesSettings.heatRules | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Series.d.ts:288 bullet radius via heatRules |
| Google Charts | native | BubbleChart | dts-path (strong) | @types/google.visualization/index.d.ts:1081 |
| uPlot | manual | Options.hooks | dts-mechanism (weak) | uplot/dist/uPlot.d.ts:394 demo with custom points path |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | ScatterSeriesType.sizeAxisId | dts-path (strong) | @mui/x-charts/models/seriesType/scatter.d.ts:45 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | ChannelTypes=size | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:14 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
