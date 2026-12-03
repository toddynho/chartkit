# Streamgraph

ChartKit: **native**

Stacked areas around a central baseline

Matrix status: `native`. Verification: `dts-path` (strong).

Wiggle, center (silhouette), zero, and expand. Inside-out order. Not in the line bundle.

Source: chartkit:packages/core/src/charts/streamgraph.ts

No spec snippet. This row is not a single option that `validate()` can show.
## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | manual | Plugin.afterDatasetsDraw | dts-mechanism (weak) | chart.js/dist/types/index.d.ts:1086 |
| Recharts | native | AreaChart.stackOffset=silhouette | dts-path (strong) | recharts/types/util/types.d.ts:1538 |
| Apache ECharts | native | series.type=themeRiver | dts-path (strong) | echarts/types/src/chart/themeRiver/ThemeRiverSeries.d.ts:20 |
| Highcharts | native | series.type=streamgraph | dts-path (strong) | highcharts/options/streamgraph.d.ts:1583 |
| Plotly.js | manual | layout.shapes | dts-mechanism (weak) | plot-schema.json#layout.layoutAttributes.shapes |
| Nivo | native | Stream | dts-path (strong) | @nivo/stream/dist/types/Stream.d.ts:4 |
| Victory | manual | VictoryBarProps.dataComponent | dts-mechanism (weak) | victory-core/dist/victory-util/common-props.d.cts:9 |
| visx | native | AreaStack.offset | dts-path (strong) | @visx/shape/lib/types/D3ShapeConfig.d.ts:78 stackOffsetWiggle / silhouette |
| ApexCharts | native | chart.type=streamgraph | dts-path (strong) | apexcharts/types/apexcharts.d.ts:1984 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | AreaYOptions.offset=wiggle | dts-path (strong) | @observablehq/plot/src/transforms/stack.d.ts:85 stackY offset 'wiggle' |
| Vega-Lite | native | PositionFieldDef.stack=center | dts-path (strong) | vega-lite/build/channeldef.d.ts:302 stack: 'center' |
| AG Charts | none | — | dts-absence (absence) | — No stream series type and no custom-draw hook in the types (formatters and itemStyler only), so the assessed manual has no mechanism. |
| amCharts 5 | manual | Graphics | dts-mechanism (weak) | @amcharts/amcharts5/.internal/core/render/Graphics.d.ts:162 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | LineChart.series.stackOffset=silhouette | dts-path (strong) | @mui/x-charts/models/seriesType/line.d.mts:105 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | ~symmetryY | dts-grep (weak) | @antv/g2/lib/index.d.ts:34 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
