# Tick label formatting

ChartKit: **native**

Number/date format or formatter function for tick labels

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:998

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
      "format": "compact"
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | TickOptions.callback | dts-path (strong) | chart.js/dist/types/index.d.ts:3136 ticks.callback |
| Recharts | native | YAxis.tickFormatter | dts-path (strong) | recharts/types/util/types.d.ts:813 |
| Apache ECharts | native | yAxis.axisLabel.formatter | dts-path (strong) | echarts/types/dist/shared.d.ts:2820 |
| Highcharts | native | yAxis.labels.format, yAxis.labels.formatter | dts-path (strong) | highcharts/highcharts.d.ts:109837, highcharts/highcharts.d.ts:109849 |
| Plotly.js | native | layout.yaxis.tickformat, layout.yaxis.tickprefix | dts-path (strong) | plot-schema.json#layout.layoutAttributes.yaxis.tickformat, plot-schema.json#layout.layoutAttributes.yaxis.tickprefix |
| Nivo | native | AxisProps.format | dts-path (strong) | @nivo/axes/dist/types/types.d.ts:19 axisLeft.format |
| Victory | native | VictoryAxis.tickFormat | dts-path (strong) | victory-core/dist/victory-theme/types.d.cts:51 |
| visx | native | AxisLeft.tickFormat | dts-path (strong) | @visx/axis/lib/types.d.ts:67 |
| ApexCharts | native | yaxis.labels.formatter | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5463 |
| Tremor (npm) | native | LineChart.valueFormatter | dts-path (strong) | @tremor/react/dist/index.d.ts:60 |
| Observable Plot | native | ScaleOptions.tickFormat | dts-path (strong) | @observablehq/plot/src/scales.d.ts:592 |
| Vega-Lite | native | Axis.format | dts-path (strong) | vega-lite/build/channeldef.d.ts:257 |
| AG Charts | native | AgBaseAxisLabelOptions.formatter | dts-path (strong) | ag-charts-types/dist/types/src/chart/axisOptions.d.ts:263 |
| amCharts 5 | native | IValueAxisSettings.numberFormat | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/ValueAxis.d.ts:104 |
| Google Charts | native | google.visualization.ChartAxis.format | dts-path (strong) | @types/google.visualization/index.d.ts:529 vAxis.format |
| uPlot | native | Options.axes.values | dts-path (strong) | uplot/dist/uPlot.d.ts:1108 values: (u, splits) => labels |
| TradingView Lightweight Charts | native | TimeScaleOptions.tickMarkFormatter | dts-path (strong) | lightweight-charts/dist/typings.d.ts:4473 |
| MUI X Charts | native | LineChart.xAxis, XAxis.valueFormatter | dts-path (strong) | @mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianAxis.types.d.mts:25, @mui/x-charts/models/axis.d.ts:532 |
| Mermaid (chart-ish diagrams only) | partial | MermaidConfig.gantt.axisFormat | dts-path (strong) | mermaid/dist/config.type.d.ts:949 Gantt time axis only (d3 time format). No tick format on xychart. |
| AntV G2 | native | AxisComponent.labelFormatter | dts-path (strong) | @antv/g2/lib/spec/component.d.ts:29 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
