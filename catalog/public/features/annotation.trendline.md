# Trend / average / statistic lines

ChartKit: **native**

Auto mean, median or regression lines

Matrix status: `native`. Verification: `dts-path` (strong).

Mean, median, or linear, each with a label.

Source: chartkit:packages/core/src/annotations.ts:19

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
  "annotations": [
    {
      "type": "trendline",
      "method": "mean",
      "label": "Mean"
    }
  ]
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — (manual value) |
| Recharts | partial | Scatter.lineType=fitting | dts-path (strong) | recharts/types/cartesian/Scatter.d.ts:152 |
| Apache ECharts | native | series.markLine | dts-path (strong) | echarts/types/dist/shared.d.ts:12499 type: 'average' \| 'min' \| 'max' \| 'median' |
| Highcharts | native | series.type=trendline | dts-path (strong) | highcharts/options/trendline.d.ts:1374 |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | none | — | probe-review (absence) | — Hits are a bullet helper and a sample data set. |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | linearRegressionY, groupZ | dts-path (strong) | @observablehq/plot/src/marks/linearRegression.d.ts:111, @observablehq/plot/src/transforms/group.d.ts:95 ruleY(data, groupZ({y:'mean'})) |
| Vega-Lite | native | RegressionTransform.regression | dts-path (strong) | vega-lite/build/transform.d.ts:449 |
| AG Charts | none | — | probe-review (absence) | — Hits are an internal aggregate helper and a band-size field. No trend or average line option. |
| amCharts 5 | native | AverageSeries, RegressionSeries | dts-path (strong) | @amcharts/amcharts5/.internal/charts/stock/drawing/AverageSeries.d.ts:8, @amcharts/amcharts5/.internal/charts/stock/drawing/RegressionSeries.d.ts:8 |
| Google Charts | native | google.visualization.ScatterChartOptions.trendlines | dts-path (strong) | @types/google.visualization/index.d.ts:697 |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | Reducer=mean | dts-path (strong) | @antv/g2/lib/spec/transform.d.ts:111 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
