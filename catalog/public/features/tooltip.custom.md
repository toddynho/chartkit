# Custom HTML / component tooltip

ChartKit: **native**

Render arbitrary markup in the tooltip

Matrix status: `native`. Verification: `runtime-probe` (strong).

Adapter slot on React, Vue, Svelte, vanilla, and the element. The callback returns HTML, a node, or null. The JSON spec stays data.

Source: packages/core/src/tooltip-slot.ts:19

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ~external | dts-grep (weak) | chart.js/dist/types/index.d.ts:2810 tooltip.external callback for HTML |
| Recharts | native | Tooltip.content | dts-path (strong) | recharts/types/component/Tooltip.d.ts:74 |
| Apache ECharts | native | tooltip.formatter | dts-path (strong) | echarts/types/dist/shared.d.ts:8072 HTML string |
| Highcharts | native | tooltip.useHTML, tooltip.formatter | dts-path (strong) | highcharts/highcharts.d.ts:107585, highcharts/highcharts.d.ts:107387 |
| Plotly.js | none | — | dts-absence (absence) | — hovertemplate only |
| Nivo | native | Line.tooltip, Line.sliceTooltip | dts-path (strong) | @nivo/line/dist/types/types.d.ts:165, @nivo/line/dist/types/types.d.ts:166 |
| Victory | native | VictoryTooltip.flyoutComponent | dts-path (strong) | victory-tooltip/dist/victory-tooltip.d.cts:21 |
| visx | native | Tooltip | dts-path (strong) | @visx/tooltip/lib/tooltips/Tooltip.d.ts:32 |
| ApexCharts | native | tooltip.custom | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5237 |
| Tremor (npm) | native | LineChart.customTooltip | dts-path (strong) | @tremor/react/dist/index.d.ts:80 |
| Observable Plot | native | ~render | dts-grep (weak) | @observablehq/plot/src/mark.d.ts:139 custom render |
| Vega-Lite | plugin | — | npm (weak) | — Custom HTML through a vega-tooltip handler (formatTooltip), which vega-embed installs. The spec itself only chooses tooltip content (encoding or data). |
| AG Charts | native | AgSeriesTooltip.renderer | dts-path (strong) | ag-charts-types/dist/types/src/chart/tooltipOptions.d.ts:116 |
| amCharts 5 | native | ITooltipSettings.labelHTML | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Tooltip.d.ts:25 |
| Google Charts | native | ~isHtml | dts-grep (weak) | @types/google.visualization/index.d.ts:562 |
| uPlot | manual | Options.hooks | dts-mechanism (weak) | uplot/dist/uPlot.d.ts:394 hooks |
| TradingView Lightweight Charts | manual | IChartApi.subscribeCrosshairMove | dts-indirect (weak) | lightweight-charts/dist/typings.d.ts:1723 Indirect source: there is no built-in tooltip; you draw your own element from the crosshair move subscription. |
| MUI X Charts | native | ChartsTooltip, LineChart.slots.tooltip | dts-path (strong) | @mui/x-charts/ChartsTooltip/ChartsTooltip.d.mts:21, @mui/x-charts/ChartsTooltip/ChartTooltip.types.d.ts:10 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — No chart tooltip. Hits are text content fields. |
| AntV G2 | native | TooltipInteraction.render | dts-path (strong) | @antv/g2/lib/spec/interaction.d.ts:149 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
