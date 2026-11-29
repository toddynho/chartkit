# SVG output

ChartKit: **native**

Renders to SVG

Matrix status: `native`. Verification: `dts-grep` (weak).

SVG string

Source: chartkit:packages/core/src/axis-extra.ts:2

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — canvas only |
| Recharts | native | ~Surface\|svg | dts-grep (weak) | recharts/types/index.d.ts:1 |
| Apache ECharts | native | ~renderer | dts-grep (weak) | echarts/types/src/util/types.d.ts:38 renderer: 'svg' \| 'canvas' |
| Highcharts | native | ~SVGRenderer | dts-grep (weak) | highcharts/highcharts.src.d.ts:115777 |
| Plotly.js | native | ~svg | dts-grep (weak) | @types/plotly.js/index.d.ts:1305 SVG for most traces |
| Nivo | native | Line | dts-path (strong) | @nivo/line/dist/types/Line.d.ts:4 SVG variants (+Canvas variants) |
| Victory | native | ~svg | dts-grep (weak) | victory-selection-container/dist/selection-helpers.d.cts |
| visx | native | ~svg | dts-grep (weak) | @visx/stats/lib/ViolinPlot.d.ts:1 |
| ApexCharts | native | ~svg | dts-grep (weak) | apexcharts/types/unit-shapes.d.ts:215 |
| Tremor (npm) | native | ~recharts | dts-grep (weak) | @tremor/react/package.json:32 Charts are drawn by Recharts (a dependency in package.json), which renders SVG. |
| Observable Plot | native | ~SVGSVGElement\|svg | dts-grep (weak) | @observablehq/plot/src/plot.d.ts |
| Vega-Lite | plugin | — | npm (weak) | — vega renderer 'svg' |
| AG Charts | none | — | probe-review (absence) | — Canvas renderer. toSVG() and __toSVG() are on internal classes in ag-charts-community, not on the AgChartInstance API in ag-charts-types. |
| amCharts 5 | none | — | probe-review (absence) | — Canvas renderer. Hits are SVG path strings used as shapes and the SVG export format. Hits not read one by one. |
| Google Charts | native | — | doc-cited (weak) | — Docs: charts are rendered using HTML5/SVG (fetched 2026-11-28). |
| uPlot | none | — | dts-absence (absence) | — canvas |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — canvas |
| MUI X Charts | native | ~ChartsSurface\|svg | dts-grep (weak) | @mui/x-charts-pro/index.d.ts:20 |
| Mermaid (chart-ish diagrams only) | native | ~svg | dts-grep (weak) | mermaid/dist/utils.d.ts |
| AntV G2 | plugin | — | npm (weak) | — G renderer plugin |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
