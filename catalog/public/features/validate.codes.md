# Stable error codes

ChartKit: **native**

Documented, stable error identifiers

Matrix status: `native`. Verification: `dts-grep` (weak).

Source: chartkit:packages/core/src/walker.ts:468

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | probe-review (absence) | — Hits are a comment and a fill decoder. |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | none | — | probe-review (absence) | — Hits are encode options and HTML encoding helpers. Hits not read one by one. |
| Highcharts | native | ~error.*[0-9]+\|errors | dts-grep (weak) | highcharts/highcharts.src.d.ts:1246 numbered errors on highcharts.com/errors |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | none | — | probe-review (absence) | — Both hits are country-code sample data in @nivo/generators. |
| Victory | none | — | probe-review (absence) | — The one hit is hashCode() in the bundled Immutable.js types. |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | none | — | probe-review (absence) | — Hits are ApexPerspective encode/decode. No error-code identifiers in the types. |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | none | — | probe-review (absence) | — Hits are encode blocks in the Vega output types. Hits not read one by one. |
| AG Charts | none | — | probe-review (absence) | — Hits are keyboard key codes. Hits not read one by one. |
| amCharts 5 | none | — | probe-review (absence) | — Hits are encode and decode in the bundled xlsx types. Hits not read one by one. |
| Google Charts | none | — | probe-review (absence) | — The one hit is showColorCode. |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | probe-review (absence) | — Hits are SVG unicode attributes. |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — Hits are DiagramCode, hex-colour and SVG code helpers. Parse errors carry no documented codes. |
| AntV G2 | none | — | probe-review (absence) | — Hits are encode specs. Hits not read one by one. |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
