# Scale padding / clamp / grace

ChartKit: **native**

Extra space beyond data extent or clamp out-of-range

Matrix status: `native`. Verification: `dts-path` (strong).

scale.padding is a fraction of the span (a number, or {min, max}). scale.clamp draws a value outside an explicit domain at the domain edge. A set domain end is not padded.

Source: chartkit:packages/core/src/generated/schema.ts:977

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
        "padding": 0.08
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
| Chart.js | native | ~grace | dts-grep (weak) | chart.js/dist/types/index.d.ts:3380 |
| Recharts | native | YAxis.padding | dts-path (strong) | recharts/types/cartesian/YAxis.d.ts:129 |
| Apache ECharts | native | yAxis.boundaryGap | dts-path (strong) | echarts/types/dist/shared.d.ts:2679 |
| Highcharts | native | yAxis.maxPadding, yAxis.minPadding | dts-path (strong) | highcharts/highcharts.d.ts:110291, highcharts/highcharts.d.ts:110415 |
| Plotly.js | partial | layout.yaxis.autorangeoptions.clipmax | dts-path (strong) | plot-schema.json#layout.layoutAttributes.yaxis.autorangeoptions.clipmax autorangeoptions clipmin, clipmax and include clamp or extend the automatic range. No padding fraction. The padding hits are text and slider padding. Hits not read one by one. |
| Nivo | native | ScaleLinearSpec.clamp | dts-path (strong) | @nivo/scales/dist/types/types.d.ts:39 |
| Victory | native | VictoryChart.domainPadding | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:24 |
| visx | native | ~clamp | dts-grep (weak) | @visx/scale/lib/types/BaseScaleConfig.d.ts:30 |
| ApexCharts | none | — | probe-review (absence) | — All 13 hits are label, legend, grid and title padding. No scale padding, clamp or grace option on ApexYAxis. |
| Tremor (npm) | native | LineChart.padding | dts-path (strong) | @tremor/react/dist/index.d.ts:76 BaseChartProps.padding (left, right) pads the x scale. |
| Observable Plot | native | ScaleOptions.clamp | dts-path (strong) | @observablehq/plot/src/scales.d.ts:246 |
| Vega-Lite | native | Scale.padding | dts-path (strong) | vega-lite/build/scale.d.ts:443 |
| AG Charts | native | AgCategoryAxisOptions.paddingOuter | dts-path (strong) | ag-charts-types/dist/types/src/chart/cartesianOptions.d.ts:251 |
| amCharts 5 | native | IValueAxisSettings.extraMax | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/ValueAxis.d.ts:75 |
| Google Charts | native | ChartAxis.viewWindowMode | dts-path (strong) | @types/google.visualization/index.d.ts:547 viewWindowMode pretty, maximized or explicit controls the space beyond the data extent. The padding hits themselves are Sankey options. |
| uPlot | native | Scale.Range.Limit.pad | dts-path (strong) | uplot/dist/uPlot.d.ts:248 Range limit config has pad, soft and mode for space beyond the data extent. The padding hits themselves are plot padding. |
| TradingView Lightweight Charts | native | PriceScaleOptions.scaleMargins | dts-path (strong) | lightweight-charts/dist/typings.d.ts:3777 |
| MUI X Charts | none | — | probe-review (absence) | — Hits are Sankey node padding, legend and label padding. Axis config has domainLimit (nice or strict), which is scored under nice scales, and no padding or clamp option. Hits not read one by one. |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/config.type.d.ts:1502 XYChartAxisConfig has label and title padding only, which is layout spacing, not scale padding. Hits not read one by one. |
| AntV G2 | native | LinearScale.clamp | dts-path (strong) | @antv/scale/lib/types.d.ts:106 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
