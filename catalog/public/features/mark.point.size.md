# Point marker size

ChartKit: **native**

Marker radius / size

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:815

## ChartKit spec

```json
{
  "version": "1",
  "type": "scatter",
  "data": [
    {
      "x": 16,
      "y": 3
    },
    {
      "x": 22,
      "y": 5
    }
  ],
  "encoding": {
    "x": "x",
    "y": "y"
  },
  "a11y": {
    "alt": "Y peaks at 22."
  },
  "size": {
    "width": 640,
    "height": 260
  },
  "mark": {
    "pointSize": 4
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ChartConfiguration.data.datasets.pointRadius | dts-path (strong) | chart.js/dist/types/index.d.ts:2116 |
| Recharts | native | Line.dot | dts-path (strong) | recharts/types/cartesian/Line.d.ts:146 dot props r |
| Apache ECharts | native | series.symbolSize | dts-path (strong) | echarts/types/dist/shared.d.ts:7758 |
| Highcharts | native | plotOptions.series.marker.radius | dts-path (strong) | highcharts/highcharts.d.ts:97649 |
| Plotly.js | native | trace.marker.size | dts-path (strong) | plot-schema.json#traces.{box,scatter,scatter3d,scattercarpet,scattergeo,scattergl,…}.attributes.marker.size |
| Nivo | native | Line.pointSize | dts-path (strong) | @nivo/line/dist/types/types.d.ts:141 |
| Victory | native | VictoryScatter.size | dts-path (strong) | victory-scatter/dist/victory-scatter.d.cts:11 |
| visx | native | GlyphSeries, BaseGlyphSeriesProps.size | dts-path (strong) | @visx/xychart/lib/components/series/GlyphSeries.d.ts:5, @visx/xychart/lib/components/series/private/BaseGlyphSeries.d.ts:8 |
| ApexCharts | native | markers.size | dts-path (strong) | apexcharts/types/apexcharts.d.ts:4992 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | DotOptions.r | dts-path (strong) | @observablehq/plot/src/marks/dot.d.ts:28 |
| Vega-Lite | native | MarkConfig.size | dts-path (strong) | vega-lite/build/mark.d.ts:132 |
| AG Charts | native | series.marker.size | dts-path (strong) | ag-charts-types/dist/types/src/series/markerOptions.d.ts:7 |
| amCharts 5 | native | ICircleSettings.radius | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Circle.d.ts:6 |
| Google Charts | native | LineChartOptions.pointSize | dts-path (strong) | @types/google.visualization/index.d.ts:808 |
| uPlot | native | Options.series.points.size | dts-path (strong) | uplot/dist/uPlot.d.ts:830 |
| TradingView Lightweight Charts | native | LineStyleOptions.pointMarkersRadius | dts-path (strong) | lightweight-charts/dist/typings.d.ts:3306 |
| MUI X Charts | native | ScatterSeriesType.markerSize | dts-path (strong) | @mui/x-charts/models/seriesType/scatter.d.ts:31 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | ChannelTypes=size | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:14 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
