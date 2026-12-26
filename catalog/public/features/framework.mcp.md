# MCP server / agent tool

ChartKit: **native**

Official Model Context Protocol server or agent tooling

Matrix status: `native`. Verification: `source-review` (strong).

@chartkitdev/mcp (npx -y @chartkitdev/mcp). Tools: validate, repair, render (svg), render_chart (Cloud), lookup_feature, list_chart_types, get_example.

Source: packages/mcp/src/server.ts

No spec snippet. This row is not a single chart option that validate() can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | plugin | — | npm (weak) | — community MCP server |
| Highcharts | none | — | dts-absence (absence) | — |
| Plotly.js | none | — | dts-absence (absence) | — Plotly's MCP server is for Plotly Cloud and the Dash docs (plotly.com/llms.txt, fetched 2026-11-28), not for plotly.js charts. |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | plugin | — | npm (weak) | — Official MCP server (github.com/apexcharts/apexcharts-mcp), also hosted; listed in apexcharts.com/llms.txt (fetched 2026-11-28). |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | unknown | — | unverified (unknown) | — Not decided: the assessed mcp-vegalite-server is not on npm, an npm search for vega-lite mcp returned no MCP server, and three likely PyPI names returned 404 (2026-11-28). A GitHub-only community server may exist. |
| AG Charts | none | — | dts-absence (absence) | — AG Grid documents an ag-mcp server for the data grid; the AG Charts llms.txt lists no MCP server (fetched 2026-11-28). |
| amCharts 5 | plugin | — | doc-cited (weak) | — amCharts documents an official MCP server for the v5 docs and API (docs.amcharts.com/v5/ai/mcp), listed in llms.txt (fetched 2026-11-28). |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | plugin | — | npm (weak) | — Official MUI MCP server, published from the mui/mui-x repository. |
| Mermaid (chart-ish diagrams only) | plugin | — | npm (weak) | — Community package, not from the Mermaid team; @mermaid-js/mermaid-mcp-server does not exist on npm (checked 2026-11-28). |
| AntV G2 | plugin | — | npm (weak) | — AntV official MCP chart server |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
