# PDF export / print

ChartKit: **none**

Print or PDF output

Matrix status: `none`. Verification: `dts-absence` (absence).

No spec snippet. ChartKit does not support this feature.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | none | — | dts-absence (absence) | — |
| Highcharts | plugin | ExportingOptions.type=application/pdf | dts-path (strong) | highcharts/highcharts.d.ts:11341 exporting module print + offline PDF |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | none | — | dts-absence (absence) | — |
| AG Charts | none | — | dts-absence (absence) | — |
| amCharts 5 | plugin | ExportingFormats=pdf | dts-path (strong) | @amcharts/amcharts5/.internal/plugins/exporting/Exporting.d.ts:18 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native (pro) | UseChartProExportPublicApi.exportAsPrint | dts-path (strong) | @mui/x-charts-pro/internals/plugins/useChartProExport/useChartProExport.types.d.ts:87 |
| Mermaid (chart-ish diagrams only) | plugin | — | npm (weak) | — The official CLI (mmdc) writes PDF as well as PNG and SVG. Scored like Highcharts, whose PDF export is also outside the core. |
| AntV G2 | none | — | dts-absence (absence) | — |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
