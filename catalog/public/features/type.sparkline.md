# Sparkline

ChartKit: **native**

Tiny chart without axes for inline use

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:24, chartkit:packages/core/src/generated/schema.ts:24

## ChartKit spec

```json
{
  "version": "1",
  "type": "sparkline",
  "data": [
    4,
    6,
    5,
    9,
    8
  ],
  "a11y": {
    "alt": "It ends higher."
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
| Chart.js | manual | Plugin.afterDatasetsDraw | dts-mechanism (weak) | chart.js/dist/types/index.d.ts:1086 line chart with axes/legend disabled |
| Recharts | manual | Customized | dts-mechanism (weak) | recharts/types/component/Customized.d.ts:30 |
| Apache ECharts | manual | series.type=custom | dts-mechanism (weak) | echarts/types/src/chart/custom/CustomSeries.d.ts:208 |
| Highcharts | manual | SVGRenderer | dts-mechanism (weak) | highcharts/highcharts.d.ts:115777 documented sparkline demo with axes disabled |
| Plotly.js | manual | layout.shapes | dts-mechanism (weak) | plot-schema.json#layout.layoutAttributes.shapes |
| Nivo | manual | Line.layers | dts-mechanism (weak) | @nivo/line/dist/types/types.d.ts:171 |
| Victory | manual | VictoryBarProps.dataComponent | dts-mechanism (weak) | victory-core/dist/victory-util/common-props.d.cts:9 |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | native | chart.sparkline | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2376 |
| Tremor (npm) | native | SparkLineChart, SparkAreaChart | dts-path (strong) | @tremor/react/dist/index.d.ts:569, @tremor/react/dist/index.d.ts:577 |
| Observable Plot | manual | PlotOptions.axis | dts-indirect (weak) | @observablehq/plot/src/scales.d.ts:314 Indirect source: a line mark with axes turned off (axis: null); no sparkline type. |
| Vega-Lite | manual | TopLevelSpec.layer | dts-mechanism (weak) | vega-lite/build/spec/layer.d.ts:27 |
| AG Charts | native | AgSparklineOptions | dts-path (strong) | ag-charts-types/dist/types/src/chartBuilderOptions.d.ts:71 AG sparkline API (used by AG Grid) |
| amCharts 5 | manual | Graphics | dts-mechanism (weak) | @amcharts/amcharts5/.internal/core/render/Graphics.d.ts:162 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | manual | Options.hooks | dts-mechanism (weak) | uplot/dist/uPlot.d.ts:394 |
| TradingView Lightweight Charts | manual | HorzScaleOptions.visible | dts-indirect (weak) | lightweight-charts/dist/typings.d.ts:1423 Indirect source: a line series with the time and price scales hidden; there is no sparkline type and no custom series is needed. |
| MUI X Charts | native | SparkLineChart | dts-path (strong) | @mui/x-charts/SparkLineChart/SparkLineChart.d.mts:133 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | manual | register | dts-mechanism (weak) | @antv/g2/lib/api/library.d.ts:4 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
