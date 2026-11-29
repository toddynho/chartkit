# Canvas output

ChartKit: **partial**

Renders to 2D canvas

Matrix status: `partial`. Verification: `dts-path` (strong).

Line, stacked-area, scatter, bar, heatmap, and candlestick. Axes, legend, title, and annotations stay SVG. Marks are painted from the sampled geometry. auto from 100000 rows. Other types stay SVG and warn CK3033.

Source: chartkit:packages/core/src/generated/schema.ts:82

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
  "render": "canvas"
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ~CanvasRenderingContext2D | dts-grep (weak) | chart.js/dist/types/index.d.ts:537 |
| Recharts | none | — | probe-review (absence) | — The one hit is a comment. SVG only. |
| Apache ECharts | native | ~canvas | dts-grep (weak) | echarts/types/src/chart/heatmap/HeatmapLayer.d.ts:4 |
| Highcharts | partial | ~boostThreshold | dts-grep (weak) | highcharts/highcharts.src.d.ts SVG by default; boost module draws to WebGL/canvas (modules/boost-canvas) |
| Plotly.js | none | — | dts-absence (absence) | — SVG + WebGL |
| Nivo | native | ResponsiveLineCanvas, ~Canvas | dts-path (strong) | @nivo/line/dist/types/ResponsiveLineCanvas.d.ts:4, @nivo/tree/dist/types/types.d.ts |
| Victory | partial | CanvasGroup | dts-path (strong) | victory-canvas/dist/canvas-group.d.cts:10 victory-canvas primitives (CanvasGroup with CanvasBar, CanvasCurve, CanvasPoint) for bar, line and scatter only. SVG is the default. |
| visx | none | — | probe-review (absence) | — Hits are comments in EditableAnnotation. SVG components only. |
| ApexCharts | native | chart.renderer=canvas | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2349 Needs import apexcharts/features/renderer-canvas; SVG is the default. |
| Tremor (npm) | none | — | probe-review (absence) | — The one hit is a colour-shade token (canvasBackground). |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | plugin | — | npm (weak) | — renderer 'canvas' |
| AG Charts | native | ~canvas | dts-grep (weak) | ag-charts-enterprise/dist/types/src/charts/topologyChart.d.ts:2 |
| amCharts 5 | native | ~canvas | dts-grep (weak) | @amcharts/amcharts5/package.json:5 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | native | ~CanvasRenderingContext2D | dts-grep (weak) | uplot/dist/uPlot.d.ts:22 |
| TradingView Lightweight Charts | native | ~canvas | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:3 |
| MUI X Charts | partial (premium) | ScatterChartPremium.renderer=webgl | dts-path (strong) | @mui/x-charts-premium/ScatterChartPremium/ScatterChartPremium.d.ts:22 A WebGL canvas for ScatterChartPremium and HeatmapPremium only. Everything else is SVG. |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | ~canvas | dts-grep (weak) | @antv/g2/lib/data/wordCloud.d.ts:94 default G canvas renderer |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
