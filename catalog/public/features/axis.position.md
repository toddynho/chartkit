# Axis position (top/bottom/left/right)

ChartKit: **native**

Place the axis on any side

Matrix status: `native`. Verification: `runtime-probe` (strong).

drawn on createRenderer([line]) since PR #17 (main 116d0af)

Source: chartkit:packages/core/src/generated/schema.ts:979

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
      "position": "top"
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ~position | dts-grep (weak) | chart.js/dist/types/layout.d.ts:3 scales.x.position |
| Recharts | native | XAxis.orientation | dts-path (strong) | @types/react/index.d.ts:3877 |
| Apache ECharts | native | xAxis.position | dts-path (strong) | echarts/types/dist/shared.d.ts:2992 |
| Highcharts | native | xAxis.opposite | dts-path (strong) | highcharts/highcharts.d.ts:108511 |
| Plotly.js | native | layout.xaxis.side | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.side |
| Nivo | native | Line.axisTop, Line.axisRight | dts-path (strong) | @nivo/line/dist/types/types.d.ts:176, @nivo/line/dist/types/types.d.ts:177 |
| Victory | native | VictoryAxis.orientation | dts-path (strong) | victory-axis/dist/victory-axis.d.cts:10 |
| visx | native | AxisTop, AxisRight | dts-path (strong) | @visx/axis/lib/axis/AxisTop.d.ts:10, @visx/axis/lib/axis/AxisRight.d.ts:11 |
| ApexCharts | native | yaxis.opposite | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5428 x axis top: xaxis.position |
| Tremor (npm) | none | — | probe-review (absence) | — All 9 hits are icon positions on Button and inputs. |
| Observable Plot | native | ~axis | dts-grep (weak) | @observablehq/plot/src/scales.d.ts:4 'top' \| 'bottom' \| 'both' |
| Vega-Lite | native | ~orient | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:609 |
| AG Charts | native | ~position | dts-grep (weak) | ag-charts-community/dist/types/src/module-support.d.ts |
| amCharts 5 | native | ~opposite | dts-grep (weak) | @amcharts/amcharts5/.internal/charts/xy/axes/AxisRendererY.d.ts:18 |
| Google Charts | none | — | probe-review (absence) | — Hits are legend, title and text positions. ChartAxis has no side option; a series can only move to a second axis (targetAxisIndex). |
| uPlot | native | Options.axes.side | dts-path (strong) | uplot/dist/uPlot.d.ts:1066 |
| TradingView Lightweight Charts | native | ~leftPriceScale\|rightPriceScale | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:956 |
| MUI X Charts | native | LineChart.xAxis, ~position | dts-path (strong) | @mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianAxis.types.d.mts:25, @mui/x-charts/hooks/useTicks.d.ts |
| Mermaid (chart-ish diagrams only) | partial | MermaidConfig.quadrantChart.xAxisPosition | dts-path (strong) | mermaid/dist/config.type.d.ts:1424 Quadrant chart only (xAxisPosition, yAxisPosition); gantt has topAxis. No position option on xychart axes. |
| AntV G2 | native | ~position | dts-grep (weak) | @antv/g2/lib/index.d.ts |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
