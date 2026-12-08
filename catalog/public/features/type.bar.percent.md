# 100% stacked bar

ChartKit: **native**

Stacked bars normalised to 100%

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:843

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
    "stack": "percent"
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | manual | Plugin.afterDatasetsDraw | dts-mechanism (weak) | chart.js/dist/types/index.d.ts:1086 |
| Recharts | native | BarChart.stackOffset=expand | dts-path (strong) | recharts/types/util/types.d.ts:1538 |
| Apache ECharts | manual | series.type=custom | dts-mechanism (weak) | echarts/types/src/chart/custom/CustomSeries.d.ts:208 |
| Highcharts | native | plotOptions.column.stacking=percent | dts-path (strong) | highcharts/options/column.d.ts:1274 |
| Plotly.js | native | layout.barnorm=percent | dts-path (strong) | plot-schema.json#layout.layoutAttributes.barnorm |
| Nivo | manual | Line.layers | dts-mechanism (weak) | @nivo/line/dist/types/types.d.ts:171 |
| Victory | manual | VictoryBarProps.dataComponent | dts-mechanism (weak) | victory-core/dist/victory-util/common-props.d.cts:9 |
| visx | native | BarStack.offset | dts-path (strong) | @visx/shape/lib/types/D3ShapeConfig.d.ts:78 |
| ApexCharts | native | chart.stackType=100% | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2387 |
| Tremor (npm) | native | BarChart.stack, ~percent | dts-path (strong) | @tremor/react/dist/index.d.ts:101 |
| Observable Plot | native | BarYOptions.offset=normalize | dts-path (strong) | @observablehq/plot/src/transforms/stack.d.ts:85 stackY offset normalize |
| Vega-Lite | native | PositionFieldDef.stack=normalize | dts-path (strong) | vega-lite/build/channeldef.d.ts:302 |
| AG Charts | native | series.normalizedTo | dts-path (strong) | ag-charts-types/dist/types/src/series/cartesian/areaOptions.d.ts:88 |
| amCharts 5 | native | IXYSeriesSettings.valueYShow=valueYTotalPercent | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/series/XYSeries.d.ts:261 |
| Google Charts | native | ColumnChartOptions.isStacked, google.visualization.ColumnChartOptions.isStacked=percent | dts-path (strong) | @types/google.visualization/index.d.ts:731, @types/google.visualization/index.d.ts:731 |
| uPlot | manual | Options.hooks | dts-mechanism (weak) | uplot/dist/uPlot.d.ts:394 |
| TradingView Lightweight Charts | none | — | probe-review (absence) | — Hits are percentage price formatters and the percentage price-scale mode, which shows percent change. No stacking. |
| MUI X Charts | native | BarChart.series.stackOffset=expand | dts-path (strong) | @mui/x-charts/models/seriesType/bar.d.mts:68 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:39 No stack or normalise option on bar plots. plotReservedSpacePercent is layout spacing. |
| AntV G2 | native | ~normalizeY | dts-grep (weak) | @antv/g2/lib/index.d.ts:37 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
