# Conditional / threshold colouring

ChartKit: **native**

Colour by value threshold (negative red, above target green)

Matrix status: `native`. Verification: `runtime-probe` (strong).

mark.colorRules recolours bar, line points, scatter, and pie. First match wins. Tokens negative, positive, and accent follow the theme. Probed by rendering.

Source: packages/core/src/generated/schema.ts:975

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
    "colorRules": [
      {
        "color": "accent",
        "gt": 0
      }
    ]
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | partial | Scriptable | dts-path (strong) | chart.js/dist/types/index.d.ts:44 scriptable options |
| Recharts | partial | Cell | dts-path (strong) | recharts/types/component/Cell.d.ts:29 |
| Apache ECharts | native | visualMap | dts-path (strong) | echarts/types/dist/shared.d.ts:12590 piecewise visualMap |
| Highcharts | native | plotOptions.series.zones, plotOptions.series.negativeColor | dts-path (strong) | highcharts/options/series.d.ts:1393, highcharts/options/series.d.ts:1087 |
| Plotly.js | partial | trace.marker.colorscale | dts-path (strong) | plot-schema.json#traces.{bar,barpolar,funnel,histogram,icicle,quiver,…}.attributes.marker.colorscale |
| Nivo | partial | Bar.colors | dts-path (strong) | @nivo/bar/dist/types/types.d.ts:170 function |
| Victory | partial | VictoryBar.style | dts-path (strong) | victory-bar/dist/victory-bar.d.cts:15 |
| visx | partial | Bar.fill | dts-path (strong) | @types/react/index.d.ts:3806 |
| ApexCharts | native | plotOptions.bar.colors.ranges | dts-path (strong) | apexcharts/types/apexcharts.d.ts:3414 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | partial | MarkOptions.fill | dts-path (strong) | @observablehq/plot/src/mark.d.ts:334 |
| Vega-Lite | native | Encoding.color.condition | dts-path (strong) | vega-lite/build/channeldef.d.ts:72 conditional encoding |
| AG Charts | partial | AgBarSeriesThemeableOptions.itemStyler | dts-path (strong) | ag-charts-types/dist/types/src/series/cartesian/barOptions.d.ts:72 |
| amCharts 5 | native | Template.adapters | dts-path (strong) | @amcharts/amcharts5/.internal/core/util/Template.d.ts:130 |
| Google Charts | partial | google.visualization.DataTableColumnDescription.role | dts-indirect (weak) | @types/google.visualization/index.d.ts:222 Indirect source: the types show only that a column can have a role; the style role name is a plain string. |
| uPlot | partial | uPlot.Series.fill | dts-path (strong) | uplot/dist/uPlot.d.ts:935 |
| TradingView Lightweight Charts | native | BaselineSeries | dts-path (strong) | lightweight-charts/dist/typings.d.ts:7 baseline series colours above/below |
| MUI X Charts | native | AxisScaleConfig.linear.colorMap, PiecewiseColorConfig.type=piecewise | dts-path (strong) | @mui/x-charts/models/axis.d.ts:392, @mui/x-charts/models/colorMapping.d.ts:23 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | partial | ~threshold | dts-grep (weak) | @antv/g2/lib/index.d.ts:100 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
