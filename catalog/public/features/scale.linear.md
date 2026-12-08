# Linear scale

ChartKit: **native**

Continuous linear axis

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:683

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
    "y": {
      "field": "units",
      "scale": {
        "type": "linear"
      }
    }
  },
  "a11y": {
    "alt": "Units rose in Q2."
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
| Chart.js | native | CartesianScaleTypeRegistry.linear | dts-path (strong) | chart.js/dist/types/index.d.ts:3701 |
| Recharts | native | YAxis.scale=linear | dts-path (strong) | recharts/types/cartesian/YAxis.d.ts:75 |
| Apache ECharts | native | yAxis.type=value | dts-path (strong) | echarts/types/dist/shared.d.ts:2729 |
| Highcharts | native | yAxis.type=linear | dts-path (strong) | highcharts/highcharts.d.ts:110754 |
| Plotly.js | native | layout.yaxis.type=linear | dts-path (strong) | plot-schema.json#layout.layoutAttributes.yaxis.type |
| Nivo | native | Line.yScale, ScaleLinearSpec.type=linear | dts-path (strong) | @nivo/line/dist/types/types.d.ts:132, @nivo/scales/dist/types/types.d.ts:34 |
| Victory | native | VictoryChart.scale, ScaleName=linear | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:42, victory-core/dist/types/prop-types.d.cts:95 |
| visx | native | createLinearScale | dts-path (strong) | @visx/scale/lib/scales/linear.d.ts:4 |
| ApexCharts | native | yaxis | dts-path (strong) | apexcharts/types/apexcharts.d.ts:1710 numeric by default |
| Tremor (npm) | native | ScatterChart.minXValue | dts-path (strong) | @tremor/react/dist/index.d.ts:156 The value axes are linear and not configurable beyond min, max and autoMinValue. The linear probe hits are the curveType literal. |
| Observable Plot | native | ScaleOptions.type=linear | dts-path (strong) | @observablehq/plot/src/scales.d.ts:370 |
| Vega-Lite | native | Scale.type=linear | dts-path (strong) | vega-lite/build/scale.d.ts:334 |
| AG Charts | native | AgNumberAxisOptions.type=number | dts-path (strong) | ag-charts-types/dist/types/src/chart/cartesianOptions.d.ts:358 axis type 'number' |
| amCharts 5 | native | ValueAxis | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/ValueAxis.d.ts:278 |
| Google Charts | native | — | doc-cited (weak) | — page explains continuous axes (number/date column types) and shows linear as the standard scale versus log; no type member declares linear (previous pointer was logScale) |
| uPlot | native | Options.scales | dts-path (strong) | uplot/dist/uPlot.d.ts:379 |
| TradingView Lightweight Charts | native | PriceScaleMode.Normal | dts-path (strong) | lightweight-charts/dist/typings.d.ts:149 normal mode |
| MUI X Charts | native | LineChart.yAxis.scaleType=linear | dts-path (strong) | @mui/x-charts/models/axis.d.mts:380 |
| Mermaid (chart-ish diagrams only) | native | LinearAxisDataType.type=linear | dts-path (strong) | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:56 y-axis min --> max. The xychart value axis is linear. |
| AntV G2 | native | ~linear | dts-grep (weak) | @antv/g2/lib/index.d.ts:91 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
