# Pan

ChartKit: **native**

Drag to move the visible range

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:1153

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
    "pan": true
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — |
| Recharts | none | — | probe-review (absence) | — Hits are substrings (colorPanel, Panorama, the Brush preview). No pan gesture. Hits not read one by one. |
| Apache ECharts | native | dataZoom | dts-path (strong) | echarts/types/dist/shared.d.ts:12589 inside dataZoom moveOnMouseMove |
| Highcharts | native | chart.panning | dts-path (strong) | highcharts/highcharts.d.ts:6454 |
| Plotly.js | native | layout.dragmode=pan | dts-path (strong) | plot-schema.json#layout.layoutAttributes.dragmode |
| Nivo | none | — | probe-review (absence) | — Hits are substrings (skipAngle, span). Hits not read one by one. |
| Victory | native | VictoryZoomContainer.allowPan | dts-path (strong) | victory-zoom-container/dist/victory-zoom-container.d.cts:9 |
| visx | native | Zoom | dts-path (strong) | @visx/zoom/lib/Zoom.d.ts:60 |
| ApexCharts | native | chart.toolbar.tools.pan | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2411 |
| Tremor (npm) | none | — | probe-review (absence) | — Hits are TabPanel and DialogPanel (substring pan). Hits not read one by one. |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | native | IntervalSelectionConfig.translate | dts-path (strong) | vega-lite/build/selection.d.ts:152 |
| AG Charts | native (ent) | AgZoomOptions.enablePanning | dts-path (strong) | ag-charts-types/dist/types/src/chart/zoomOptions.d.ts:125 |
| amCharts 5 | native | IXYChartSettings.panX | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/XYChart.d.ts:49 |
| Google Charts | native | LineChartOptions.explorer | dts-path (strong) | @types/google.visualization/index.d.ts:791 explorer.actions includes dragToPan (action names are strings and are not in the types). |
| uPlot | manual | Options.hooks | dts-mechanism (weak) | uplot/dist/uPlot.d.ts:394 demos |
| TradingView Lightweight Charts | native | ~handleScroll | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:993 |
| MUI X Charts | native (pro) | ZoomOptions.panning | dts-path (strong) | @mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/zoom.types.d.ts:61 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — No pan. Hits are substrings (participants, tspan). Hits not read one by one. |
| AntV G2 | native | ~scrollbar | dts-grep (weak) | @antv/g2/lib/index.d.ts:118 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
