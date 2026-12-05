# Grid line style (dash, colour, width)

ChartKit: **native**

Dash pattern, colour and width of grid lines

Matrix status: `native`. Verification: `dts-path` (strong).

solid | dashed | dotted

Source: chartkit:packages/core/src/generated/schema.ts:1023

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
  "axes": {
    "y": {
      "grid": true
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | GridLineOptions.color | dts-path (strong) | chart.js/dist/types/index.d.ts:3078 grid.color / lineWidth / tickBorderDash |
| Recharts | native | CartesianGrid.strokeDasharray | dts-path (strong) | recharts/types/cartesian/CartesianGrid.d.ts:164 |
| Apache ECharts | native | yAxis.splitLine.lineStyle | dts-path (strong) | echarts/types/dist/shared.d.ts:2834 |
| Highcharts | native | yAxis.gridLineDashStyle | dts-path (strong) | highcharts/highcharts.d.ts:110170 |
| Plotly.js | native | layout.yaxis.griddash | dts-path (strong) | plot-schema.json#layout.layoutAttributes.yaxis.griddash |
| Nivo | partial | PartialTheme.grid.line | dts-path (strong) | @nivo/theming/dist/types/types.d.ts:118 theme.grid.line |
| Victory | native | VictoryAxis.style | dts-path (strong) | victory-core/dist/victory-theme/types.d.cts:40 |
| visx | native | GridRows.strokeDasharray | dts-path (strong) | @visx/grid/lib/types.d.ts:33 |
| ApexCharts | native | grid.strokeDashArray, grid.borderColor | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5669, apexcharts/types/apexcharts.d.ts:5667 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | GridYOptions.strokeDasharray | dts-path (strong) | @observablehq/plot/src/mark.d.ts:364 |
| Vega-Lite | native | Axis.gridDash | dts-path (strong) | vega-lite/build/axis.d.ts:150 |
| AG Charts | native | AgAxisGridStyle.lineDash | dts-path (strong) | ag-charts-types/dist/types/src/chart/axisOptions.d.ts:294 |
| amCharts 5 | native | IGridSettings.strokeDasharray | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Graphics.d.ts:51 |
| Google Charts | native | google.visualization.ChartGridlines.color | dts-path (strong) | @types/google.visualization/index.d.ts:552 |
| uPlot | native | Options.axes.grid.dash | dts-path (strong) | uplot/dist/uPlot.d.ts:1037 |
| TradingView Lightweight Charts | native | GridLineOptions.style | dts-path (strong) | lightweight-charts/dist/typings.d.ts:1242 |
| MUI X Charts | native | ChartsGridClasses.line | dts-path (strong) | @mui/x-charts/ChartsGrid/chartsGridClasses.d.ts:5 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | — | doc-cited (weak) | — Axis page documents gridLineDash, gridLineWidth and gridStroke |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
