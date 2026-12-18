# Step line

ChartKit: **native**

Line drawn as horizontal/vertical steps (before/after/middle)

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:803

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
  "mark": {
    "curve": "step"
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ChartConfiguration.options.elements.line.stepped | dts-path (strong) | chart.js/dist/types/index.d.ts:1999 |
| Recharts | native | Line.type=step | dts-path (strong) | recharts/types/shape/Curve.d.ts:43 |
| Apache ECharts | native | series.step | dts-path (strong) | echarts/types/dist/shared.d.ts:11103 |
| Highcharts | native | plotOptions.line.step | dts-path (strong) | highcharts/options/line.d.ts:1254 |
| Plotly.js | native | trace.line.shape=hv | dts-path (strong) | plot-schema.json#traces.{scatter,scattergl}.attributes.line.shape |
| Nivo | native | Line.curve=step | dts-path (strong) | @nivo/line/dist/types/types.d.ts:135 |
| Victory | native | VictoryLine.interpolation=step | dts-path (strong) | victory-line/dist/victory-line.d.cts:79 |
| visx | native | LinePath.curve | dts-path (strong) | @visx/shape/lib/types/D3ShapeConfig.d.ts:43 pass d3 curveStep from @visx/curve |
| ApexCharts | native | stroke.curve=stepline | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2885 |
| Tremor (npm) | native | LineChart.curveType=step | dts-path (strong) | @tremor/react/dist/index.d.ts:127 |
| Observable Plot | native | line, LineOptions.curve=step | dts-path (strong) | @observablehq/plot/src/marks/line.d.ts:113, @observablehq/plot/src/curve.d.ts:100 curve: 'step' \| 'step-before' \| 'step-after' |
| Vega-Lite | native | mark.interpolate, ~step-after | dts-path (strong) | vega-lite/build/compositemark/errorband.d.ts:51, vega-lite/build/vega-lite-schema.json:12559 |
| AG Charts | native | series.interpolation | dts-path (strong) | ag-charts-types/dist/types/src/series/cartesian/areaOptions.d.ts:34 interpolation.type 'step' |
| amCharts 5 | native | StepLineSeries | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/series/StepLineSeries.d.ts:35 |
| Google Charts | partial | SteppedAreaChartOptions.areaOpacity | dts-path (strong) | @types/google.visualization/index.d.ts:1006 SteppedAreaChart with areaOpacity: 0 draws a step line. LineChart has no step option. |
| uPlot | native | uPlot.Series.PathBuilderFactories.stepped | dts-path (strong) | uplot/dist/uPlot.d.ts:787 |
| TradingView Lightweight Charts | native | LineSeries, LineType.WithSteps | dts-path (strong) | lightweight-charts/dist/typings.d.ts:10, lightweight-charts/dist/typings.d.ts:106 lineType: LineType.WithSteps |
| MUI X Charts | native | LineChart.series.curve=step | dts-path (strong) | @mui/x-charts/models/seriesType/line.d.mts:111 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:48 xychart plots are line or bar and LinePlotData has no curve or step field. The step hits are flowchart edge curve names and flow-animation steps. |
| AntV G2 | native | — | doc-cited (weak) | — Line mark page lists the shape values vh, hv and hvh as step line shapes; shapes are not declared in the types |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
