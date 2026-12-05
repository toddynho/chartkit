# Axis title position / alignment

ChartKit: **native**

Where the title sits along the axis

Matrix status: `native`. Verification: `runtime-probe` (strong).

titlePosition is start, center, or end on x, y, and y2. titleRotate sets the y and y2 title angle. Drawn on createRenderer([line]).

Source: packages/core/src/generated/schema.ts:1044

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
      "titlePosition": "end",
      "title": "Quarter"
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | CartesianScaleOptions.title.align | dts-path (strong) | chart.js/dist/types/index.d.ts:3319 title.align |
| Recharts | partial | XAxis.label | dts-path (strong) | recharts/types/util/types.d.ts:867 Label position prop |
| Apache ECharts | native | xAxis.nameLocation | dts-path (strong) | echarts/types/dist/shared.d.ts:2582 |
| Highcharts | native | xAxis.title.align | dts-path (strong) | highcharts/highcharts.d.ts:109298 |
| Plotly.js | native | layout.xaxis.title.standoff | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.title.standoff |
| Nivo | native | AxisProps.legendPosition | dts-path (strong) | @nivo/axes/dist/types/types.d.ts:23 |
| Victory | native | VictoryAxis.axisLabelComponent | dts-path (strong) | victory-core/dist/victory-theme/types.d.cts:34 |
| visx | native | AxisBottom.labelOffset | dts-path (strong) | @visx/axis/lib/types.d.ts:40 |
| ApexCharts | native | xaxis.title.offsetX | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5374 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | ScaleOptions.labelAnchor | dts-path (strong) | @observablehq/plot/src/scales.d.ts:624 |
| Vega-Lite | native | ~titleAnchor\|titleAlign | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:1798 |
| AG Charts | unknown | — | unverified (unknown) | — Not decided: no line in the 14.3.0 types and no docs page shows this (pointer review, 2026-12-03). Nothing in the types positions or aligns the title along the axis: AgAxisCaptionOptions has spacing (gap from the axis), AgCartesianAxisCaptionOptions.orientation rotates it, and AgCartesianAxisCrossAt.titlePlacement only chooses crossing point vs edge. Read chart/axisOptions.d.ts and chart/cartesianOptions.d.ts in full; no title align/position/anchor member. |
| amCharts 5 | native | ILabelSettings.centerX | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Sprite.d.ts:132 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | native | Options.axes.labelGap | dts-path (strong) | uplot/dist/uPlot.d.ts:1090 |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | XAxis.labelStyle | dts-path (strong) | @mui/x-charts/models/axis.d.ts:95 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | — | doc-cited (weak) | — Axis page option table documents titlePosition and titleSpacing; not in the public types |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
