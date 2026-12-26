# Shared (index) vs single (nearest) tooltip

ChartKit: **native**

All series at hovered x vs the nearest point

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:196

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
    "mode": "index"
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ChartOptions.interaction.mode | dts-path (strong) | chart.js/dist/types/index.d.ts:1615 interaction.mode 'index' \| 'nearest' ... |
| Recharts | native | Tooltip.shared | dts-path (strong) | recharts/types/component/Tooltip.d.ts:192 |
| Apache ECharts | native | tooltip.trigger | dts-path (strong) | echarts/types/dist/shared.d.ts:6815 'axis' \| 'item' |
| Highcharts | native | tooltip.shared, tooltip.split | dts-path (strong) | highcharts/highcharts.d.ts:107538, highcharts/highcharts.d.ts:107564 |
| Plotly.js | native | layout.hovermode=x unified | dts-path (strong) | plot-schema.json#layout.layoutAttributes.hovermode hovermode x unified or y unified against closest. |
| Nivo | native | Line.enableSlices | dts-path (strong) | @nivo/line/dist/types/types.d.ts:181 |
| Victory | native | VictoryVoronoiContainerProps.voronoiDimension | dts-path (strong) | victory-voronoi-container/dist/victory-voronoi-container.d.cts:14 VictoryVoronoiContainer voronoiDimension |
| visx | native | TooltipData.datumByKey | dts-path (strong) | @visx/xychart/lib/types/tooltip.d.ts:17 xychart Tooltip |
| ApexCharts | native | tooltip.shared, tooltip.intersect | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5211, apexcharts/types/apexcharts.d.ts:5218 |
| Tremor (npm) | none | — | dts-absence (absence) | — shared index tooltip only |
| Observable Plot | native | pointerX | dts-path (strong) | @observablehq/plot/src/interactions/pointer.d.ts:71 tip + pointerX |
| Vega-Lite | partial | PointSelectionConfig.nearest | dts-path (strong) | vega-lite/build/selection.d.ts:96 layer + selection recipe for shared |
| AG Charts | native | AgChartTooltipOptions.mode | dts-path (strong) | ag-charts-types/dist/types/src/chart/tooltipOptions.d.ts:27 tooltip.range 'exact' \| 'nearest' \| number |
| amCharts 5 | native | IXYChartSettings.maxTooltipDistance | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/XYChart.d.ts:91 |
| Google Charts | native | ~focusTarget | dts-grep (weak) | @types/google.visualization/index.d.ts:726 'category' vs 'datum' |
| uPlot | partial | Options.cursor | dts-path (strong) | uplot/dist/uPlot.d.ts:390 |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | ChartsTooltipContainerProps.trigger | dts-path (strong) | @mui/x-charts/ChartsTooltip/ChartsTooltipContainer.d.ts:21 tooltip trigger 'axis' \| 'item' |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — No chart tooltip. Hits are router internals. |
| AntV G2 | native | TooltipInteraction.shared | dts-path (strong) | @antv/g2/lib/spec/interaction.d.ts:132 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
