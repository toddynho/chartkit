# Margins / padding

ChartKit: **native**

Space around the plot area

Matrix status: `native`. Verification: `runtime-probe` (strong).

size.padding, number or per-side object; drawn on createRenderer([line]) since PR #17 (main 116d0af)

Source: chartkit:packages/core/src/generated/schema.ts:1113

## ChartKit spec

```json
{
  "version": "1",
  "type": "line",
  "data": [
    {
      "quarter": "Q1",
      "units": 40
    },
    {
      "quarter": "Q2",
      "units": 55
    }
  ],
  "encoding": {
    "x": "quarter",
    "y": "units"
  },
  "a11y": {
    "alt": "Units rose in Q2."
  },
  "size": {
    "width": 640,
    "height": 260,
    "padding": {
      "left": 48,
      "right": 16,
      "top": 12,
      "bottom": 28
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ChartOptions.layout.padding | dts-path (strong) | chart.js/dist/types/index.d.ts:1742 options.layout.padding |
| Recharts | native | LineChart.margin | dts-path (strong) | recharts/types/util/types.d.ts:1382 |
| Apache ECharts | native | grid.left, grid.right | dts-path (strong) | echarts/types/dist/shared.d.ts:7606, echarts/types/dist/shared.d.ts:7604 |
| Highcharts | native | chart.margin, chart.spacing | dts-path (strong) | highcharts/highcharts.d.ts:6391, highcharts/highcharts.d.ts:6611 |
| Plotly.js | native | layout.margin | dts-path (strong) | plot-schema.json#layout.layoutAttributes.margin |
| Nivo | native | Line.margin | dts-path (strong) | @nivo/line/dist/types/types.d.ts:134 |
| Victory | native | VictoryChart.padding | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:39 |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 margins are yours |
| ApexCharts | native | grid.padding | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5705 |
| Tremor (npm) | none | — | probe-review (absence) | — The one hit is an internal Button prop. |
| Observable Plot | native | PlotOptions.margin | dts-path (strong) | @observablehq/plot/src/plot.d.ts:48 |
| Vega-Lite | native | TopLevelProperties.padding | dts-path (strong) | vega-lite/build/spec/toplevel.d.ts:57 |
| AG Charts | native | AgBaseThemeableChartOptions.padding | dts-path (strong) | ag-charts-types/dist/types/src/chart/chartOptions.d.ts:246 |
| amCharts 5 | native | IContainerSettings.paddingLeft | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Container.d.ts:14 |
| Google Charts | native | google.visualization.LineChartOptions.chartArea | dts-path (strong) | @types/google.visualization/index.d.ts:785 |
| uPlot | native | Options.padding | dts-path (strong) | uplot/dist/uPlot.d.ts:384 |
| TradingView Lightweight Charts | none | — | probe-review (absence) | — Hits are autoscale and price-scale margins, which pad the value range inside the pane, not the layout around it. |
| MUI X Charts | native | LineChart.margin | dts-path (strong) | @mui/x-charts/internals/plugins/corePlugins/useChartDimensions/useChartDimensions.types.d.mts:36 |
| Mermaid (chart-ish diagrams only) | native | GanttDiagramConfig.topPadding | dts-path (strong) | mermaid/dist/config.type.d.ts:916 |
| AntV G2 | native | ViewComposition.padding | dts-path (strong) | @antv/g2/lib/spec/composition.d.ts:24 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
