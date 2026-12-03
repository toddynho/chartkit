# CSS variables / class-based styling

ChartKit: **native**

Style through CSS custom properties or classes

Matrix status: `native`. Verification: `dts-grep` (weak).

--ck-* CSS variables

Source: chartkit:packages/core/schema/chartkit.schema.json:1775

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — canvas, no CSS styling |
| Recharts | partial | LineChart.className | dts-path (strong) | recharts/types/util/types.d.ts:1369 |
| Apache ECharts | none | — | dts-absence (absence) | — canvas by default; SVG renderer without CSS vars |
| Highcharts | native | chart.styledMode | dts-path (strong) | highcharts/highcharts.d.ts:6659 styledMode: CSS classes, --highcharts-* variables |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | partial | VictoryContainerProps.className | dts-path (strong) | victory-core/dist/victory-container/victory-container.d.cts:9 |
| visx | native | GroupProps.className | dts-path (strong) | @visx/group/lib/Group.d.ts:10 |
| ApexCharts | native | ~refreshTokens | dts-grep (weak) | apexcharts/types/apexcharts.d.ts:355 8.9.2 reads --apx-* design tokens from the CSS cascade (refreshTokens re-reads them). Upgraded from partial in the 2026-11-28 sample audit; the earlier evidence was an unrelated className option. |
| Tremor (npm) | native | ~className | dts-grep (weak) | @tremor/react/dist/index.d.ts:120 Tailwind classes |
| Observable Plot | native | PlotOptions.className | dts-path (strong) | @observablehq/plot/src/plot.d.ts:103 |
| Vega-Lite | none | — | dts-absence (absence) | — |
| AG Charts | native | — | doc-cited (weak) | — Page says CSS variables such as var(--brand-primary) can be used anywhere a colour is accepted; no --ag-* or cssVariables option exists in the public types. |
| amCharts 5 | none | — | dts-absence (absence) | — |
| Google Charts | native | ~cssClassNames | dts-grep (weak) | @types/google.visualization/index.d.ts:1178 |
| uPlot | native | uPlot.Options.class | dts-path (strong) | uplot/dist/uPlot.d.ts:349 uplot.css classes |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | ChartsAxisProps.classes | dts-path (strong) | @mui/x-charts/models/axis.d.ts:120 MUI classes + CSS vars |
| Mermaid (chart-ish diagrams only) | native | MermaidConfig.themeCSS | dts-path (strong) | mermaid/dist/config.type.d.ts:85 |
| AntV G2 | none | — | dts-absence (absence) | — |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
