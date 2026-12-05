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
| Chart.js | native | Chart.canvas | dts-path (strong) | chart.js/dist/types/index.d.ts:536 |
| Recharts | none | — | probe-review (absence) | — The one hit is a comment. SVG only. |
| Apache ECharts | native | EChartsInitOpts.renderer=canvas | dts-path (strong) | echarts/types/dist/echarts.d.ts:9017 |
| Highcharts | partial | BoostOptions.enabled | dts-path (strong) | highcharts/highcharts.d.ts:5554 SVG by default; boost module draws to WebGL/canvas (modules/boost-canvas) |
| Plotly.js | none | — | dts-absence (absence) | — SVG + WebGL |
| Nivo | native | ResponsiveLineCanvas, LineCanvas | dts-path (strong) | @nivo/line/dist/types/ResponsiveLineCanvas.d.ts:4, @nivo/line/dist/types/LineCanvas.d.ts:3 |
| Victory | partial | CanvasGroup | dts-path (strong) | victory-canvas/dist/canvas-group.d.cts:10 victory-canvas primitives (CanvasGroup with CanvasBar, CanvasCurve, CanvasPoint) for bar, line and scatter only. SVG is the default. |
| visx | none | — | probe-review (absence) | — Hits are comments in EditableAnnotation. SVG components only. |
| ApexCharts | native | chart.renderer=canvas | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2349 Needs import apexcharts/features/renderer-canvas; SVG is the default. |
| Tremor (npm) | none | — | probe-review (absence) | — The one hit is a colour-shade token (canvasBackground). |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | plugin | — | npm (weak) | — renderer 'canvas' |
| AG Charts | native | — | doc-cited (weak) | — Page introduces AG Charts as a high-performance, canvas-based JavaScript charting library; no renderer option exists in the types. |
| amCharts 5 | native | IRootSettings.renderer | dts-indirect (weak) | @amcharts/amcharts5/.internal/core/Root.d.ts:184 Indirect source: the root renderer setting; amCharts 5 draws to canvas by default. |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | native | uPlot.ctx | dts-path (strong) | uplot/dist/uPlot.d.ts:22 |
| TradingView Lightweight Charts | native | — | doc-cited (weak) | — Docs page on the canvas rendering target says custom series and primitive renderers draw with the browser's 2D Canvas API through a CanvasRenderingContext2D; the types only import the fancy-canvas target type. |
| MUI X Charts | partial (premium) | ScatterChartPremium.renderer=webgl | dts-path (strong) | @mui/x-charts-premium/ScatterChartPremium/ScatterChartPremium.d.ts:22 A WebGL canvas for ScatterChartPremium and HeatmapPremium only. Everything else is SVG. |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | RuntimeOptions.renderer | dts-path (strong) | @antv/g2/lib/api/runtime.d.ts:11 default G canvas renderer |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
