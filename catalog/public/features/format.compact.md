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
| Chart.js | manual | Plugin.afterDatasetsDraw | dts-mechanism (weak) | chart.js/dist/types/index.d.ts:1086 |
| Recharts | manual | Customized | dts-mechanism (weak) | recharts/types/component/Customized.d.ts:30 |
| Apache ECharts | manual | series.type=custom | dts-mechanism (weak) | echarts/types/src/chart/custom/CustomSeries.d.ts:208 |
| Highcharts | native | lang.numericSymbols | dts-path (strong) | highcharts/highcharts.d.ts:12888 |
| Plotly.js | native | layout.yaxis.exponentformat=SI | dts-path (strong) | plot-schema.json#layout.layoutAttributes.yaxis.exponentformat |
| Nivo | native | LineSvgProps.yFormat | dts-path (strong) | @nivo/line/dist/types/types.d.ts:133 '.2s' |
| Victory | manual | VictoryBarProps.dataComponent | dts-mechanism (weak) | victory-core/dist/victory-util/common-props.d.cts:9 |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | manual | yaxis.labels.formatter | dts-mechanism (weak) | apexcharts/types/apexcharts.d.ts:5463 Formatter callback; no built-in abbreviation option. |
| Tremor (npm) | manual | LineChart.valueFormatter | dts-mechanism (weak) | @tremor/react/dist/index.d.ts:60 valueFormatter callback; no built-in abbreviation. |
| Observable Plot | native | ScaleOptions.tickFormat | dts-path (strong) | @observablehq/plot/src/scales.d.ts:592 '~s' |
| Vega-Lite | native | Axis.format | dts-path (strong) | vega-lite/build/channeldef.d.ts:257 '.2s' |
| AG Charts | native | AgNumericAxisFormattableLabelOptions.format | dts-path (strong) | ag-charts-types/dist/types/src/chart/axisOptions.d.ts:269 '~s' |
| amCharts 5 | native | INumberFormatterSettings.bigNumberPrefixes | dts-path (strong) | @amcharts/amcharts5/.internal/core/util/NumberFormatter.d.ts:30 |
| Google Charts | native | — | doc-cited (weak) | — vAxis.format lists the preset {format: 'short'} which displays abbreviated numbers (e.g. 8M); it is an axis format preset (ChartAxis.format), the literal is not in the types |
| uPlot | manual | Options.hooks | dts-mechanism (weak) | uplot/dist/uPlot.d.ts:394 |
| TradingView Lightweight Charts | manual | ICustomSeriesPaneView | dts-mechanism (weak) | lightweight-charts/dist/typings.d.ts:1862 |
| MUI X Charts | manual | ChartsContainer | dts-mechanism (weak) | @mui/x-charts/ChartsContainer/ChartsContainer.d.mts:34 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — Hits are gantt displayMode compact and compact layout modes, not number abbreviation. |
| AntV G2 | native | — | doc-cited (weak) | — Axis page shows labelFormatter: '~s' (d3-format SI prefix, 1.2M, 3k) |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
