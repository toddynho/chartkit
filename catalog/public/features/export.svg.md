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
| Recharts | partial | Surface | dts-path (strong) | recharts/types/container/Surface.d.ts:26 serialise the DOM SVG yourself |
| Apache ECharts | native | ~renderToSVGString\|getSvgDataURL | dts-grep (weak) | echarts/types/dist/shared.d.ts:9106 |
| Highcharts | plugin | ~ExportingMimeTypeValue | dts-grep (weak) | highcharts/highcharts.d.ts:549 exporting module (type image/svg+xml, getSVG), scored like Highcharts PNG and PDF export. |
| Plotly.js | native | ToImageButtonOptions.format=svg | dts-path (strong) | @types/plotly.js/index.d.ts:2245 format: 'svg' |
| Nivo | partial | Line | dts-indirect (weak) | @nivo/line/dist/types/Line.d.ts:4 serialise DOM SVG. Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| Victory | partial | VictoryChart | dts-indirect (weak) | victory-chart/dist/victory-chart.d.cts:3 Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| visx | partial | LinePath | dts-indirect (weak) | @visx/shape/lib/shapes/LinePath.d.ts:18 Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| ApexCharts | native | ApexCharts.getSvgString | dts-path (strong) | apexcharts/types/apexcharts.d.ts:331 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | partial | plot | dts-path (strong) | @observablehq/plot/src/plot.d.ts:434 returns an SVG element |
| Vega-Lite | plugin | — | npm (weak) | — View.toSVG |
| AG Charts | none | — | probe-review (absence) | — toSVG() and __toSVG() are on internal classes in ag-charts-community, not on the AgChartInstance API in ag-charts-types. |
| amCharts 5 | plugin | ExportingFormats=svg | dts-path (strong) | @amcharts/amcharts5/.internal/plugins/exporting/Exporting.d.ts:18 ExportingFormats includes svg, in the bundled exporting plugin, scored like amCharts PNG and PDF export. |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | probe-review (absence) | @mui/x-charts/locales/utils/imageMimeTypes.d.ts:2 exportAsImage (Pro) writes image/png, image/jpeg or image/webp; no SVG type. Hits not read one by one. |
| Mermaid (chart-ish diagrams only) | native | Mermaid.render | dts-path (strong) | mermaid/dist/mermaid.d.ts:168 mermaid.render returns SVG string |
| AntV G2 | none | — | dts-absence (absence) | — |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
