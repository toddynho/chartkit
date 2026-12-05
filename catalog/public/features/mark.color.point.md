# Per-point / per-category colour

ChartKit: **native**

Colour individual bars, slices or points

Matrix status: `native`. Verification: `runtime-probe` (strong).

encoding.color names a category or a paint column. domain and range map values to colours. Drawn on bar, scatter, and pie. Probed by rendering.

Source: packages/core/src/generated/schema.ts:482

## ChartKit spec

```json
{
  "version": "1",
  "type": "bar",
  "data": [
    {
      "lane": "A",
      "stops": 12,
      "group": "A"
    },
    {
      "lane": "C",
      "stops": 15,
      "group": "B"
    }
  ],
  "encoding": {
    "x": "lane",
    "y": "stops",
    "color": "group"
  },
  "a11y": {
    "alt": "Lane C has more."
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
| Chart.js | native | ChartConfiguration.data.datasets.backgroundColor | dts-path (strong) | chart.js/dist/types/index.d.ts:1863 array or scriptable |
| Recharts | native | Cell | dts-path (strong) | recharts/types/component/Cell.d.ts:29 <Cell fill> per datum |
| Apache ECharts | native | series.data, SeriesOption.colorBy=data | dts-path (strong) | echarts/types/dist/shared.d.ts:11188, echarts/types/dist/echarts.d.ts:8341 data item itemStyle / colorBy:'data' |
| Highcharts | native | plotOptions.column.colorByPoint | dts-path (strong) | highcharts/options/column.d.ts:680 |
| Plotly.js | native | trace.marker.color | dts-path (strong) | plot-schema.json#traces.{bar,barpolar,box,funnel,histogram,histogram2d,…}.attributes.marker.color array |
| Nivo | native | Bar.colorBy | dts-path (strong) | @nivo/bar/dist/types/types.d.ts:169 |
| Victory | partial | VictoryBar.style | dts-path (strong) | victory-bar/dist/victory-bar.d.cts:15 functional style per datum |
| visx | native | Bar.fill | dts-path (strong) | @types/react/index.d.ts:3806 |
| ApexCharts | native | plotOptions.bar.distributed | dts-path (strong) | apexcharts/types/apexcharts.d.ts:3390 |
| Tremor (npm) | partial | BarList | dts-path (strong) | @tremor/react/dist/index.d.ts:640 single colour per category series |
| Observable Plot | native | MarkOptions.fill | dts-path (strong) | @observablehq/plot/src/mark.d.ts:334 fill channel per datum |
| Vega-Lite | native | Encoding.color | dts-path (strong) | vega-lite/build/encoding.d.ts:86 |
| AG Charts | native | AgBarSeriesThemeableOptions.itemStyler | dts-path (strong) | ag-charts-types/dist/types/src/series/cartesian/barOptions.d.ts:72 itemStyler callback |
| amCharts 5 | native | ISpriteSettings.templateField | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Sprite.d.ts:234 template adapters / heatRules |
| Google Charts | native | google.visualization.DataTableColumnDescription.role | dts-indirect (weak) | @types/google.visualization/index.d.ts:222 style role column. Indirect source: the types show only that a column can have a role; the style role name is a plain string. |
| uPlot | partial | uPlot.Series.BarsPathBuilderDisplay.fill | dts-indirect (weak) | uplot/dist/uPlot.d.ts:743 fill can be a function (gradient), not per point. Indirect source: a bar fill facet per data point; lines and points have no per-point colour. |
| TradingView Lightweight Charts | native | HistogramData.color | dts-path (strong) | lightweight-charts/dist/typings.d.ts:1326 per-bar color field in data |
| MUI X Charts | native | AxisScaleConfig.band.colorMap | dts-path (strong) | @mui/x-charts/models/axis.d.ts:341 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | ChannelTypes=color | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:14 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
