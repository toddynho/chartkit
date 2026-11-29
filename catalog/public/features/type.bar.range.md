# Range / floating bar

ChartKit: **native**

Bars from a low to a high value

Matrix status: `native`. Verification: `dts-path` (strong).

Floating bar from low to high per category. The bar does not start at zero.

Source: chartkit:packages/core/src/charts/bar-range.ts:1

## ChartKit spec

```json
{
  "version": "1",
  "type": "bar-range",
  "data": [
    {
      "month": "Jan",
      "min": -2,
      "max": 6
    },
    {
      "month": "Jul",
      "min": 17,
      "max": 29
    }
  ],
  "encoding": {
    "x": "month",
    "low": "min",
    "high": "max"
  },
  "a11y": {
    "alt": "July is warm."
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
| Chart.js | partial | ChartTypeRegistry.bar | dts-path (strong) | chart.js/dist/types/index.d.ts:3762 data as [low, high] tuples (floating bars) |
| Recharts | partial | Bar.dataKey | dts-path (strong) | recharts/types/util/types.d.ts:1317 dataKey returning [low, high] |
| Apache ECharts | manual | series.type=custom | dts-mechanism (weak) | echarts/types/src/chart/custom/CustomSeries.d.ts:208 stacked transparent series or custom |
| Highcharts | native | series.type=columnrange | dts-path (strong) | highcharts/options/columnrange.d.ts:1246 |
| Plotly.js | native | trace.base | dts-path (strong) | plot-schema.json#traces.{bar,barpolar,waterfall}.attributes.base |
| Nivo | manual | Line.layers | dts-mechanism (weak) | @nivo/line/dist/types/types.d.ts:171 |
| Victory | native | VictoryBar, ~y0 | dts-path (strong) | victory-bar/dist/victory-bar.d.cts:70, victory-histogram/dist/victory-histogram.d.cts:4 |
| visx | native | Bar | dts-path (strong) | @visx/shape/lib/shapes/Bar.d.ts:9 manual geometry |
| ApexCharts | native | chart.type=rangeBar | dts-path (strong) | apexcharts/types/apexcharts.d.ts:1984 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | barY, ~y1 | dts-path (strong) | @observablehq/plot/src/marks/bar.d.ts:203, @observablehq/plot/src/scales.d.ts barY({y1, y2}) |
| Vega-Lite | native | mark=bar, ~y2 | dts-path (strong) | vega-lite/build/spec/unit.d.ts:19, vega-lite/build/vega-lite-schema.json:990 |
| AG Charts | native | series.type=range-bar | dts-path (strong) | ag-charts-types/dist/types/src/series/cartesian/rangeBarOptions.d.ts:90 |
| amCharts 5 | native | ~openValueYField | dts-grep (weak) | @amcharts/amcharts5/.internal/charts/xy/series/XYSeries.d.ts:292 |
| Google Charts | partial | ~interval | dts-grep (weak) | @types/google.visualization/index.d.ts:46 interval roles or Timeline |
| uPlot | manual | Options.hooks | dts-mechanism (weak) | uplot/dist/uPlot.d.ts:394 |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | manual | ChartsContainer | dts-mechanism (weak) | @mui/x-charts/ChartsContainer/ChartsContainer.d.mts:34 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | MarkTypes=interval, ~y1 | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:13, @antv/g2/lib/index.d.ts |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
