# Large dataset mode (100k+ points)

ChartKit: **native**

Dedicated large-data rendering paths

Matrix status: `native`. Verification: `dts-path` (strong).

Canvas paints line, area, scatter, bar, heatmap, and candlestick from the sampled geometry. Columnar data.sampling is lttb, minmax, or none. auto from 100000 rows. Typed-array append. Other types stay SVG.

Source: chartkit:packages/core/src/generated/schema.ts:82, chartkit:packages/core/src/generated/schema.ts:177

## ChartKit spec

```json
{
  "version": "1",
  "type": "line",
  "data": {
    "columns": {
      "quarter": [
        "Q1",
        "Q2"
      ],
      "units": [
        40,
        55
      ]
    },
    "sampling": "lttb"
  },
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
| Chart.js | partial | ChartConfiguration.options.parsing | dts-path (strong) | chart.js/dist/types/index.d.ts:54 canvas; parsing:false + decimation documented |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | native | series.large, series.progressive | dts-path (strong) | echarts/types/dist/shared.d.ts:11154, echarts/types/dist/shared.d.ts:8347 |
| Highcharts | plugin | Highcharts.PlotLineOptions.boostThreshold | dts-path (strong) | highcharts/options/line.d.ts:608 boost module (WebGL) |
| Plotly.js | partial | trace.type=scattergl | dts-path (strong) | plot-schema.json#traces.scattergl WebGL traces |
| Nivo | partial | ResponsiveLineCanvas | dts-path (strong) | @nivo/line/dist/types/ResponsiveLineCanvas.d.ts:4 canvas variants |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | native | chart.rendererThreshold | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2350 renderer: auto switches to the canvas renderer above rendererThreshold (needs the renderer-canvas feature import); animations.largeDatasetThreshold also exists. |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | none | — | dts-absence (absence) | — |
| AG Charts | partial | AgScatterSeriesThemeableOptions.maxRenderedItems | dts-path (strong) | ag-charts-types/dist/types/src/series/cartesian/scatterOptions.d.ts:37 canvas renderer |
| amCharts 5 | none | — | dts-absence (absence) | — |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | native | — | doc-cited (weak) | — README (the library's own docs) states it creates a chart of 166,650 points in 25ms and scales ~100,000 pts/ms |
| TradingView Lightweight Charts | native | HorzScaleOptions.enableConflation | dts-indirect (weak) | lightweight-charts/dist/typings.d.ts:1506 Indirect source: enableConflation merges bars when zoomed far out; no option named for large data. |
| MUI X Charts | native | ChartsWebGLLayer | dts-path (strong) | @mui/x-charts-premium/ChartsWebGLLayer/ChartsWebGLLayer.d.ts:2 premium WebGL layer |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | none | — | dts-absence (absence) | — |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
