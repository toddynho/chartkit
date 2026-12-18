# 100% stacked area

ChartKit: **native**

Stacked areas normalised to 100%

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:843

## ChartKit spec

```json
{
  "version": "1",
  "type": "stacked-area",
  "data": [
    {
      "x": "A",
      "a": 2,
      "b": 3
    },
    {
      "x": "B",
      "a": 4,
      "b": 2
    }
  ],
  "encoding": {
    "x": "x",
    "y": [
      "a",
      "b"
    ]
  },
  "a11y": {
    "alt": "B is higher."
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
| Chart.js | manual | Plugin.afterDatasetsDraw | dts-mechanism (weak) | chart.js/dist/types/index.d.ts:1086 requires pre-normalised data |
| Recharts | native | AreaChart.stackOffset=expand | dts-path (strong) | recharts/types/util/types.d.ts:1538 |
| Apache ECharts | manual | series.type=custom | dts-mechanism (weak) | echarts/types/src/chart/custom/CustomSeries.d.ts:208 pre-normalise data |
| Highcharts | native | plotOptions.area.stacking=percent | dts-path (strong) | highcharts/options/area.d.ts:1277 |
| Plotly.js | native | trace.groupnorm=percent | dts-path (strong) | plot-schema.json#traces.{scatter}.attributes.groupnorm |
| Nivo | manual | Line.layers | dts-mechanism (weak) | @nivo/line/dist/types/types.d.ts:171 |
| Victory | manual | VictoryBarProps.dataComponent | dts-mechanism (weak) | victory-core/dist/victory-util/common-props.d.cts:9 |
| visx | native | AreaStack.offset | dts-path (strong) | @visx/shape/lib/types/D3ShapeConfig.d.ts:78 d3 stackOffsetExpand ('expand') |
| ApexCharts | native | chart.stackType=100% | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2387 |
| Tremor (npm) | native | AreaChart.stack, ~percent | dts-path (strong) | @tremor/react/dist/index.d.ts:92 stack + type="percent" |
| Observable Plot | native | AreaYOptions.offset=normalize | dts-path (strong) | @observablehq/plot/src/transforms/stack.d.ts:85 stackY offset 'normalize' |
| Vega-Lite | native | PositionFieldDef.stack=normalize | dts-path (strong) | vega-lite/build/channeldef.d.ts:302 stack: 'normalize' |
| AG Charts | native | series.normalizedTo | dts-path (strong) | ag-charts-types/dist/types/src/series/cartesian/areaOptions.d.ts:88 |
| amCharts 5 | native | IXYSeriesSettings.valueYShow=valueYTotalPercent | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/series/XYSeries.d.ts:261 valueYShow:'valueYTotalPercent' on stacked series |
| Google Charts | native | AreaChartOptions.isStacked, google.visualization.AreaChartOptions.isStacked=percent | dts-path (strong) | @types/google.visualization/index.d.ts:936, @types/google.visualization/index.d.ts:936 isStacked:'percent' |
| uPlot | manual | Options.hooks | dts-mechanism (weak) | uplot/dist/uPlot.d.ts:394 |
| TradingView Lightweight Charts | manual | ICustomSeriesPaneView | dts-mechanism (weak) | lightweight-charts/dist/typings.d.ts:1862 |
| MUI X Charts | native | LineChart.series.stackOffset=expand | dts-path (strong) | @mui/x-charts/models/seriesType/line.d.mts:105 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:48 xychart plots are line or bar only. plotReservedSpacePercent is layout spacing, not normalisation. |
| AntV G2 | native | ~normalizeY | dts-grep (weak) | @antv/g2/lib/index.d.ts:37 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
