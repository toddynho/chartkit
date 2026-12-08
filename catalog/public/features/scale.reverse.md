# Reversed scale

ChartKit: **native**

Flip axis direction

Matrix status: `native`. Verification: `runtime-probe` (strong).

drawn on createRenderer([line]) since PR #17 (main 116d0af)

Source: chartkit:packages/core/src/generated/schema.ts:701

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
    "y": {
      "field": "units",
      "scale": {
        "reverse": true
      }
    }
  },
  "a11y": {
    "alt": "Units rose in Q2."
  },
  "size": {
    "width": 640,
    "height": 260
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | CoreScaleOptions.reverse | dts-path (strong) | chart.js/dist/types/index.d.ts:1223 |
| Recharts | native | YAxis.reversed | dts-path (strong) | recharts/types/util/types.d.ts:874 |
| Apache ECharts | native | yAxis.inverse | dts-path (strong) | echarts/types/dist/shared.d.ts:2574 |
| Highcharts | native | yAxis.reversed | dts-path (strong) | highcharts/highcharts.d.ts:110532 |
| Plotly.js | native | layout.yaxis.autorange=reversed | dts-path (strong) | plot-schema.json#layout.layoutAttributes.yaxis.autorange |
| Nivo | native | ScaleLinearSpec.reverse | dts-path (strong) | @nivo/scales/dist/types/types.d.ts:38 |
| Victory | partial | VictoryChart.scale | dts-indirect (weak) | victory-core/dist/victory-util/common-props.d.cts:42 via domain ordering. Indirect source: the scale prop; a reversed axis comes from a reversed domain, and no member names it. |
| visx | native | ScaleConfig.reverse | dts-path (strong) | @visx/scale/lib/types/BaseScaleConfig.d.ts:87 reverse on the scale config (applyReverse operator). |
| ApexCharts | native | yaxis.reversed | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5429 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | ScaleOptions.reverse | dts-path (strong) | @observablehq/plot/src/scales.d.ts:420 |
| Vega-Lite | native | Scale.reverse | dts-path (strong) | vega-lite/build/scale.d.ts:375 |
| AG Charts | native | AgBaseAxisOptions.reverse | dts-path (strong) | ag-charts-types/dist/types/src/chart/axisOptions.d.ts:111 |
| amCharts 5 | native | IAxisRendererSettings.inversed | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/AxisRenderer.d.ts:74 |
| Google Charts | native | ~direction | dts-grep (weak) | @types/google.visualization/index.d.ts:528 vAxis.direction: -1 |
| uPlot | native | uPlot.Scale.dir | dts-path (strong) | uplot/dist/uPlot.d.ts:662 scales.y.dir: -1 |
| TradingView Lightweight Charts | native | ~invertScale | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:3756 |
| MUI X Charts | native | LineChart.yAxis.reverse | dts-path (strong) | @mui/x-charts/models/axis.d.mts:540 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:61 No reverse option on xychart axes. Hits are gitGraph commit types. |
| AntV G2 | native | LinearScale.range | dts-indirect (weak) | @antv/scale/lib/types.d.ts:96 Indirect source: there is no reverse flag; the docs say to swap the scale range. |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
