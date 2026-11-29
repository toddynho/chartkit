# SVG export

ChartKit: **native**

Get the chart as an SVG string/file

Matrix status: `native`. Verification: `dts-path` (strong).

toSVG serializes the live SVG.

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
| Chart.js | none | — | dts-absence (absence) | — canvas |
| Recharts | partial | ~Surface | dts-grep (weak) | recharts/types/container/Surface.d.ts:4 serialise the DOM SVG yourself |
| Apache ECharts | native | ~renderToSVGString\|getSvgDataURL | dts-grep (weak) | echarts/types/dist/shared.d.ts:9106 |
| Highcharts | plugin | ~ExportingMimeTypeValue | dts-grep (weak) | highcharts/highcharts.d.ts:549 exporting module (type image/svg+xml, getSVG), scored like Highcharts PNG and PDF export. |
| Plotly.js | native | ~toImage | dts-grep (weak) | @types/plotly.js/index.d.ts format: 'svg' |
| Nivo | partial | Line | dts-path (strong) | @nivo/line/dist/types/Line.d.ts:4 serialise DOM SVG |
| Victory | partial | VictoryChart | dts-path (strong) | victory-chart/dist/victory-chart.d.cts:3 |
| visx | partial | LinePath | dts-path (strong) | @visx/shape/lib/shapes/LinePath.d.ts:18 |
| ApexCharts | native | ~dataURI\|exportToSVG | dts-grep (weak) | apexcharts/types/apexcharts.d.ts:325 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | partial | plot | dts-path (strong) | @observablehq/plot/src/plot.d.ts:434 returns an SVG element |
| Vega-Lite | plugin | — | npm (weak) | — View.toSVG |
| AG Charts | none | — | probe-review (absence) | — toSVG() and __toSVG() are on internal classes in ag-charts-community, not on the AgChartInstance API in ag-charts-types. |
| amCharts 5 | plugin | ~ExportingFormats | dts-grep (weak) | @amcharts/amcharts5/.internal/plugins/exporting/Exporting.d.ts:18 ExportingFormats includes svg, in the bundled exporting plugin, scored like amCharts PNG and PDF export. |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | probe-review (absence) | @mui/x-charts/locales/utils/imageMimeTypes.d.ts:2 exportAsImage (Pro) writes image/png, image/jpeg or image/webp; no SVG type. Hits not read one by one. |
| Mermaid (chart-ish diagrams only) | native | ~render | dts-grep (weak) | mermaid/dist/internals.d.ts mermaid.render returns SVG string |
| AntV G2 | none | — | dts-absence (absence) | — |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
