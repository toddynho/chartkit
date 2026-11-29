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
| Chart.js | native | ~intersect\|mode | dts-grep (weak) | chart.js/dist/types/utils.d.ts interaction.mode 'index' \| 'nearest' ... |
| Recharts | native | Tooltip.shared | dts-path (strong) | recharts/types/component/Tooltip.d.ts:192 |
| Apache ECharts | native | tooltip.trigger | dts-path (strong) | echarts/types/dist/shared.d.ts:6815 'axis' \| 'item' |
| Highcharts | native | tooltip.shared, tooltip.split | dts-path (strong) | highcharts/highcharts.d.ts:107538, highcharts/highcharts.d.ts:107564 |
| Plotly.js | native | layout.hovermode=x unified | dts-path (strong) | plot-schema.json#layout.layoutAttributes.hovermode hovermode x unified or y unified against closest. |
| Nivo | native | Line.enableSlices | dts-path (strong) | @nivo/line/dist/types/types.d.ts:181 |
| Victory | native | ~VoronoiDimension\|voronoiDimension | dts-grep (weak) | victory-voronoi-container/dist/victory-voronoi-container.d.cts:41 VictoryVoronoiContainer voronoiDimension |
| visx | native | ~showVerticalCrosshair\|snapTooltipToDatumX | dts-grep (weak) | @visx/xychart/lib/components/Tooltip.d.ts:22 xychart Tooltip |
| ApexCharts | native | tooltip.shared, tooltip.intersect | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5211, apexcharts/types/apexcharts.d.ts:5218 |
| Tremor (npm) | none | — | dts-absence (absence) | — shared index tooltip only |
| Observable Plot | native | ~pointerX\|pointer | dts-grep (weak) | @observablehq/plot/src/index.d.ts:7 tip + pointerX |
| Vega-Lite | partial | ~tooltip | dts-grep (weak) | vega-lite/build/vega-lite-schema.json layer + selection recipe for shared |
| AG Charts | native | ~range | dts-grep (weak) | ag-charts-community/dist/types/src/module-support.d.ts tooltip.range 'exact' \| 'nearest' \| number |
| amCharts 5 | native | ~snapToSeries | dts-grep (weak) | @amcharts/amcharts5/.internal/charts/xy/axes/Axis.d.ts:304 |
| Google Charts | native | ~focusTarget | dts-grep (weak) | @types/google.visualization/index.d.ts:726 'category' vs 'datum' |
| uPlot | partial | Options.cursor | dts-path (strong) | uplot/dist/uPlot.d.ts:390 |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | ~trigger | dts-grep (weak) | @mui/x-charts-pro/Heatmap/HeatmapTooltip/HeatmapTooltip.types.d.ts:20 tooltip trigger 'axis' \| 'item' |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — No chart tooltip. Hits are router internals. |
| AntV G2 | native | ~shared | dts-grep (weak) | @antv/g2/lib/composition/facetRect.d.ts |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
