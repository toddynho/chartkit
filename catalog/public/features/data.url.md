# Load data from URL

ChartKit: **none**

Fetch CSV/JSON from a URL declared in the spec

Matrix status: `none`. Verification: `source-review` (strong).

probe hit reviewed: match is a script-URL helper for the Mermaid bundle, not data loading

No spec snippet. ChartKit does not support this feature.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | none | — | probe-review (absence) | — Both hits build clip-path and fill url(#id) references. |
| Apache ECharts | none | — | probe-review (absence) | — Hits are image export methods (getDataURL, getSvgDataURL) and image URL helpers; nothing loads data. |
| Highcharts | native | data.csvURL | dts-path (strong) | highcharts/highcharts.d.ts:9908 data module (csvURL, googleSpreadsheetKey, rowsURL) |
| Plotly.js | manual | layout.shapes | dts-mechanism (weak) | plot-schema.json#layout.layoutAttributes.shapes Plotly.d3 removed; fetch yourself |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | probe-review (absence) | — The one hit is a colour-string helper (colorHasUrl). |
| ApexCharts | none | — | probe-review (absence) | — Hits are ApexPerspective.fromURL/toURL (chart state in a URL) and svgUrl(); none loads data. |
| Tremor (npm) | none | — | probe-review (absence) | — Both hits are the TextInput type "url". |
| Observable Plot | none | — | probe-review (absence) | — The one hit is the image mark's URL channel. |
| Vega-Lite | native | ~UrlData | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:7991 data.url |
| AG Charts | none | — | probe-review (absence) | — Hits are image data URLs and icon URLs; nothing loads data. |
| amCharts 5 | plugin | ~JsonParser | dts-grep (weak) | @amcharts/amcharts5/.internal/plugins/json/Json.d.ts:62 plugins/json + am5.net.load |
| Google Charts | native | Query | dts-path (strong) | @types/google.visualization/index.d.ts:273 Google Visualization query to a data source URL |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | probe-review (absence) | — The one hit is the image watermark URL. |
| MUI X Charts | none | — | probe-review (absence) | — The one hit is a comment about a PNG data URL. |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/mermaidAPI.d.ts:82 No data loading; render(id, text) takes diagram text. Hits are link helpers (getUrl, ticketBaseUrl). |
| AntV G2 | native | ~fetch | dts-grep (weak) | @antv/g2/lib/index.d.ts:11 data: {type: 'fetch', value: url} |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
