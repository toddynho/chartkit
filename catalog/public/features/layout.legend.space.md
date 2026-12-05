# Auto layout around legend/labels

ChartKit: **unknown**

Plot area shrinks to fit axes labels and legend

Matrix status: `unknown`. Verification: `unverified` (unknown).

No spec snippet. This ChartKit cell is unknown.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | LayoutItem | dts-indirect (weak) | chart.js/dist/types/layout.d.ts:5 automatic layout of boxes. Indirect source: LayoutItem is the box-layout interface legends and scales implement; there is no option to cite. |
| Recharts | partial | YAxis.width | dts-path (strong) | @types/react/index.d.ts:3718 fixed by default; 'auto' in v3 |
| Apache ECharts | native | grid.containLabel | dts-path (strong) | echarts/types/dist/shared.d.ts:2945 |
| Highcharts | native | chart.margin | dts-path (strong) | highcharts/highcharts.d.ts:6391 auto margins when unset |
| Plotly.js | native | layout.xaxis.automargin | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.automargin |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | PlotOptions.marginLeft | dts-indirect (weak) | @observablehq/plot/src/plot.d.ts:76 auto margins from tick labels. Indirect source: margins are options; automatic fitting is behaviour the types do not declare. |
| Vega-Lite | native | TopLevelProperties.autosize | dts-path (strong) | vega-lite/build/spec/toplevel.d.ts:64 |
| AG Charts | native | — | doc-cited (weak) | — Page describes the layout engine reserving space for padding, title, legend, navigator and axes first, with the series area taking what remains and shrinking or growing with the container. |
| amCharts 5 | native | IContainerSettings.layout | dts-indirect (weak) | @amcharts/amcharts5/.internal/core/render/Container.d.ts:41 Indirect source: the container layout setting; automatic fitting is behaviour the types do not declare. |
| Google Charts | native | — | doc-cited (weak) | — page documents chartArea.left, top, width and height with default 'auto' (plot area placed and sized automatically, excluding axes and legend); it does not spell out the fitting rule |
| uPlot | partial | Options.axes.size | dts-path (strong) | uplot/dist/uPlot.d.ts:1069 |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | XAxis.height | dts-path (strong) | @mui/x-charts/models/axis.d.ts:172 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | Padding=auto | dts-path (strong) | @antv/g2/lib/spec/utils.d.ts:12 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
