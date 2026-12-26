# Data label formatting

ChartKit: **native**

Format/template for label text

Matrix status: `native`. Verification: `runtime-probe` (strong).

Format preset on the label text. Falls back to the series format. Setting it turns labels on.

Source: packages/core/src/generated/schema.ts:895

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
  "mark": {
    "labelFormat": "integer"
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — formatter |
| Recharts | native | LabelList.formatter | dts-path (strong) | recharts/types/component/LabelList.d.ts:117 |
| Apache ECharts | native | series.label.formatter | dts-path (strong) | echarts/types/dist/shared.d.ts:7927 |
| Highcharts | native | plotOptions.series.dataLabels.format, plotOptions.series.dataLabels.formatter | dts-path (strong) | highcharts/options/series.d.ts:247, highcharts/options/series.d.ts:253 |
| Plotly.js | native | trace.texttemplate | dts-path (strong) | plot-schema.json#traces.{bar,contour,funnel,funnelarea,heatmap,histogram,…}.attributes.texttemplate |
| Nivo | native | Bar.valueFormat, Bar.label | dts-path (strong) | @nivo/bar/dist/types/types.d.ts:164, @nivo/bar/dist/types/types.d.ts:155 |
| Victory | native | VictoryBar.labels | dts-path (strong) | victory-core/dist/types/prop-types.d.cts:117 |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | native | dataLabels.formatter | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5167 |
| Tremor (npm) | partial | DonutChart.valueFormatter | dts-path (strong) | @tremor/react/dist/index.d.ts:60 valueFormatter formats the donut centre label and BarList values. The cartesian charts draw no data labels. Hits not read one by one. |
| Observable Plot | native | TextOptions.text | dts-path (strong) | @observablehq/plot/src/marks/text.d.ts:128 |
| Vega-Lite | native | StringFieldDef.format | dts-path (strong) | vega-lite/build/channeldef.d.ts:257 |
| AG Charts | native | AgChartLabelOptions.formatter | dts-path (strong) | ag-charts-types/dist/types/src/chart/labelOptions.d.ts:42 |
| amCharts 5 | native | ILabelSettings.text | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Label.d.ts:15 |
| Google Charts | native | google.visualization.NumberFormat | dts-indirect (weak) | @types/google.visualization/index.d.ts:1646 Indirect source: NumberFormat formats a data column; there is no label-specific format option in the types. |
| uPlot | none | — | probe-review (absence) | — No data labels. The one hit is the date formatter factory for axes. |
| TradingView Lightweight Charts | none | — | probe-review (absence) | — Hits are price and time formatters for the scales and crosshair; there are no data labels. Hits not read one by one. |
| MUI X Charts | native | BarChart.series.barLabel | dts-path (strong) | @mui/x-charts/models/seriesType/bar.d.mts:53 function |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | — | doc-cited (weak) | — Label page documents the formatter option (string or function); labels is untyped |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
