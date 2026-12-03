# Chart and plot background

ChartKit: **native**

Background colour/transparency of chart and plot area

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:348, chartkit:packages/core/src/generated/schema.ts:352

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
    "height": 260
  },
  "theme": {
    "tokens": {
      "background": "#5c6b7a"
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | manual | Plugin.afterDatasetsDraw | dts-mechanism (weak) | chart.js/dist/types/index.d.ts:1086 plugin |
| Recharts | partial | CartesianGrid.fill | dts-path (strong) | recharts/types/cartesian/CartesianGrid.d.ts:99 The plot area through CartesianGrid fill. The built-in themes do not paint a chart background. Hits not read one by one. |
| Apache ECharts | native | backgroundColor | dts-path (strong) | echarts/types/dist/shared.d.ts:7435 |
| Highcharts | native | chart.backgroundColor, chart.plotBackgroundColor | dts-path (strong) | highcharts/highcharts.d.ts:6301, highcharts/highcharts.d.ts:6489 |
| Plotly.js | native | layout.paper_bgcolor, layout.plot_bgcolor | dts-path (strong) | plot-schema.json#layout.layoutAttributes.paper_bgcolor, plot-schema.json#layout.layoutAttributes.plot_bgcolor |
| Nivo | native | PartialTheme.background | dts-path (strong) | @nivo/theming/dist/types/types.d.ts:103 |
| Victory | partial | VictoryChart.style | dts-path (strong) | victory-chart/dist/victory-chart.d.cts:22 |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | native | chart.background | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2044 |
| Tremor (npm) | none | — | probe-review (absence) | — Hits are internal colour-shade tokens; no background prop on the charts. |
| Observable Plot | native | PlotOptions.style | dts-path (strong) | @observablehq/plot/src/plot.d.ts:97 |
| Vega-Lite | native | TopLevelProperties.background | dts-path (strong) | vega-lite/build/spec/toplevel.d.ts:50 |
| AG Charts | native | AgChartOptions.background | dts-path (strong) | ag-charts-types/dist/types/src/chart/chartOptions.d.ts:250 |
| amCharts 5 | native | IContainerSettings.background | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Container.d.ts:33 |
| Google Charts | native | google.visualization.LineChartOptions.backgroundColor | dts-path (strong) | @types/google.visualization/index.d.ts:784 |
| uPlot | manual | Options.hooks | dts-mechanism (weak) | uplot/dist/uPlot.d.ts:394 |
| TradingView Lightweight Charts | native | LayoutOptions.background | dts-path (strong) | lightweight-charts/dist/typings.d.ts:3149 |
| MUI X Charts | manual | — | doc-cited (weak) | — Styling docs, "Drawing area background": add your own SVG rect before the plots, which is only possible when composing a chart with ChartsContainer (fetched 2026-12-03). Was native on a name match. |
| Mermaid (chart-ish diagrams only) | native | XYChartThemeConfig.backgroundColor | dts-path (strong) | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:8 |
| AntV G2 | native | — | doc-cited (weak) | — Theme page documents view.viewFill and view.plotFill; G2Theme is an internal type |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
