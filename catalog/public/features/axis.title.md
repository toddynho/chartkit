# Axis title

ChartKit: **native**

Label describing the axis

Matrix status: `native`. Verification: `runtime-probe` (strong).

falls back to the channel title; drawn on createRenderer([line]) since PR #17 (main 116d0af)

Source: chartkit:packages/core/src/generated/schema.ts:994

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
  "axes": {
    "y": {
      "title": "Units"
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | CartesianScaleOptions.title | dts-path (strong) | chart.js/dist/types/index.d.ts:3315 scales.x.title.text |
| Recharts | native | XAxis.label | dts-path (strong) | recharts/types/util/types.d.ts:867 |
| Apache ECharts | native | xAxis.name | dts-path (strong) | echarts/types/dist/shared.d.ts:2575 |
| Highcharts | native | xAxis.title.text | dts-path (strong) | highcharts/highcharts.d.ts:109385 |
| Plotly.js | native | layout.xaxis.title.text | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.title.text |
| Nivo | native | Line.axisBottom, AxisProps.legend | dts-path (strong) | @nivo/line/dist/types/types.d.ts:178, @nivo/axes/dist/types/types.d.ts:22 axisBottom.legend is the axis title |
| Victory | native | VictoryAxis.label | dts-path (strong) | victory-core/dist/types/prop-types.d.cts:122 |
| visx | native | AxisBottom.label | dts-path (strong) | @visx/axis/lib/types.d.ts:36 |
| ApexCharts | native | xaxis.title.text | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5373 |
| Tremor (npm) | native | LineChart.xAxisLabel, LineChart.yAxisLabel | dts-path (strong) | @tremor/react/dist/index.d.ts:87, @tremor/react/dist/index.d.ts:88 |
| Observable Plot | native | ScaleOptions.label | dts-path (strong) | @observablehq/plot/src/scales.d.ts:344 x: {label} |
| Vega-Lite | native | Axis.title | dts-path (strong) | vega-lite/build/axis.d.ts:160 |
| AG Charts | native | AgCartesianAxisOptions.title | dts-path (strong) | ag-charts-types/dist/types/src/chart/cartesianOptions.d.ts:33 |
| amCharts 5 | native | Label | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Label.d.ts:200 axis.children.push(Label) |
| Google Charts | native | google.visualization.ChartAxis.title | dts-path (strong) | @types/google.visualization/index.d.ts:536 hAxis.title |
| uPlot | native | Options.axes.label | dts-path (strong) | uplot/dist/uPlot.d.ts:1084 |
| TradingView Lightweight Charts | none | — | probe-review (absence) | — The title hits are price-line and series titles in doc comments. Price and time scales have no title option. |
| MUI X Charts | native | LineChart.xAxis, XAxis.label | dts-path (strong) | @mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianAxis.types.d.mts:25, @mui/x-charts/models/axis.d.ts:111 |
| Mermaid (chart-ish diagrams only) | native | setXAxisTitle | dts-path (strong) | mermaid/dist/diagrams/xychart/xychartDb.d.ts:9 x-axis "title" |
| AntV G2 | native | AxisComponent.title | dts-path (strong) | @antv/g2/lib/spec/component.d.ts:31 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
