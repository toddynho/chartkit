# Runtime spec validation API

ChartKit: **native**

Validate a config and get structured errors

Matrix status: `native`. Verification: `dts-grep` (weak).

validate() returns CK codes with JSON Pointer paths

Source: chartkit:packages/core/schema/chartkit.schema.json:17

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | probe-review (absence) | — The one hit is a plugin-cache invalidate() method. |
| Recharts | none | — | probe-review (absence) | — Hits are an internal list of valid tooltip event types. |
| Apache ECharts | none | — | probe-review (absence) | — The one hit is an internal task-range check. Development builds log warnings; there is no validation API. |
| Highcharts | native | error | dts-path (strong) | highcharts/highcharts.d.ts:116962 Highcharts.error codes (#13 etc.) with URLs |
| Plotly.js | native | ~validate | dts-grep (weak) | @types/plotly.js/index.d.ts:559 Plotly.validate(data, layout) |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | plugin | — | npm (weak) | — compile() logs warnings; JSON Schema validation via ajv |
| AG Charts | native | AgBaseChartOptions.validations | dts-path (strong) | ag-charts-types/dist/types/src/chart/chartOptions.d.ts:338 options validation warnings in console |
| amCharts 5 | none | — | probe-review (absence) | — Hits are internal _invalidate methods. |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | native | Mermaid.parse | dts-path (strong) | mermaid/dist/mermaid.d.ts:167 mermaid.parse() throws on syntax errors |
| AntV G2 | none | — | dts-absence (absence) | — |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
