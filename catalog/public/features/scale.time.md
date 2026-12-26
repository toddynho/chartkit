# Time scale

ChartKit: **native**

Continuous time axis with calendar-aware ticks

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:683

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
    "x": {
      "field": "quarter",
      "scale": {
        "type": "time"
      }
    },
    "y": "units"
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
| Chart.js | native | CartesianScaleTypeRegistry.time | dts-path (strong) | chart.js/dist/types/index.d.ts:3710 requires date adapter |
| Recharts | native | XAxis.scale=time | dts-path (strong) | recharts/types/cartesian/XAxis.d.ts:90 |
| Apache ECharts | native | xAxis.type=time | dts-path (strong) | echarts/types/dist/shared.d.ts:2729 |
| Highcharts | native | xAxis.type=datetime | dts-path (strong) | highcharts/highcharts.d.ts:108788 |
| Plotly.js | native | layout.xaxis.type=date | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.type |
| Nivo | native | ScaleTimeSpec.type=time | dts-path (strong) | @nivo/scales/dist/types/types.d.ts:85 |
| Victory | native | ScaleName=time | dts-path (strong) | victory-core/dist/types/prop-types.d.cts:95 |
| visx | native | createTimeScale | dts-path (strong) | @visx/scale/lib/scales/time.d.ts:4 |
| ApexCharts | native | xaxis.type=datetime | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5282 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | ScaleOptions.type=utc | dts-path (strong) | @observablehq/plot/src/scales.d.ts:370 |
| Vega-Lite | native | Scale.type=time | dts-path (strong) | vega-lite/build/scale.d.ts:334 |
| AG Charts | native | AgTimeAxisOptions.type=time | dts-path (strong) | ag-charts-types/dist/types/src/chart/cartesianOptions.d.ts:291 |
| amCharts 5 | native | DateAxis | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/DateAxis.d.ts:223 |
| Google Charts | native | — | doc-cited (weak) | — page shows date, datetime and timeofday columns on axes with date formats and per-unit gridline formats; type names are strings and not in the types |
| uPlot | native | ~time | dts-grep (weak) | uplot/dist/uPlot.d.ts:627 |
| TradingView Lightweight Charts | native | TimeChartOptions.timeScale | dts-path (strong) | lightweight-charts/dist/typings.d.ts:4449 |
| MUI X Charts | native | LineChart.xAxis.scaleType=time | dts-path (strong) | @mui/x-charts/models/axis.d.mts:380 |
| Mermaid (chart-ish diagrams only) | native | GanttDiagramConfig.tickInterval | dts-path (strong) | mermaid/dist/config.type.d.ts:960 gantt axis |
| AntV G2 | native | ~time | dts-grep (weak) | @antv/g2/lib/index.d.ts:96 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
