# Bar width / gap / padding

ChartKit: **native**

Control bar thickness and spacing

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:855

## ChartKit spec

```json
{
  "version": "1",
  "type": "bar",
  "data": [
    {
      "lane": "A",
      "stops": 12
    },
    {
      "lane": "C",
      "stops": 15
    }
  ],
  "encoding": {
    "x": "lane",
    "y": "stops"
  },
  "a11y": {
    "alt": "Lane C has more."
  },
  "size": {
    "width": 640,
    "height": 260
  },
  "mark": {
    "gap": 0.35
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ChartConfiguration.data.datasets.barPercentage, ChartConfiguration.data.datasets.categoryPercentage | dts-path (strong) | chart.js/dist/types/index.d.ts:119, chart.js/dist/types/index.d.ts:124 |
| Recharts | native | BarChart.barCategoryGap, BarChart.barGap | dts-path (strong) | recharts/types/util/types.d.ts:1465, recharts/types/util/types.d.ts:1473 |
| Apache ECharts | native | series.barWidth, series.barGap | dts-path (strong) | echarts/types/dist/shared.d.ts:11141, echarts/types/dist/shared.d.ts:11145 |
| Highcharts | native | plotOptions.column.pointPadding, plotOptions.column.groupPadding | dts-path (strong) | highcharts/options/column.d.ts:1124, highcharts/options/column.d.ts:940 |
| Plotly.js | native | layout.bargap, layout.bargroupgap | dts-path (strong) | plot-schema.json#layout.layoutAttributes.bargap, plot-schema.json#layout.layoutAttributes.bargroupgap |
| Nivo | native | Bar.padding, Bar.innerPadding | dts-path (strong) | @nivo/bar/dist/types/types.d.ts:144, @nivo/bar/dist/types/types.d.ts:143 |
| Victory | native | VictoryBar.barWidth, VictoryBar.barRatio | dts-path (strong) | victory-bar/dist/victory-bar.d.cts:10, victory-bar/dist/victory-bar.d.cts:9 |
| visx | native | BandScaleConfig.paddingInner | dts-path (strong) | @visx/scale/lib/types/BaseScaleConfig.d.ts:72 band scale padding |
| ApexCharts | native | plotOptions.bar.columnWidth, plotOptions.bar.barHeight | dts-path (strong) | apexcharts/types/apexcharts.d.ts:3388, apexcharts/types/apexcharts.d.ts:3389 |
| Tremor (npm) | native | BarChart.barCategoryGap | dts-path (strong) | @tremor/react/dist/index.d.ts:103 |
| Observable Plot | native | BarYOptions.inset | dts-path (strong) | @observablehq/plot/src/inset.d.ts:9 inset + band padding |
| Vega-Lite | native | MarkDef.width | dts-path (strong) | vega-lite/build/mark.d.ts:452 mark.width / scale.paddingInner |
| AG Charts | native | series.width, AgCategoryAxisOptions.paddingInner | dts-path (strong) | ag-charts-types/dist/types/src/series/cartesian/barOptions.d.ts:80, ag-charts-types/dist/types/src/chart/cartesianOptions.d.ts:249 |
| amCharts 5 | native | IRoundedRectangleSettings.width | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Sprite.d.ts:79 columns.template width % |
| Google Charts | native | ColumnChartOptions.bar | dts-path (strong) | @types/google.visualization/index.d.ts:721 |
| uPlot | partial | uPlot.Series.BarsPathBuilderOpts.size | dts-path (strong) | uplot/dist/uPlot.d.ts:755 bars({size:[factor, max]}) |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | BarChart.xAxis, AxisScaleConfig.band.categoryGapRatio | dts-path (strong) | @mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianAxis.types.d.mts:25, @mui/x-charts/models/axis.d.ts:334 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | BandScale.padding | dts-path (strong) | @antv/scale/lib/types.d.ts:179 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
