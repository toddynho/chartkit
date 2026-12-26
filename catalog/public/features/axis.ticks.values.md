# Explicit tick values

ChartKit: **native**

Specify exact tick positions

Matrix status: `native`. Verification: `runtime-probe` (strong).

explicit list; drawn on createRenderer([line]) since PR #17 (main 116d0af)

Source: chartkit:packages/core/src/generated/schema.ts:1019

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
      "ticks": [
        20,
        50
      ]
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | partial | CoreScaleOptions.afterBuildTicks | dts-path (strong) | chart.js/dist/types/index.d.ts:1277 callback to replace ticks |
| Recharts | native | XAxis.ticks | dts-path (strong) | recharts/types/cartesian/XAxis.d.ts:114 |
| Apache ECharts | partial | xAxis.axisLabel.interval | dts-path (strong) | echarts/types/dist/shared.d.ts:2821 via interval/customValues |
| Highcharts | native | xAxis.tickPositions, xAxis.tickPositioner | dts-path (strong) | highcharts/highcharts.d.ts:108757, highcharts/highcharts.d.ts:108748 |
| Plotly.js | native | layout.xaxis.tickvals | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.tickvals |
| Nivo | native | AxisProps.tickValues | dts-path (strong) | @nivo/axes/dist/types/types.d.ts:15 |
| Victory | native | VictoryAxis.tickValues | dts-path (strong) | victory-core/dist/victory-theme/types.d.cts:54 |
| visx | native | AxisBottom.tickValues | dts-path (strong) | @visx/axis/lib/types.d.ts:114 |
| ApexCharts | partial | xaxis.tickPlacement | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5355 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | ScaleOptions.ticks | dts-path (strong) | @observablehq/plot/src/scales.d.ts:555 ticks: array |
| Vega-Lite | native | ~values | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:1972 axis.values |
| AG Charts | native | AgAxisBaseIntervalOptions.values | dts-path (strong) | ag-charts-types/dist/types/src/chart/axisOptions.d.ts:185 |
| amCharts 5 | native | Axis.createAxisRange | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/Axis.d.ts:521 axis ranges as custom ticks |
| Google Charts | native | ~ticks | dts-grep (weak) | @types/google.visualization/index.d.ts:535 hAxis.ticks |
| uPlot | native | Options.axes.splits | dts-path (strong) | uplot/dist/uPlot.d.ts:1102 |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | LineChart.xAxis, XAxis.tickInterval | dts-path (strong) | @mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianAxis.types.d.mts:25, @mui/x-charts/hooks/useTicks.d.ts:30 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/config.type.d.ts:1502 Hits are internal getTickValues() methods; no tick-values option in XYChartAxisConfig. |
| AntV G2 | native | LinearScale.tickMethod | dts-path (strong) | @antv/scale/lib/types.d.ts:102 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
