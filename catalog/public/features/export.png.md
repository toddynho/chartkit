# PNG export

ChartKit: **native**

Export the chart as a PNG

Matrix status: `native`. Verification: `dts-path` (strong).

toPNG draws the SVG on a canvas. Same-origin fonts only; remote images can taint it.

Source: chartkit:packages/core/src/generated/schema.ts:2611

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
    "export": [
      "png",
      "svg",
      "csv"
    ]
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | Chart.toBase64Image | dts-path (strong) | chart.js/dist/types/index.d.ts:585 |
| Recharts | none | — | dts-absence (absence) | — SVG; use a third-party rasteriser |
| Apache ECharts | native | ECharts.getDataURL | dts-path (strong) | echarts/types/dist/echarts.d.ts:9112 |
| Highcharts | plugin | ExportingOptions.type=image/png | dts-path (strong) | highcharts/highcharts.d.ts:11341 exporting module |
| Plotly.js | native | toImage | dts-path (strong) | @types/plotly.js/index.d.ts:534 |
| Nivo | plugin | — | npm (weak) | — |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | native | ~dataURI | dts-grep (weak) | apexcharts/types/apexcharts.d.ts:325 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | plugin | — | npm (weak) | — actions export PNG |
| AG Charts | native | ~download | dts-grep (weak) | ag-charts-types/dist/types/src/chartBuilderOptions.d.ts:118 AgCharts download / getImageDataURL |
| amCharts 5 | plugin | ExportingFormats=png | dts-path (strong) | @amcharts/amcharts5/.internal/plugins/exporting/Exporting.d.ts:18 |
| Google Charts | native | ~getImageURI | dts-grep (weak) | @types/google.visualization/index.d.ts:646 |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | native | ~takeScreenshot | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:1767 |
| MUI X Charts | native (pro) | UseChartProExportPublicApi.exportAsImage | dts-path (strong) | @mui/x-charts-pro/internals/plugins/useChartProExport/useChartProExport.types.d.ts:95 |
| Mermaid (chart-ish diagrams only) | plugin | — | npm (weak) | — |
| AntV G2 | unknown | ~toDataURL\|downloadImage | unverified (unknown) | — Not decided: no export method in @antv/g2 5.4.8 (toDataURL appears only inside the heatmap shape). A PNG can be read from the underlying canvas, which was not scored. |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
