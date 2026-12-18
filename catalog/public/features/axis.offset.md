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
| Chart.js | native | CartesianScaleOptions.position | dts-path (strong) | chart.js/dist/types/index.d.ts:3276 position: {y: 0} |
| Recharts | native | YAxis.mirror, XAxis.y | dts-path (strong) | recharts/types/cartesian/YAxis.d.ts:118, @types/react/index.d.ts:3992 |
| Apache ECharts | native | xAxis.axisLine.onZero, xAxis.offset | dts-path (strong) | echarts/types/dist/shared.d.ts:2753, echarts/types/dist/shared.d.ts:2993 |
| Highcharts | native | xAxis.offset, XAxisOptions.crossing | dts-path (strong) | highcharts/highcharts.d.ts:108503, highcharts/highcharts.d.ts:108197 |
| Plotly.js | native | layout.xaxis.anchor, layout.xaxis.position | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.anchor, plot-schema.json#layout.layoutAttributes.xaxis.position |
| Nivo | unknown | — | unverified (unknown) | — Not decided: no line in the 0.99.0 types and no docs page shows this (pointer review, 2026-12-03). Searched offset\|tickPadding\|position in @nivo/axes types (AxisProps, Axis component), @nivo/line props and the nivo.rocks axes guide: only legendOffset (title offset) and tickPadding (tick label gap) exist; axis position is fixed by axisTop/Right/Bottom/Left and nothing offsets the axis or makes it cross at zero |
| Victory | native | VictoryAxis.offsetX, VictoryAxis.crossAxis | dts-path (strong) | victory-axis/dist/victory-axis.d.cts:8, victory-axis/dist/victory-axis.d.cts:5 |
| visx | native | AxisBottom.top | dts-path (strong) | @visx/axis/lib/types.d.ts:116 |
| ApexCharts | native | xaxis.offsetY | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5290 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | AxisXOptions.dy | dts-indirect (weak) | @observablehq/plot/src/mark.d.ts:324 Indirect source: dy offsets an axis from the plot; no cross-at-zero option was found. |
| Vega-Lite | native | ~offset\|translate | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:1555 |
| AG Charts | native | ~crossAt | dts-grep (weak) | ag-charts-types/dist/types/src/chart/cartesianOptions.d.ts:20 |
| amCharts 5 | unknown | — | unverified (unknown) | — Not decided: no line in the 5.24.1 types and no docs page shows this (pointer review, 2026-12-03). No axis-crossing or axis-offset option found: grepped offset, cross, zero, crossAt, axisAtZero in charts/xy/axes/*.d.ts (only tooltipIntervalOffset, syncZeros, treatZeroAs; renderers have opposite and inside) and read the docs page charts/xy-chart/axes (Axis position section covers opposite only). |
| Google Charts | native | ChartAxis.baseline | dts-path (strong) | @types/google.visualization/index.d.ts:526 The axis crossing value on a continuous axis. The one offset hit is a gantt shadow option. |
| uPlot | none | — | probe-review (absence) | — The one hit is a parameter of the ValToPos callback type. |
| TradingView Lightweight Charts | none | — | probe-review (absence) | — Both hits are the time-scale rightOffset margin. |
| MUI X Charts | native | XAxis.offset | dts-path (strong) | @mui/x-charts/models/axis.d.ts:583 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/config.type.d.ts:1502 No axis offset or crossing option. Hits are label and line offsets in other diagrams. |
| AntV G2 | unknown | — | unverified (unknown) | — Not decided: no line in the 5.4.8 types and no docs page shows this (pointer review, 2026-12-03). Searched offset, position, cross, zero in spec/component.d.ts (AxisComponent) and the docs axis page: only title/label offsets and side position, nothing for crossing at zero or offsetting the axis. |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
