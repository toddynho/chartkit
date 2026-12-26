# Range / zoom change events

ChartKit: **native**

Callback when the visible range changes

Matrix status: `native`. Verification: `dts-grep` (weak).

CustomEvent 'rangechange' from interact

Source: chartkit:packages/core/schema/chartkit.schema.json:1900

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — onZoomComplete |
| Recharts | native | Brush.onChange | dts-path (strong) | recharts/types/cartesian/Brush.d.ts:109 |
| Apache ECharts | native | — | doc-cited (weak) | — The ECharts handbook event page lists the 'datazoom' event, triggered while zooming the data area and subscribed with chart.on; the bundled types declare no datazoom event name. |
| Highcharts | native | xAxis.events.afterSetExtremes | dts-path (strong) | highcharts/highcharts.d.ts:107826 |
| Plotly.js | native | ~plotly_relayout | dts-grep (weak) | @types/plotly.js/index.d.ts:419 |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | native | VictoryZoomContainer.onZoomDomainChange | dts-path (strong) | victory-zoom-container/dist/victory-zoom-container.d.cts:50 |
| visx | native | Brush.onChange | dts-path (strong) | @visx/brush/lib/Brush.d.ts:19 Brush onChange and onBrushEnd report the selected bounds. The assessed onTransform does not exist in 4.0.0. |
| ApexCharts | native | chart.events.zoomed | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2068 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | unknown | — | unverified (unknown) | — Not decided: no line in the 6.5.0 types and no docs page shows this (pointer review, 2026-12-03). The range-change callback is the Vega View API (addSignalListener), which is not in the vega-lite package: no match for addSignalListener in build/*.d.ts or the schema, and the Vega-Lite docs pages usage/embed.html, docs/parameter.html and ecosystem.html do not show it. |
| AG Charts | native | AgBaseChartListeners.zoom | dts-path (strong) | ag-charts-types/dist/types/src/chart/eventOptions.d.ts:320 |
| amCharts 5 | native | IScrollbarEvents.rangechanged | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Scrollbar.d.ts:104 |
| Google Charts | partial | — | doc-cited (weak) | — ChartRangeFilter fires statechange when the range changes (docs fetched 2026-11-28). The explorer pan and zoom has no range event. |
| uPlot | native | Options.hooks.setScale | dts-path (strong) | uplot/dist/uPlot.d.ts:1141 |
| TradingView Lightweight Charts | native | ITimeScaleApi.subscribeVisibleTimeRangeChange | dts-path (strong) | lightweight-charts/dist/typings.d.ts:2991 |
| MUI X Charts | native (pro) | LineChartPro.onZoomChange | dts-path (strong) | @mui/x-charts-pro/internals/plugins/useChartProZoom/useChartProZoom.types.d.ts:41 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | — | doc-cited (weak) | — sliderFilter page documents chart.on('sliderX:filter', cb) and sliderY:filter; event names are plain strings in the types (Runtime.on) |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
