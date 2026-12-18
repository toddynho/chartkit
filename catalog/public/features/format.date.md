# Date formatting

ChartKit: **native**

Date/time tick and tooltip formats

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
    "x": {
      "format": {
        "style": "date"
      }
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — time.displayFormats |
| Recharts | manual | XAxis.tickFormatter | dts-indirect (weak) | recharts/types/util/types.d.ts:813 Indirect source: tickFormatter takes a function; no format option. |
| Apache ECharts | native | TimeAxisBaseOption.axisLabel.formatter | dts-path (strong) | echarts/types/dist/echarts.d.ts:2820 time axis formatter templates {yyyy} |
| Highcharts | native | xAxis.dateTimeLabelFormats | dts-path (strong) | highcharts/highcharts.d.ts:108217 |
| Plotly.js | native | layout.xaxis.tickformat | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.tickformat d3-time-format |
| Nivo | native | LineSvgProps.xFormat | dts-path (strong) | @nivo/line/dist/types/types.d.ts:131 xFormat 'time:%Y' |
| Victory | manual | VictoryAxisProps.tickFormat | dts-indirect (weak) | victory-core/dist/victory-theme/types.d.cts:51 Indirect source: tickFormat takes a function; no format option. |
| visx | manual | SharedAxisProps.tickFormat | dts-indirect (weak) | @visx/axis/lib/types.d.ts:67 Indirect source: tickFormat takes a function; no format option. |
| ApexCharts | native | xaxis.labels.datetimeFormatter | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5320 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | ScaleOptions.tickFormat | dts-path (strong) | @observablehq/plot/src/scales.d.ts:592 |
| Vega-Lite | native | Config.timeFormat | dts-path (strong) | vega-lite/build/config.d.ts:102 |
| AG Charts | native | AgTimeAxisFormattableLabelOptions.format | dts-path (strong) | ag-charts-types/dist/types/src/chart/axisOptions.d.ts:282 time format strings |
| amCharts 5 | native | IDateFormatterSettings.dateFormat | dts-path (strong) | @amcharts/amcharts5/.internal/core/util/DateFormatter.d.ts:26 |
| Google Charts | native | DateFormat | dts-path (strong) | @types/google.visualization/index.d.ts:1599 |
| uPlot | native | Options.axes.values | dts-path (strong) | uplot/dist/uPlot.d.ts:1108 fmtDate templates |
| TradingView Lightweight Charts | native | ~timeFormatter\|tickMarkFormatter | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:3355 |
| MUI X Charts | native | XAxis.valueFormatter | dts-path (strong) | @mui/x-charts/models/axis.d.ts:532 |
| Mermaid (chart-ish diagrams only) | native | ~axisFormat\|dateFormat | dts-grep (weak) | mermaid/dist/config.type.d.ts:949 gantt |
| AntV G2 | native | TimeScale.mask | dts-path (strong) | @antv/scale/lib/types.d.ts:149 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
