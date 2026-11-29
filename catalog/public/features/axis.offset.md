# Axis offset / origin crossing

ChartKit: **native**

Move axis to cross at zero or offset it from the plot

Matrix status: `native`. Verification: `render` (strong).

axes.x.crosses is the y value the x axis passes through, so 0 draws it through zero. axes.y.crosses needs a quantitative x (CK3060). axes.y.offset shifts the axis in px, from -80 to 80. position zero, and the keys zero, origin, and axisAtZero, repair to crosses (CK3068). axisOffset repairs to offset (CK3071).

Source: chartkit:packages/core/src/renderers/cartesian.ts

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
      "crosses": 0,
      "line": true
    },
    "y": {
      "offset": 12
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ~offset\|position | dts-grep (weak) | chart.js/dist/types/layout.d.ts:3 position: {y: 0} |
| Recharts | native | YAxis.mirror, XAxis.y | dts-path (strong) | recharts/types/cartesian/YAxis.d.ts:118, @types/react/index.d.ts:3992 |
| Apache ECharts | native | xAxis.axisLine.onZero, xAxis.offset | dts-path (strong) | echarts/types/dist/shared.d.ts:2753, echarts/types/dist/shared.d.ts:2993 |
| Highcharts | native | xAxis.offset, ~crossing | dts-path (strong) | highcharts/highcharts.d.ts:108503, highcharts/highcharts.src.d.ts |
| Plotly.js | native | layout.xaxis.anchor, layout.xaxis.position | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.anchor, plot-schema.json#layout.layoutAttributes.xaxis.position |
| Nivo | native | ~tickPadding\|offset | dts-grep (weak) | @nivo/tree/dist/types/types.d.ts:194 |
| Victory | native | VictoryAxis.offsetX, VictoryAxis.crossAxis | dts-path (strong) | victory-axis/dist/victory-axis.d.cts:8, victory-axis/dist/victory-axis.d.cts:5 |
| visx | native | AxisBottom.top | dts-path (strong) | @visx/axis/lib/types.d.ts:116 |
| ApexCharts | native | xaxis.offsetY | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5290 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | ~insetTop\|anchor | dts-grep (weak) | @observablehq/plot/src/scales.d.ts:314 |
| Vega-Lite | native | ~offset\|translate | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:369 |
| AG Charts | native | ~crossAt | dts-grep (weak) | ag-charts-types/dist/types/src/chart/cartesianOptions.d.ts:20 |
| amCharts 5 | partial | ~x\?:\|y\?: | dts-grep (weak) | @amcharts/amcharts5/.internal/plugins/exporting/ExportingCSS.d.ts:6 |
| Google Charts | native | ChartAxis.baseline | dts-path (strong) | @types/google.visualization/index.d.ts:526 The axis crossing value on a continuous axis. The one offset hit is a gantt shadow option. |
| uPlot | none | — | probe-review (absence) | — The one hit is a parameter of the ValToPos callback type. |
| TradingView Lightweight Charts | none | — | probe-review (absence) | — Both hits are the time-scale rightOffset margin. |
| MUI X Charts | native | ~offset\|position | dts-grep (weak) | @mui/x-charts/SparkLineChart/SparkLineChart.d.ts |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/config.type.d.ts:1502 No axis offset or crossing option. Hits are label and line offsets in other diagrams. |
| AntV G2 | native | ~position | dts-grep (weak) | @antv/g2/lib/index.d.ts |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
