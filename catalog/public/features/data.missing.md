# Missing values / gaps

ChartKit: **native**

Nulls render as gaps, with an option to connect them

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:839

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
    "connectNulls": true
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ~spanGaps | dts-grep (weak) | chart.js/dist/types/index.d.ts:216 |
| Recharts | native | Line.connectNulls | dts-path (strong) | recharts/types/shape/Curve.d.ts:65 |
| Apache ECharts | native | series.connectNulls | dts-path (strong) | echarts/types/dist/shared.d.ts:11106 |
| Highcharts | native | plotOptions.series.connectNulls | dts-path (strong) | highcharts/options/series.d.ts:733 |
| Plotly.js | native | trace.connectgaps | dts-path (strong) | plot-schema.json#traces.{contour,heatmap,scatter,scatter3d,scattercarpet,scattergeo,…}.attributes.connectgaps |
| Nivo | native | ~AllowedValue | dts-grep (weak) | @nivo/line/dist/types/types.d.ts:11 null y values create gaps; no connect option |
| Victory | partial | — | doc-cited (weak) | — Section "Line Charts - Null Data" says null data points will be skipped (commerce.nearform.com docs URL redirects here); nothing in the .d.cts types declares null handling |
| visx | native | LinePath.defined | dts-path (strong) | @visx/shape/lib/types/D3ShapeConfig.d.ts:41 |
| ApexCharts | native | stroke, ApexAxisChartSeries.data | dts-path (strong) | apexcharts/types/apexcharts.d.ts:1704, apexcharts/types/apexcharts.d.ts:2787 |
| Tremor (npm) | native | LineChart.connectNulls | dts-path (strong) | @tremor/react/dist/index.d.ts:128 |
| Observable Plot | native | line | dts-indirect (weak) | @observablehq/plot/src/marks/line.d.ts:113 undefined values create gaps. Indirect source: the gap behaviour is stated only in the doc comment on line(). |
| Vega-Lite | native | MarkConfig.invalid | dts-path (strong) | vega-lite/build/invalid.d.ts:34 mark.invalid / config.mark.invalid: 'filter' \| 'break-paths-show-domains' ... |
| AG Charts | native | series.connectMissingData | dts-path (strong) | ag-charts-types/dist/types/src/series/cartesian/areaOptions.d.ts:42 |
| amCharts 5 | native | ILineSeriesSettings.connect | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/series/LineSeries.d.ts:21 LineSeries connect / autoGapCount |
| Google Charts | native | LineChartOptions.interpolateNulls | dts-path (strong) | @types/google.visualization/index.d.ts:797 |
| uPlot | native | Options.series.spanGaps | dts-path (strong) | uplot/dist/uPlot.d.ts:903 |
| TradingView Lightweight Charts | native | WhitespaceData | dts-path (strong) | lightweight-charts/dist/typings.d.ts:4611 whitespace points create gaps |
| MUI X Charts | native | LineChart.series.connectNulls | dts-path (strong) | @mui/x-charts/models/seriesType/line.d.mts:87 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | — | doc-cited (weak) | — Line mark style table documents connect (connect null values), defined and the connect* styles; not declared in the types |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
