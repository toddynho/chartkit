# Unknown-option detection

ChartKit: **native**

Warn on misspelled/unknown keys

Matrix status: `native`. Verification: `dts-grep` (weak).

Source: chartkit:packages/core/src/validate-phase4.ts:37

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | none | — | probe-review (absence) | — Hits are helpers that read SVG props from an unknown value. |
| Apache ECharts | none | — | probe-review (absence) | — Hits are TypeScript unknown types and a comment about unknown data dimensions. |
| Highcharts | none | — | probe-review (absence) | — Hits are the UnknownSeriesOptions types for custom series. |
| Plotly.js | native | ~validate | dts-grep (weak) | @types/plotly.js/index.d.ts:559 Plotly.validate reports unused attributes |
| Nivo | none | — | probe-review (absence) | — The one hit is the geo unknownColor option. |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | probe-review (absence) | — Hits are the scale unknown operator, which sets the output for undefined input. |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | probe-review (absence) | — The one hit is the scale unknown option. |
| Vega-Lite | native | ~additionalProperties | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:31691 schema has additionalProperties:false |
| AG Charts | native | AgChartValidationsOptions.consoleOn | dts-indirect (weak) | ag-charts-types/dist/types/src/chart/chartOptions.d.ts:356 Options are validated and an unknown key warns "Unknown option" with suggestions (ag-charts-core 14.3.0 bundle). Indirect source: the validations option configures where validation messages go; the unknown-option message itself is in the ag-charts-core bundle. |
| amCharts 5 | none | — | probe-review (absence) | — Hits are the flow-node unknown field. |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | probe-review (absence) | — Hits are the colour-map unknownColor option. |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — Hits are UnknownDiagramError (unknown diagram type) and a fallback icon; nothing reports unknown config keys. |
| AntV G2 | none | — | probe-review (absence) | — Hits are the unknown value option of scales and data transforms. |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
