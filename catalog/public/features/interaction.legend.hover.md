# Legend hover highlights series

ChartKit: **native**

Hovering a legend item emphasises its series

Matrix status: `native`. Verification: `runtime-probe` (strong).

Hovering a legend item dims the other series with --ck-dim. It is on whenever a legend is drawn.

Source: packages/core/src/interact.ts

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ChartOptions.plugins.legend.onHover | dts-path (strong) | chart.js/dist/types/index.d.ts:2468 plugins.legend.onHover |
| Recharts | native | Legend.onMouseEnter | dts-path (strong) | recharts/types/component/DefaultLegendContent.d.ts:134 |
| Apache ECharts | native | ~legendHoverLink | dts-grep (weak) | echarts/types/dist/shared.d.ts:8343 |
| Highcharts | native | SeriesStatesOptionsObject.inactive | dts-path (strong) | highcharts/highcharts.d.ts:103196 series inactive state on legend hover |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | native | ~onMouseEnter | dts-grep (weak) | @nivo/legends/dist/types/types.d.ts:28 |
| Victory | manual | VictoryBarProps.dataComponent | dts-mechanism (weak) | victory-core/dist/victory-util/common-props.d.cts:9 |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | native | legend.onItemHover.highlightDataSeries | dts-path (strong) | apexcharts/types/apexcharts.d.ts:4974 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | native | LegendStreamBinding.legend | dts-path (strong) | vega-lite/build/selection.d.ts:15 |
| AG Charts | native | AgBaseSeriesThemeableOptions.highlight | dts-path (strong) | ag-charts-types/dist/types/src/series/seriesOptions.d.ts:36 |
| amCharts 5 | native | ISpriteEvents.pointerover | dts-indirect (weak) | @amcharts/amcharts5/.internal/core/render/Sprite.d.ts:826 Indirect source: a generic pointerover event; legend hover highlighting is built in and has no dedicated option in the types. |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | unknown | — | unverified (unknown) | — Not decided: no line in the 9.18.1 types and no docs page shows this (pointer review, 2026-12-03). Searched highlight\|hover\|onMouseEnter in @mui/x-charts/ChartsLegend/*.d.ts and the legend and highlighting docs pages: the legend declares onItemClick and toggleVisibilityOnClick only; nothing links legend hover to series highlight |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | ~legendHighlight | dts-grep (weak) | @antv/g2/lib/index.d.ts:144 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
