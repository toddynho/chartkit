# Explicit domain (min/max)

ChartKit: **native**

Fix axis min and max

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:689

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
        "domain": [
          0,
          80
        ]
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
| Chart.js | native | CartesianScaleOptions.min | dts-path (strong) | chart.js/dist/types/index.d.ts:3297 scales.y.min / max / suggestedMin |
| Recharts | native | YAxis.domain | dts-path (strong) | recharts/types/cartesian/YAxis.d.ts:59 |
| Apache ECharts | native | yAxis.min, yAxis.max | dts-path (strong) | echarts/types/dist/shared.d.ts:2630, echarts/types/dist/shared.d.ts:2640 |
| Highcharts | native | yAxis.min, yAxis.max | dts-path (strong) | highcharts/highcharts.d.ts:110317, highcharts/highcharts.d.ts:110268 |
| Plotly.js | native | layout.yaxis.range | dts-path (strong) | plot-schema.json#layout.layoutAttributes.yaxis.range |
| Nivo | native | Line.yScale, ScaleLinearSpec.min | dts-path (strong) | @nivo/line/dist/types/types.d.ts:132, @nivo/scales/dist/types/types.d.ts:35 |
| Victory | native | VictoryChart.domain | dts-path (strong) | victory-chart/dist/victory-chart.d.cts:15 |
| visx | native | LinearScaleConfig.domain | dts-path (strong) | @visx/scale/lib/types/BaseScaleConfig.d.ts:8 |
| ApexCharts | native | yaxis.min, yaxis.max | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5441, apexcharts/types/apexcharts.d.ts:5443 |
| Tremor (npm) | native | LineChart.minValue, LineChart.maxValue | dts-path (strong) | @tremor/react/dist/index.d.ts:70, @tremor/react/dist/index.d.ts:71 |
| Observable Plot | native | ScaleOptions.domain | dts-path (strong) | @observablehq/plot/src/scales.d.ts:386 |
| Vega-Lite | native | Scale.domain | dts-path (strong) | vega-lite/build/scale.d.ts:352 |
| AG Charts | native | AgNumberAxisOptions.min | dts-path (strong) | ag-charts-types/dist/types/src/chart/axisOptions.d.ts:125 axes[].min / max |
| amCharts 5 | native | IValueAxisSettings.min | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/ValueAxis.d.ts:13 |
| Google Charts | native | google.visualization.ChartAxis.viewWindow | dts-path (strong) | @types/google.visualization/index.d.ts:548 |
| uPlot | native | uPlot.Scale.range | dts-path (strong) | uplot/dist/uPlot.d.ts:633 scales.y.range / min / max |
| TradingView Lightweight Charts | native | SeriesOptionsCommon.autoscaleInfoProvider | dts-path (strong) | lightweight-charts/dist/typings.d.ts:4198 |
| MUI X Charts | native | LineChart.yAxis.min, LineChart.yAxis.max | dts-path (strong) | @mui/x-charts/models/axis.d.mts:482, @mui/x-charts/models/axis.d.mts:487 |
| Mermaid (chart-ish diagrams only) | native | LinearAxisDataType.min | dts-path (strong) | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:58 y-axis min --> max. A y-axis range written in the diagram text sets min and max. |
| AntV G2 | native | LinearScale.domain | dts-path (strong) | @antv/scale/lib/types.d.ts:98 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
