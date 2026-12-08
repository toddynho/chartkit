# Band / category scale

ChartKit: **native**

Discrete categories with bands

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
    "x": {
      "field": "quarter",
      "scale": {
        "type": "band"
      }
    },
    "y": "units"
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
| Chart.js | native | CartesianScaleTypeRegistry.category | dts-path (strong) | chart.js/dist/types/index.d.ts:3707 |
| Recharts | native | XAxis.type=category | dts-path (strong) | @types/react/index.d.ts:3717 |
| Apache ECharts | native | xAxis.type=category | dts-path (strong) | echarts/types/dist/shared.d.ts:2729 |
| Highcharts | native | xAxis.type=category, xAxis.categories | dts-path (strong) | highcharts/highcharts.d.ts:108788, highcharts/highcharts.d.ts:108166 |
| Plotly.js | native | layout.xaxis.type=category | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.type |
| Nivo | native | Bar.indexScale, ScaleBandSpec.type=band | dts-path (strong) | @nivo/bar/dist/types/types.d.ts:146, @nivo/scales/dist/types/types.d.ts:78 |
| Victory | native | VictoryAxis.tickValues, VictoryBarProps.categories | dts-path (strong) | victory-core/dist/victory-theme/types.d.cts:54, victory-core/dist/victory-util/common-props.d.cts:7 |
| visx | native | createBandScale | dts-path (strong) | @visx/scale/lib/scales/band.d.ts:4 |
| ApexCharts | native | xaxis.categories | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5287 |
| Tremor (npm) | native | LineChart.index | dts-path (strong) | @tremor/react/dist/index.d.ts:58 |
| Observable Plot | native | ScaleOptions.type=band | dts-path (strong) | @observablehq/plot/src/scales.d.ts:370 |
| Vega-Lite | native | Scale.type=band | dts-path (strong) | vega-lite/build/scale.d.ts:334 |
| AG Charts | native | AgCategoryAxisOptions.type=category | dts-path (strong) | ag-charts-types/dist/types/src/chart/cartesianOptions.d.ts:245 |
| amCharts 5 | native | CategoryAxis | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/CategoryAxis.d.ts:108 |
| Google Charts | native | google.visualization.LineChartOptions.domainAxis | dts-path (strong) | @types/google.visualization/index.d.ts:805 string domain column |
| uPlot | partial | uPlot.Axis.values | dts-path (strong) | uplot/dist/uPlot.d.ts:1108 category labels via axis values fn |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | LineChart.xAxis.scaleType=band | dts-path (strong) | @mui/x-charts/models/axis.d.mts:380 |
| Mermaid (chart-ish diagrams only) | native | BandAxisDataType.type=band | dts-path (strong) | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:51 x-axis [a, b, c]. The xychart category axis is a band axis. |
| AntV G2 | native | ~band | dts-grep (weak) | @antv/g2/lib/index.d.ts:93 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
