# Tick label rotation

ChartKit: **native**

Rotate tick labels by an angle

Matrix status: `native`. Verification: `runtime-probe` (strong).

degrees; auto -40 when crowded labels fit; drawn on createRenderer([line]) since PR #17 (main 116d0af)

Source: chartkit:packages/core/src/generated/schema.ts:983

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
    "x": {
      "rotate": -40
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ~maxRotation | dts-grep (weak) | chart.js/dist/types/index.d.ts:3235 ticks.minRotation / maxRotation |
| Recharts | native | XAxis.angle | dts-path (strong) | recharts/types/util/types.d.ts:756 |
| Apache ECharts | native | xAxis.axisLabel.rotate | dts-path (strong) | echarts/types/dist/shared.d.ts:2803 |
| Highcharts | native | xAxis.labels.rotation | dts-path (strong) | highcharts/highcharts.d.ts:108025 |
| Plotly.js | native | layout.xaxis.tickangle | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.tickangle |
| Nivo | native | AxisProps.tickRotation | dts-path (strong) | @nivo/axes/dist/types/types.d.ts:18 |
| Victory | native | VictoryAxis.tickLabelComponent | dts-path (strong) | victory-core/dist/victory-theme/types.d.cts:50 VictoryLabel angle |
| visx | native | AxisBottom.tickLabelProps | dts-path (strong) | @visx/axis/lib/types.d.ts:69 angle via props |
| ApexCharts | native | xaxis.labels.rotate | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5294 |
| Tremor (npm) | native | LineChart.rotateLabelX | dts-path (strong) | @tremor/react/dist/index.d.ts:81 |
| Observable Plot | native | ScaleOptions.tickRotate | dts-path (strong) | @observablehq/plot/src/scales.d.ts:597 |
| Vega-Lite | native | ~labelAngle | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:1302 |
| AG Charts | native | AgBaseAxisLabelOptions.rotation | dts-path (strong) | ag-charts-types/dist/types/src/chart/axisOptions.d.ts:235 |
| amCharts 5 | native | IAxisLabelSettings.rotation | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Sprite.d.ts:119 |
| Google Charts | native | ~slantedTextAngle | dts-grep (weak) | @types/google.visualization/index.d.ts:540 |
| uPlot | native | Options.axes.rotate | dts-path (strong) | uplot/dist/uPlot.d.ts:1111 |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | LineChart.xAxis, XAxis.tickLabelStyle | dts-path (strong) | @mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianAxis.types.d.mts:25, @mui/x-charts/models/axis.d.ts:91 angle in tickLabelStyle |
| Mermaid (chart-ish diagrams only) | native | MermaidConfig.xyChart.xAxis.labelRotation | dts-path (strong) | mermaid/dist/config.type.d.ts:1550 Label rotation in degrees on xychart axes. |
| AntV G2 | native | — | doc-cited (weak) | — Axis page documents labelTransform ('rotate(90)' style local transform) and labelAutoRotate; not in the public types |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
