# Waterfall

ChartKit: **native**

Running total with positive/negative deltas and totals

Matrix status: `native`. Verification: `dts-path` (strong).

@chartkitdev/core/extra

Source: chartkit:packages/core/src/generated/schema.ts:24

## ChartKit spec

```json
{
  "version": "1",
  "type": "waterfall",
  "data": [
    {
      "x": "Open",
      "y": 120,
      "total": true
    },
    {
      "x": "Won",
      "y": 40
    },
    {
      "x": "Close",
      "y": 160,
      "total": true
    }
  ],
  "encoding": {
    "x": "x",
    "y": "y"
  },
  "a11y": {
    "alt": "Close is up."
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
| Chart.js | manual | Plugin.afterDatasetsDraw | dts-mechanism (weak) | chart.js/dist/types/index.d.ts:1086 |
| Recharts | manual | Customized | dts-mechanism (weak) | recharts/types/component/Customized.d.ts:30 |
| Apache ECharts | manual | series.type=custom | dts-mechanism (weak) | echarts/types/src/chart/custom/CustomSeries.d.ts:208 documented stacked-bar recipe |
| Highcharts | native | series.type=waterfall | dts-path (strong) | highcharts/options/waterfall.d.ts:1475 |
| Plotly.js | native | trace.type=waterfall | dts-path (strong) | plot-schema.json#traces.waterfall |
| Nivo | manual | Line.layers | dts-mechanism (weak) | @nivo/line/dist/types/types.d.ts:171 |
| Victory | manual | VictoryBarProps.dataComponent | dts-mechanism (weak) | victory-core/dist/victory-util/common-props.d.cts:9 |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | native | chart.type=waterfall | dts-path (strong) | apexcharts/types/apexcharts.d.ts:1984 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | manual | barY | dts-indirect (weak) | @observablehq/plot/src/marks/bar.d.ts:203 barY with cumulative transform (documented example). Indirect source: built from the barY mark with a cumulative transform, not from a custom render function; there is no dedicated mark. |
| Vega-Lite | manual | TopLevelSpec.layer | dts-mechanism (weak) | vega-lite/build/spec/layer.d.ts:27 window transform recipe in examples |
| AG Charts | native | series.type=waterfall | dts-path (strong) | ag-charts-types/dist/types/src/series/cartesian/waterfallOptions.d.ts:95 |
| amCharts 5 | manual | Graphics | dts-mechanism (weak) | @amcharts/amcharts5/.internal/core/render/Graphics.d.ts:162 documented 'waterfall' demo using openValueY |
| Google Charts | partial | CandlestickChart | dts-path (strong) | @types/google.visualization/index.d.ts:1260 documented waterfall trick using candlestick |
| uPlot | manual | Options.hooks | dts-mechanism (weak) | uplot/dist/uPlot.d.ts:394 |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | manual | ChartsContainer | dts-mechanism (weak) | @mui/x-charts/ChartsContainer/ChartsContainer.d.mts:34 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | manual | ~interval | dts-indirect (weak) | @antv/g2/lib/index.d.ts:65 interval + y1 recipe. Indirect source: built from the interval mark with y and y1, not from register(). |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
