# Axis pointer label

ChartKit: **native**

Value label on the axis following the cursor

Matrix status: `native`. Verification: `runtime-probe` (strong).

tooltip.crosshairLabel prints the hovered x value on the guide, at the axis edge.

Source: packages/core/src/interact.ts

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
  "tooltip": {
    "crosshairLabel": true
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | native | axisPointer.label, xAxis.axisPointer | dts-path (strong) | echarts/types/dist/shared.d.ts:8181, echarts/types/dist/shared.d.ts:2617 |
| Highcharts | native | xAxis.crosshair.label | dts-path (strong) | highcharts/highcharts.d.ts:5279 |
| Plotly.js | native | layout.xaxis.showspikes | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.showspikes |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | native | VictoryCursorContainer.cursorLabel | dts-path (strong) | victory-cursor-container/dist/victory-cursor-container.d.cts:33 |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | native | xaxis.crosshairs, xaxis.tooltip | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5384, apexcharts/types/apexcharts.d.ts:5407 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | crosshairX | dts-path (strong) | @observablehq/plot/src/marks/crosshair.d.ts:74 crosshair mark shows axis values |
| Vega-Lite | none | — | dts-absence (absence) | — |
| AG Charts | native | AgCrosshairOptions.label | dts-path (strong) | ag-charts-types/dist/types/src/chart/crosshairOptions.d.ts:21 |
| amCharts 5 | native | IAxisSettings.tooltip | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/Axis.d.ts:119 axis.tooltip shows value on axis |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | native | Options.cursor | dts-path (strong) | uplot/dist/uPlot.d.ts:390 |
| TradingView Lightweight Charts | native | CrosshairLineOptions.labelVisible | dts-path (strong) | lightweight-charts/dist/typings.d.ts:1071 |
| MUI X Charts | native | ChartsAxisHighlight, ChartsAxisHighlightValue | dts-path (strong) | @mui/x-charts/ChartsAxisHighlight/ChartsAxisHighlight.d.mts:12, @mui/x-charts/ChartsAxisHighlightValue/ChartsAxisHighlightValue.d.ts:54 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | unknown | — | unverified (unknown) | — Not decided: no line in the 5.4.8 types and no docs page shows this (pointer review, 2026-12-03). Searched crosshairs, crosshairsX, label in spec/interaction.d.ts (TooltipInteraction) and the docs tooltip page: crosshair lines are documented but no axis value label following the cursor. |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
