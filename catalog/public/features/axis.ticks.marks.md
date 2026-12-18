# Tick marks size / visibility

ChartKit: **native**

Show/hide tick marks and set their length

Matrix status: `native`. Verification: `runtime-probe` (strong).

tickMarks is inside, outside, or none. tickLength sets the length. Drawn on createRenderer([line]).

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
      "tickMarks": "outside"
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ~tickLength\|drawTicks | dts-grep (weak) | chart.js/dist/types/index.d.ts:3090 |
| Recharts | native | XAxis.tickSize, XAxis.tickLine | dts-path (strong) | recharts/types/util/types.d.ts:807, recharts/types/util/types.d.ts:802 |
| Apache ECharts | native | xAxis.axisTick.show, xAxis.axisTick.length | dts-path (strong) | echarts/types/dist/shared.d.ts:2762, echarts/types/dist/shared.d.ts:2764 |
| Highcharts | native | xAxis.tickLength, xAxis.tickWidth | dts-path (strong) | highcharts/highcharts.d.ts:108716, highcharts/highcharts.d.ts:108766 |
| Plotly.js | native | layout.xaxis.ticklen, layout.xaxis.ticks | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.ticklen, plot-schema.json#layout.layoutAttributes.xaxis.ticks |
| Nivo | native | AxisProps.tickSize | dts-path (strong) | @nivo/axes/dist/types/types.d.ts:16 |
| Victory | native | VictoryAxis.style | dts-path (strong) | victory-core/dist/victory-theme/types.d.cts:40 ticks style |
| visx | native | AxisBottom.tickLength, AxisBottom.hideTicks | dts-path (strong) | @visx/axis/lib/types.d.ts:71, @visx/axis/lib/types.d.ts:32 |
| ApexCharts | native | xaxis.axisTicks.show, xaxis.axisTicks.height | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5348, apexcharts/types/apexcharts.d.ts:5351 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | ScaleOptions.tickSize | dts-path (strong) | @observablehq/plot/src/scales.d.ts:564 |
| Vega-Lite | native | Axis.tickSize | dts-path (strong) | vega-lite/build/axis.d.ts:158 |
| AG Charts | native | AgBaseAxisOptions.tick | dts-path (strong) | ag-charts-types/dist/types/src/chart/axisOptions.d.ts:119 |
| amCharts 5 | native | AxisRenderer.ticks | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/AxisRenderer.d.ts:161 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | native | Options.axes.ticks.size | dts-path (strong) | uplot/dist/uPlot.d.ts:1054 |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | XAxis.disableTicks | dts-path (strong) | @mui/x-charts/models/axis.d.ts:87 |
| Mermaid (chart-ish diagrams only) | native | ~showTick\|tickLength | dts-grep (weak) | mermaid/dist/config.type.d.ts:1530 |
| AntV G2 | native | — | doc-cited (weak) | — Axis page documents tick (show/hide) and tickLength; the typed AxisOptions.tickLength is in an internal file |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
