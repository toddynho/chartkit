# Tick label overlap avoidance

ChartKit: **native**

Auto-skip, stagger or hide overlapping labels

Matrix status: `native`. Verification: `runtime-probe` (strong).

autoSkip true drops crowded category labels instead of tilting them. false draws every label. Numeric ticks skip on collision unless it is false. Drawn on createRenderer([line]).

Source: packages/core/src/generated/schema.ts:1044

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
      "autoSkip": false
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ~autoSkip | dts-grep (weak) | chart.js/dist/types/index.d.ts:3200 |
| Recharts | native | XAxis.interval, XAxis.minTickGap | dts-path (strong) | recharts/types/cartesian/XAxis.d.ts:131, recharts/types/cartesian/XAxis.d.ts:126 |
| Apache ECharts | native | xAxis.axisLabel.hideOverlap | dts-path (strong) | echarts/types/dist/shared.d.ts:2814 |
| Highcharts | native | xAxis.labels.staggerLines, xAxis.labels.autoRotation | dts-path (strong) | highcharts/highcharts.d.ts:108041, highcharts/highcharts.d.ts:107911 |
| Plotly.js | partial | layout.xaxis.automargin | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.automargin |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | native | VictoryAxis.fixLabelOverlap | dts-path (strong) | victory-axis/dist/victory-axis.d.cts:7 |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | native | xaxis.labels.hideOverlappingLabels | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5303 |
| Tremor (npm) | native | LineChart.tickGap | dts-path (strong) | @tremor/react/dist/index.d.ts:86 tickGap, intervalType and startEndOnly thin the x-axis labels. |
| Observable Plot | native | ScaleOptions.tickSpacing | dts-path (strong) | @observablehq/plot/src/scales.d.ts:573 |
| Vega-Lite | native | ~labelOverlap | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:1493 |
| AG Charts | native | AgBaseAxisLabelOptions.avoidCollisions | dts-path (strong) | ag-charts-types/dist/types/src/chart/axisOptions.d.ts:259 |
| amCharts 5 | native | IAxisRendererSettings.autoLabels | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/AxisRenderer.d.ts:48 |
| Google Charts | native | ~showTextEvery\|slantedText | dts-grep (weak) | @types/google.visualization/index.d.ts:539 |
| uPlot | partial | Options.axes.space | dts-path (strong) | uplot/dist/uPlot.d.ts:1096 |
| TradingView Lightweight Charts | partial | ~tickMarkMaxCharacterLength | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:1464 |
| MUI X Charts | native | XAxis.tickLabelInterval | dts-path (strong) | @mui/x-charts/models/axis.d.ts:102 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | — | doc-cited (weak) | — Axis page documents labelAutoHide and labelAutoRotate for overlapping labels; not in the public types |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
