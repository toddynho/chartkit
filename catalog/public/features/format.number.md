# Number formatting options

ChartKit: **native**

Decimals, prefix/suffix, compact, percent, currency

Matrix status: `native`. Verification: `dts-path` (strong).

number|compact|percent|currency|bytes|duration-ms|date|time|datetime

Source: chartkit:packages/core/src/generated/schema.ts:644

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
  "axes": {
    "y": {
      "format": {
        "style": "compact"
      }
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | manual | TickOptions.callback | dts-indirect (weak) | chart.js/dist/types/index.d.ts:3136 callback with Intl. Indirect source: the ticks callback formats values (for example with Intl.NumberFormat); no format option. |
| Recharts | manual | XAxis.tickFormatter | dts-indirect (weak) | recharts/types/util/types.d.ts:813 tickFormatter callback. Indirect source: tickFormatter takes a function; no format option. |
| Apache ECharts | manual | AxisBaseOptionCommon.axisLabel | dts-indirect (weak) | echarts/types/dist/echarts.d.ts:2616 formatter callback / template. Indirect source: axisLabel.formatter takes a callback or template; no number format option. |
| Highcharts | native | yAxis.labels.format | dts-path (strong) | highcharts/highcharts.d.ts:109837 {value:,.2f} format strings + numericSymbols |
| Plotly.js | native | layout.yaxis.tickformat | dts-path (strong) | plot-schema.json#layout.layoutAttributes.yaxis.tickformat d3-format strings |
| Nivo | native | LineSvgProps.yFormat | dts-path (strong) | @nivo/line/dist/types/types.d.ts:133 d3-format strings |
| Victory | manual | VictoryAxisProps.tickFormat | dts-indirect (weak) | victory-core/dist/victory-theme/types.d.cts:51 Indirect source: tickFormat takes a function; no format option. |
| visx | manual | SharedAxisProps.tickFormat | dts-indirect (weak) | @visx/axis/lib/types.d.ts:67 Indirect source: tickFormat takes a function; no format option. |
| ApexCharts | partial | yaxis.decimalsInFloat | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5445 Decimals only. Prefix, suffix, percent and currency go through formatter callbacks. |
| Tremor (npm) | native | LineChart.valueFormatter | dts-path (strong) | @tremor/react/dist/index.d.ts:60 function |
| Observable Plot | native | ScaleOptions.tickFormat | dts-path (strong) | @observablehq/plot/src/scales.d.ts:592 d3-format strings |
| Vega-Lite | native | Config.numberFormat | dts-path (strong) | vega-lite/build/config.d.ts:70 d3-format strings in JSON |
| AG Charts | native | AgNumericAxisFormattableLabelOptions.format | dts-path (strong) | ag-charts-types/dist/types/src/chart/axisOptions.d.ts:269 d3-style format strings in options |
| amCharts 5 | native | INumberFormatterSettings.numberFormat | dts-path (strong) | @amcharts/amcharts5/.internal/core/util/NumberFormatter.d.ts:17 '#,###.00' patterns |
| Google Charts | native | NumberFormat, google.visualization.NumberFormatOptions.pattern | dts-path (strong) | @types/google.visualization/index.d.ts:1646, @types/google.visualization/index.d.ts:1632 |
| uPlot | manual | uPlot.Axis.values | dts-indirect (weak) | uplot/dist/uPlot.d.ts:1108 Indirect source: the axis values callback formats ticks; no number format option. |
| TradingView Lightweight Charts | native | SeriesOptionsCommon.priceFormat | dts-path (strong) | lightweight-charts/dist/typings.d.ts:4125 |
| MUI X Charts | native | LineSeriesType.valueFormatter | dts-path (strong) | @mui/x-charts/models/seriesType/common.d.ts:47 |
| Mermaid (chart-ish diagrams only) | partial | MermaidConfig.sankey.prefix | dts-path (strong) | mermaid/dist/config.type.d.ts:2123 Sankey values only (prefix, suffix). No number format on xychart or pie. |
| AntV G2 | native | AxisComponent.labelFormatter | dts-path (strong) | @antv/g2/lib/spec/component.d.ts:29 d3-format string or function |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
