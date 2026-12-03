# Brush / range selection

ChartKit: **native**

Drag to select a range and emit it

Matrix status: `native`. Verification: `dts-path` (strong).

emits 'rangechange'

Source: chartkit:packages/core/src/generated/schema.ts:1157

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
  "interaction": {
    "brush": "x"
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | native | Brush | dts-path (strong) | recharts/types/cartesian/Brush.d.ts |
| Apache ECharts | native | brush | dts-path (strong) | echarts/types/dist/shared.d.ts:12586 |
| Highcharts | native | chart.zooming | dts-path (strong) | highcharts/highcharts.d.ts:6692 zoom selection; navigator/rangeSelector in Stock |
| Plotly.js | native | layout.dragmode=select | dts-path (strong) | plot-schema.json#layout.layoutAttributes.dragmode |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | native | VictoryBrushContainer | dts-path (strong) | victory-brush-container/dist/victory-brush-container.d.cts:131 |
| visx | native | Brush | dts-path (strong) | @visx/brush/lib/Brush.d.ts:59 |
| ApexCharts | native | chart.brush | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2134 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | native | IntervalSelectionConfig.type=interval | dts-path (strong) | vega-lite/build/selection.d.ts:25 params select: interval |
| AG Charts | native | AgChartSelectionOptions.enableDrag | dts-path (strong) | ag-charts-types/dist/types/src/chart/selectionOptions.d.ts:27 |
| amCharts 5 | native | IXYCursorSettings.behavior=selectX | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/XYCursor.d.ts:31 XYCursor behavior: 'selectX' |
| Google Charts | native | google.visualization.ChartExplorer.actions | dts-path (strong) | @types/google.visualization/index.d.ts:468 |
| uPlot | native | Options.cursor.drag, Options.select | dts-path (strong) | uplot/dist/uPlot.d.ts:589, uplot/dist/uPlot.d.ts:386 |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | ChartsBrushOverlay, LineChart.brushConfig | dts-path (strong) | @mui/x-charts/ChartsBrushOverlay/ChartsBrushOverlay.d.mts:11, @mui/x-charts/internals/plugins/featurePlugins/useChartBrush/useChartBrush.types.d.ts:71 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | ~brushXHighlight\|brushFilter | dts-grep (weak) | @antv/g2/lib/index.d.ts:146 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
