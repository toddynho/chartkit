# Trend / regression line

ChartKit: **native**

Fitted line over scatter data

Matrix status: `native`. Verification: `dts-path` (strong).

Regression overlay on scatter or a cartesian series: linear or loess, with an optional confidence band. Not a separate chart type.

Source: chartkit:packages/core/src/annotations.ts:19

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
  "annotations": [
    {
      "type": "regression",
      "method": "linear",
      "band": true,
      "label": "Fit"
    }
  ]
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — |
| Recharts | partial | Scatter.lineType=fitting | dts-path (strong) | recharts/types/cartesian/Scatter.d.ts:152 linear fit only, scatter series |
| Apache ECharts | plugin | — | npm (weak) | — |
| Highcharts | native | series.type=linearregression | dts-path (strong) | highcharts/options/linearregression.d.ts:1402 stock indicators module; or trendline |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | linearRegressionY, linearRegressionX | dts-path (strong) | @observablehq/plot/src/marks/linearRegression.d.ts:111, @observablehq/plot/src/marks/linearRegression.d.ts:87 |
| Vega-Lite | native | RegressionTransform.regression | dts-path (strong) | vega-lite/build/transform.d.ts:449 regression transform |
| AG Charts | unknown | — | unverified (unknown) | — Not decided: no line in the 14.3.0 types; the docs could not be checked for it (pointer review, 2026-12-03). No trend or regression line option exists in the public types; the only hits are the user-drawn 'line' annotation and fibonacci-retracement-trend-based. Searched trend, regression, bestFit, trendline in ag-charts-types; no docs page for it was found. |
| amCharts 5 | native | RegressionSeries | dts-path (strong) | @amcharts/amcharts5/.internal/charts/stock/drawing/RegressionSeries.d.ts:8 |
| Google Charts | native | google.visualization.ScatterChartOptions.trendlines | dts-path (strong) | @types/google.visualization/index.d.ts:697 |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | manual | register | dts-mechanism (weak) | @antv/g2/lib/api/library.d.ts:4 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
