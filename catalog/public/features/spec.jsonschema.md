# Published JSON Schema

ChartKit: **native**

Machine-readable schema for the config

Matrix status: `native`. Verification: `dts-grep` (weak).

schema.json export + https://chartkit.dev/schema/v1.json

Source: chartkit:packages/core/src/generated/schema.ts:3

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | none | — | probe-review (absence) | — Hits are the internal SeriesDataSchema classes. No JSON Schema for the option object ships in the package. |
| Highcharts | none | — | dts-absence (absence) | — TS d.ts + API docs (tree JSON on api.highcharts.com) |
| Plotly.js | native | config | dts-path (strong) | plot-schema.json#config. plot-schema.json via Plotly.PlotSchema.get() |
| Nivo | none | — | probe-review (absence) | — Hits are Joi validation schemas inside @nivo/static, the server rendering API; no JSON Schema is published. Hits not read one by one. |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | native | — | doc-cited (weak) | — vega-lite-schema.json ships in the package |
| AG Charts | none | — | dts-absence (absence) | — |
| amCharts 5 | none | — | dts-absence (absence) | — |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | native | — | doc-cited (weak) | — The Mermaid Config Schema page documents the published JSON Schema at https://mermaid.js.org/schemas/config.schema.json; no .d.ts line declares it. |
| AntV G2 | none | — | dts-absence (absence) | — |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
