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
| Chart.js | native | ~TimeScale\|timeseries | dts-grep (weak) | chart.js/dist/types/index.d.ts:3435 requires date adapter |
| Recharts | native | XAxis.scale=time | dts-path (strong) | recharts/types/cartesian/XAxis.d.ts:90 |
| Apache ECharts | native | xAxis.type=time | dts-path (strong) | echarts/types/dist/shared.d.ts:2729 |
| Highcharts | native | xAxis.type=datetime | dts-path (strong) | highcharts/highcharts.d.ts:108788 |
| Plotly.js | native | layout.xaxis.type=date | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.type |
| Nivo | native | ~TimeScale | dts-grep (weak) | @nivo/static/dist/types/mappings/commons/scales.d.ts:4 |
| Victory | native | ~time | dts-grep (weak) | victory-shared-events/dist/victory-shared-events.d.cts |
| visx | native | ~scaleTime | dts-grep (weak) | @visx/scale/lib/index.d.ts:5 |
| ApexCharts | native | xaxis.type=datetime | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5282 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | ~utc | dts-grep (weak) | @observablehq/plot/src/scales.d.ts:214 |
| Vega-Lite | native | ~temporal | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:1184 |
| AG Charts | native | ~"time" | dts-grep (weak) | ag-charts-community/dist/types/src/chart/axis/timeAxis.d.ts:13 |
| amCharts 5 | native | DateAxis | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/DateAxis.d.ts:223 |
| Google Charts | native | ~datetime | dts-grep (weak) | @types/google.visualization/index.d.ts |
| uPlot | native | ~time | dts-grep (weak) | uplot/dist/uPlot.d.ts:627 |
| TradingView Lightweight Charts | native | ~Time | dts-grep (weak) | lightweight-charts/dist/typings.d.ts |
| MUI X Charts | native | LineChart.xAxis.scaleType=time | dts-path (strong) | @mui/x-charts/models/axis.d.mts:380 |
| Mermaid (chart-ish diagrams only) | native | ~dateFormat | dts-grep (weak) | mermaid/dist/diagrams/gantt/ganttDb.d.ts:9 gantt axis |
| AntV G2 | native | ~time | dts-grep (weak) | @antv/g2/lib/index.d.ts |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
