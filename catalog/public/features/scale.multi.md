# Multiple / dual y axes

ChartKit: **native**

Two or more value axes

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:145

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
      "axis": "y2"
    }
  },
  "a11y": {
    "alt": "Units rose in Q2."
  },
  "size": {
    "width": 640,
    "height": 260
  },
  "axes": {
    "y2": {
      "title": "Other"
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ~yAxisID | dts-grep (weak) | chart.js/dist/types/index.d.ts:108 dataset.yAxisID + extra scales |
| Recharts | native | YAxis.yAxisId, Line.yAxisId | dts-path (strong) | recharts/types/cartesian/YAxis.d.ts:82, recharts/types/cartesian/Line.d.ts:252 |
| Apache ECharts | native | series.yAxisIndex | dts-path (strong) | echarts/types/dist/shared.d.ts:8382 |
| Highcharts | native | series.yAxis, yAxis.opposite | dts-path (strong) | highcharts/highcharts.d.ts:100917, highcharts/highcharts.d.ts:110460 |
| Plotly.js | native | layout.yaxis.overlaying, layout.yaxis.side | dts-path (strong) | plot-schema.json#layout.layoutAttributes.yaxis.overlaying, plot-schema.json#layout.layoutAttributes.yaxis.side |
| Nivo | none | — | dts-absence (absence) | — single y scale per chart |
| Victory | partial | VictoryAxis.dependentAxis | dts-path (strong) | victory-core/dist/victory-theme/types.d.cts:36 normalised dual-axis recipe |
| visx | partial | AxisRight | dts-path (strong) | @visx/axis/lib/axis/AxisRight.d.ts:11 second scale + AxisRight manually |
| ApexCharts | native | yaxis.opposite, yaxis.seriesName | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5428, apexcharts/types/apexcharts.d.ts:5427 |
| Tremor (npm) | none | — | probe-review (absence) | — Both hits are the Button variant "secondary". |
| Observable Plot | none | — | probe-review (absence) | — Hits describe the x2 and y2 position channels. A plot has one y scale. |
| Vega-Lite | native | Resolve.scale | dts-path (strong) | vega-lite/build/resolve.d.ts:7 layer + resolve.scale.y independent |
| AG Charts | native | AgBaseCartesianSeriesAxisOptions.yKeyAxis | dts-path (strong) | ag-charts-types/dist/types/src/series/cartesian/commonOptions.d.ts:16 axes[].keys binds series to an axis |
| amCharts 5 | native | ValueAxis | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/ValueAxis.d.ts:278 push multiple yAxes |
| Google Charts | native | ~targetAxisIndex\|vAxes | dts-grep (weak) | @types/google.visualization/index.d.ts:741 |
| uPlot | native | Options.axes, uPlot.Series.scale | dts-path (strong) | uplot/dist/uPlot.d.ts:381, uplot/dist/uPlot.d.ts:894 series.scale names a scale |
| TradingView Lightweight Charts | native | ~priceScaleId | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:4074 left/right/overlay price scales |
| MUI X Charts | native | LineChart.yAxis, LineSeriesType.yAxisId | dts-path (strong) | @mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianAxis.types.d.mts:31, @mui/x-charts/models/seriesType/common.d.ts:68 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:98 XYChartData has one xAxis and one yAxis. Hits are secondary theme colours. Hits not read one by one. |
| AntV G2 | native | BaseScale.independent | dts-path (strong) | @antv/g2/lib/spec/scale.d.ts:16 scale.y.independent |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
