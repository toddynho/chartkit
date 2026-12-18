# Draw order / z-index

ChartKit: **native**

Control series stacking order

Matrix status: `native`. Verification: `render` (strong).

encoding.y[].z and annotations[].z. Higher paints later. Stacked series keep data order. z below 0 paints an annotation under the marks. zIndex repairs to z (CK3064).

Source: chartkit:packages/core/src/renderers/cartesian.ts

## ChartKit spec

```json
{
  "version": "1",
  "type": "line",
  "data": [
    {
      "quarter": "Q1",
      "units": 40,
      "other": 22
    },
    {
      "quarter": "Q2",
      "units": 55,
      "other": 18
    }
  ],
  "encoding": {
    "x": "quarter",
    "y": [
      {
        "field": "units",
        "z": 2
      },
      {
        "field": "other",
        "z": 0
      }
    ]
  },
  "a11y": {
    "alt": "Units stay above the other series."
  },
  "size": {
    "width": 640,
    "height": 260
  },
  "annotations": [
    {
      "type": "rule",
      "axis": "y",
      "value": 30,
      "z": -1,
      "label": "Floor"
    }
  ]
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ChartConfiguration.data.datasets.order | dts-path (strong) | chart.js/dist/types/index.d.ts:83 |
| Recharts | native | Line.zIndex | dts-path (strong) | recharts/types/cartesian/Line.d.ts:263 ZIndexLayer (v3) |
| Apache ECharts | native | series.z, series.zlevel | dts-path (strong) | echarts/types/dist/shared.d.ts:8228, echarts/types/dist/shared.d.ts:8229 |
| Highcharts | native | plotOptions.series.zIndex | dts-path (strong) | highcharts/options/series.d.ts:1377 |
| Plotly.js | partial | PlotData.zorder | dts-path (strong) | @types/plotly.js/index.d.ts:1698 trace order |
| Nivo | native | Line.layers | dts-indirect (weak) | @nivo/line/dist/types/types.d.ts:171 Indirect source: the layers prop, which orders layers and accepts custom ones; there is no option named for this. |
| Victory | partial | VictoryChart | dts-indirect (weak) | victory-chart/dist/victory-chart.d.cts:3 child order. Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| visx | partial | Group | dts-indirect (weak) | @visx/group/lib/Group.d.ts:15 Indirect source: the SVG group primitive; this follows from composing your own SVG, and nothing in the types names it. |
| ApexCharts | native | series.zIndex | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2772 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | partial | marks | dts-path (strong) | @observablehq/plot/src/mark.d.ts:506 mark order |
| Vega-Lite | partial | LayerSpec.layer | dts-path (strong) | vega-lite/build/spec/layer.d.ts:27 |
| AG Charts | unknown | — | unverified (unknown) | — Not decided: no line in the 14.3.0 types; the docs could not be checked for it (pointer review, 2026-12-03). No zIndex or draw-order option in the public types (searched zIndex, z-index, order, front, layer, bringToFront in ag-charts-types). The only related member is AgMultiSeriesHighlightOptions.bringToFront (series/seriesOptions.d.ts:14), which only raises a series while highlighted. Docs not searched beyond the legend and accessibility pages. |
| amCharts 5 | native | Sprite.toFront | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Sprite.d.ts:1336 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | partial | Options.series | dts-indirect (weak) | uplot/dist/uPlot.d.ts:375 series order. Indirect source: series draw in array order; no z-index option. |
| TradingView Lightweight Charts | native | ISeriesApi.setSeriesOrder | dts-path (strong) | lightweight-charts/dist/typings.d.ts:2633 |
| MUI X Charts | partial | ChartsContainer | dts-indirect (weak) | @mui/x-charts/ChartsContainer/ChartsContainer.d.ts:34 Indirect source: draw order is the order of children in ChartsContainer; there is no z-index option. |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | BaseMark.zIndex | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:42 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
