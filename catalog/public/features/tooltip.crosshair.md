# Crosshair / guide line

ChartKit: **native**

Vertical (and horizontal) guide line following the cursor

Matrix status: `native`. Verification: `dts-path` (strong).

tooltip.crosshair draws the guide. tooltip.crosshairLabel prints the x value on it.

Source: chartkit:packages/core/src/generated/schema.ts:200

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
    "crosshair": true
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — |
| Recharts | native | Tooltip.cursor | dts-path (strong) | recharts/types/component/Tooltip.d.ts:86 |
| Apache ECharts | native | tooltip.axisPointer.type | dts-path (strong) | echarts/types/dist/shared.d.ts:6795 'line' \| 'cross' \| 'shadow' |
| Highcharts | native | xAxis.crosshair, yAxis.crosshair | dts-path (strong) | highcharts/highcharts.d.ts:108188, highcharts/highcharts.d.ts:110109 |
| Plotly.js | native | layout.xaxis.showspikes, layout.spikedistance | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.showspikes, plot-schema.json#layout.layoutAttributes.spikedistance |
| Nivo | native | Line.enableCrosshair, Line.crosshairType | dts-path (strong) | @nivo/line/dist/types/types.d.ts:183, @nivo/line/dist/types/types.d.ts:184 |
| Victory | native | VictoryCursorContainer | dts-path (strong) | victory-cursor-container/dist/victory-cursor-container.d.cts:76 |
| visx | native | ~showVerticalCrosshair\|showHorizontalCrosshair | dts-grep (weak) | @visx/xychart/lib/components/Tooltip.d.ts:26 |
| ApexCharts | native | xaxis.crosshairs.show | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5385 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | crosshair, crosshairX | dts-path (strong) | @observablehq/plot/src/marks/crosshair.d.ts:65, @observablehq/plot/src/marks/crosshair.d.ts:74 |
| Vega-Lite | partial | Mark.rule | dts-path (strong) | vega-lite/build/mark.d.ts:17 rule + selection recipe |
| AG Charts | native | AgBaseCartesianAxisOptions.crosshair | dts-path (strong) | ag-charts-types/dist/types/src/chart/cartesianOptions.d.ts:35 |
| amCharts 5 | native | XYCursor | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/XYCursor.d.ts:166 |
| Google Charts | native | google.visualization.LineChartOptions.crosshair | dts-path (strong) | @types/google.visualization/index.d.ts:787 |
| uPlot | native | Options.cursor | dts-path (strong) | uplot/dist/uPlot.d.ts:390 |
| TradingView Lightweight Charts | native | ~crosshair | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:985 CrosshairMode |
| MUI X Charts | native | ChartsAxisHighlight | dts-path (strong) | @mui/x-charts/ChartsAxisHighlight/ChartsAxisHighlight.d.mts:12 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | TooltipInteraction.crosshairs | dts-path (strong) | @antv/g2/lib/spec/interaction.d.ts:136 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
