# Include zero

ChartKit: **native**

Force or allow the scale to include zero

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:693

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
        "zero": true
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
| Chart.js | native | ~beginAtZero | dts-grep (weak) | chart.js/dist/types/index.d.ts:3368 |
| Recharts | partial | YAxis.domain | dts-path (strong) | recharts/types/cartesian/YAxis.d.ts:59 [0, 'auto'] |
| Apache ECharts | native | yAxis.scale | dts-path (strong) | echarts/types/dist/shared.d.ts:2736 scale:true means do not force zero |
| Highcharts | partial | yAxis.min | dts-path (strong) | highcharts/highcharts.d.ts:110317 |
| Plotly.js | native | layout.yaxis.rangemode=tozero | dts-path (strong) | plot-schema.json#layout.layoutAttributes.yaxis.rangemode |
| Nivo | partial | ~min | dts-grep (weak) | @nivo/tree/package.json:36 |
| Victory | partial | VictoryChart.minDomain | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:33 By setting minDomain (or domain) to 0, as the other libraries' min-only cells are scored. The zero hits are internal helpers. |
| visx | native | ~zero | dts-grep (weak) | @visx/scale/lib/types/BaseScaleConfig.d.ts:107 |
| ApexCharts | native | yaxis.forceNiceScale | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5434 |
| Tremor (npm) | partial | LineChart.autoMinValue | dts-path (strong) | @tremor/react/dist/index.d.ts:69 |
| Observable Plot | native | ~zero | dts-grep (weak) | @observablehq/plot/src/scales.d.ts:266 |
| Vega-Lite | native | ~zero | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:543 |
| AG Charts | partial | ~min\?: | dts-grep (weak) | ag-charts-types/dist/types/src/presets/sparkline/sparklineOptions.d.ts:49 |
| amCharts 5 | partial | ValueAxis.min | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/ValueAxis.d.ts:13 By setting min to 0; no include-zero option. |
| Google Charts | partial | ~viewWindow | dts-grep (weak) | @types/google.visualization/index.d.ts:547 |
| uPlot | partial | ~range | dts-grep (weak) | uplot/dist/uPlot.d.ts |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | partial | LineChart.yAxis.min | dts-path (strong) | @mui/x-charts/models/axis.d.mts:482 |
| Mermaid (chart-ish diagrams only) | partial | ~setYAxisRangeData | dts-grep (weak) | mermaid/dist/diagrams/xychart/xychartDb.d.ts:13 Only by writing an explicit y-axis range (y-axis "title" 0 --> max), as the other libraries' min-only cells are scored. |
| AntV G2 | native | ~zero | dts-grep (weak) | @antv/g2/lib/api/utils.d.ts |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
