# Logarithmic scale

ChartKit: **native**

Log axis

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
        "type": "log"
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
| Chart.js | native | CartesianScaleTypeRegistry.logarithmic | dts-path (strong) | chart.js/dist/types/index.d.ts:3704 |
| Recharts | native | YAxis.scale=log | dts-path (strong) | recharts/types/cartesian/YAxis.d.ts:75 |
| Apache ECharts | native | yAxis.type=log | dts-path (strong) | echarts/types/dist/shared.d.ts:2729 |
| Highcharts | native | yAxis.type=logarithmic | dts-path (strong) | highcharts/highcharts.d.ts:110754 |
| Plotly.js | native | layout.yaxis.type=log | dts-path (strong) | plot-schema.json#layout.layoutAttributes.yaxis.type |
| Nivo | native | ScaleLogSpec.type=log | dts-path (strong) | @nivo/scales/dist/types/types.d.ts:48 |
| Victory | native | ScaleName=log | dts-path (strong) | victory-core/dist/types/prop-types.d.cts:95 |
| visx | native | createLogScale | dts-path (strong) | @visx/scale/lib/scales/log.d.ts:4 |
| ApexCharts | native | yaxis.logarithmic | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5430 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | ScaleOptions.type=log | dts-path (strong) | @observablehq/plot/src/scales.d.ts:370 |
| Vega-Lite | native | Scale.type=log | dts-path (strong) | vega-lite/build/scale.d.ts:334 |
| AG Charts | native | AgLogAxisOptions.type=log | dts-path (strong) | ag-charts-types/dist/types/src/chart/cartesianOptions.d.ts:363 |
| amCharts 5 | native | IValueAxisSettings.logarithmic | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/ValueAxis.d.ts:50 |
| Google Charts | native | ~logScale | dts-grep (weak) | @types/google.visualization/index.d.ts:532 |
| uPlot | native | uPlot.Scale.Distr.Logarithmic | dts-path (strong) | uplot/dist/uPlot.d.ts:615 distr: 3 (log) |
| TradingView Lightweight Charts | native | ~Logarithmic | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:153 PriceScaleMode.Logarithmic |
| MUI X Charts | native | LineChart.yAxis.scaleType=log | dts-path (strong) | @mui/x-charts/models/axis.d.mts:380 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:61 xychart axes are linear or band. Hits are logLevel and the logger. |
| AntV G2 | native | ~log | dts-grep (weak) | @antv/g2/lib/index.d.ts:97 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
