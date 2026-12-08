# Compact / SI number abbreviations

ChartKit: **native**

1.2k, 3.4M style

Matrix status: `native`. Verification: `dts-path` (strong).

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
| Chart.js | manual | TickOptions.callback | dts-indirect (weak) | chart.js/dist/types/index.d.ts:3136 Indirect source: the ticks callback formats values (for example with Intl.NumberFormat); no format option. |
| Recharts | manual | XAxis.tickFormatter | dts-indirect (weak) | recharts/types/util/types.d.ts:813 Indirect source: tickFormatter takes a function; no format option. |
| Apache ECharts | manual | AxisBaseOptionCommon.axisLabel | dts-indirect (weak) | echarts/types/dist/echarts.d.ts:2616 Indirect source: axisLabel.formatter takes a callback or template; no number format option. |
| Highcharts | native | lang.numericSymbols | dts-path (strong) | highcharts/highcharts.d.ts:12888 |
| Plotly.js | native | layout.yaxis.exponentformat=SI | dts-path (strong) | plot-schema.json#layout.layoutAttributes.yaxis.exponentformat |
| Nivo | native | LineSvgProps.yFormat | dts-path (strong) | @nivo/line/dist/types/types.d.ts:133 '.2s' |
| Victory | manual | VictoryAxisProps.tickFormat | dts-indirect (weak) | victory-core/dist/victory-theme/types.d.cts:51 Indirect source: tickFormat takes a function; no format option. |
| visx | manual | SharedAxisProps.tickFormat | dts-indirect (weak) | @visx/axis/lib/types.d.ts:67 Indirect source: tickFormat takes a function; no format option. |
| ApexCharts | manual | yaxis.labels.formatter | dts-mechanism (weak) | apexcharts/types/apexcharts.d.ts:5463 Formatter callback; no built-in abbreviation option. |
| Tremor (npm) | manual | LineChart.valueFormatter | dts-mechanism (weak) | @tremor/react/dist/index.d.ts:60 valueFormatter callback; no built-in abbreviation. |
| Observable Plot | native | ScaleOptions.tickFormat | dts-path (strong) | @observablehq/plot/src/scales.d.ts:592 '~s' |
| Vega-Lite | native | Axis.format | dts-path (strong) | vega-lite/build/channeldef.d.ts:257 '.2s' |
| AG Charts | native | AgNumericAxisFormattableLabelOptions.format | dts-path (strong) | ag-charts-types/dist/types/src/chart/axisOptions.d.ts:269 '~s' |
| amCharts 5 | native | INumberFormatterSettings.bigNumberPrefixes | dts-path (strong) | @amcharts/amcharts5/.internal/core/util/NumberFormatter.d.ts:30 |
| Google Charts | native | — | doc-cited (weak) | — vAxis.format lists the preset {format: 'short'} which displays abbreviated numbers (e.g. 8M); it is an axis format preset (ChartAxis.format), the literal is not in the types |
| uPlot | manual | uPlot.Axis.values | dts-indirect (weak) | uplot/dist/uPlot.d.ts:1108 Indirect source: the axis values callback formats ticks; no number format option. |
| TradingView Lightweight Charts | manual | PriceFormatCustom.formatter | dts-indirect (weak) | lightweight-charts/dist/typings.d.ts:3619 Indirect source: a custom price formatter callback; no abbreviation option. |
| MUI X Charts | manual | AxisConfig.valueFormatter | dts-indirect (weak) | @mui/x-charts/models/axis.d.ts:532 Indirect source: the axis valueFormatter callback; no abbreviation option. |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — Hits are gantt displayMode compact and compact layout modes, not number abbreviation. |
| AntV G2 | native | — | doc-cited (weak) | — Axis page shows labelFormatter: '~s' (d3-format SI prefix, 1.2M, 3k) |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
