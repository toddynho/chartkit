# Selection (point / multi / series)

ChartKit: **native**

Persisted selection of points or series

Matrix status: `native`. Verification: `runtime-probe` (strong).

point or series. Shift, Ctrl, or Meta adds. Escape or a background click clears. --ck-dim fades the rest and --ck-selected strokes the chosen mark.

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
  "interaction": {
    "select": "point"
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | none | — | probe-review (absence) | — Hits are Redux state selectors. No selection state on points or series. Hits not read one by one. |
| Apache ECharts | native | series.selectedMode | dts-path (strong) | echarts/types/dist/shared.d.ts:8378 |
| Highcharts | native | plotOptions.series.allowPointSelect | dts-path (strong) | highcharts/options/series.d.ts:568 |
| Plotly.js | native | layout.clickmode, PlotData.selectedpoints | dts-path (strong) | plot-schema.json#layout.layoutAttributes.clickmode, @types/plotly.js/index.d.ts:1717 |
| Nivo | none | — | probe-review (absence) | — Hits are chord hover-state hooks (useChordSelection); nothing persists a selection. |
| Victory | native | VictorySelectionContainer | dts-path (strong) | victory-selection-container/dist/victory-selection-container.d.cts:91 |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | native | states.active.allowMultipleDataPointsSelection | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2656 |
| Tremor (npm) | partial | BarChart.onValueChange | dts-path (strong) | @tremor/react/dist/index.d.ts:74 single active category |
| Observable Plot | manual | plot | dts-indirect (weak) | @observablehq/plot/src/plot.d.ts:434 Indirect source: plot() returns an SVG element; selection state is yours to keep and re-render from. |
| Vega-Lite | native | SelectionParameter.select | dts-path (strong) | vega-lite/build/selection.d.ts:186 params select: point \| interval |
| AG Charts | native | AgBaseThemeableChartOptions.selection | dts-path (strong) | ag-charts-types/dist/types/src/chart/chartOptions.d.ts:286 |
| amCharts 5 | native | ISpriteSettings.toggleKey | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Sprite.d.ts:267 |
| Google Charts | native | google.visualization.LineChartOptions.selectionMode | dts-path (strong) | @types/google.visualization/index.d.ts:803 |
| uPlot | native | Options.select | dts-path (strong) | uplot/dist/uPlot.d.ts:386 |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | LineChart.highlightedItem | dts-path (strong) | @mui/x-charts/internals/plugins/featurePlugins/useChartHighlight/useChartHighlight.types.d.ts:23 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — No selection on charts. Hits are CSS class selectors. |
| AntV G2 | native | ~elementSelect | dts-grep (weak) | @antv/g2/lib/index.d.ts:137 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
