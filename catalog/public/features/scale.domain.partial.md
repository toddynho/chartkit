# One-sided domain (only min or only max)

ChartKit: **native**

Fix one end and auto the other

Matrix status: `native`. Verification: `dts-path` (strong).

either end can be null

Source: chartkit:packages/core/src/generated/schema.ts:689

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
        "domain": [
          0,
          80
        ]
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
| Chart.js | native | CartesianScaleOptions.min | dts-path (strong) | chart.js/dist/types/index.d.ts:3297 |
| Recharts | native | YAxis.domain | dts-path (strong) | recharts/types/cartesian/YAxis.d.ts:59 ['auto', 100] / functions |
| Apache ECharts | native | yAxis.min | dts-path (strong) | echarts/types/dist/shared.d.ts:2630 min only |
| Highcharts | native | yAxis.softMin, yAxis.softMax | dts-path (strong) | highcharts/highcharts.d.ts:110582, highcharts/highcharts.d.ts:110572 |
| Plotly.js | native | layout.yaxis.autorangeoptions | dts-path (strong) | plot-schema.json#layout.layoutAttributes.yaxis.autorangeoptions autorangeoptions.minallowed etc. |
| Nivo | native | ScaleLinearSpec.min | dts-path (strong) | @nivo/scales/dist/types/types.d.ts:35 min:'auto' |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | native | yaxis.min | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5441 min only or function |
| Tremor (npm) | native | LineChart.minValue | dts-path (strong) | @tremor/react/dist/index.d.ts:70 |
| Observable Plot | native | ScaleOptions.domain | dts-indirect (weak) | @observablehq/plot/src/scales.d.ts:386 Indirect source: the domain option; a one-sided domain is not declared as such. |
| Vega-Lite | native | Scale.domainMax | dts-path (strong) | vega-lite/build/scale.d.ts:366 |
| AG Charts | native | AgNumberAxisOptions.min | dts-path (strong) | ag-charts-types/dist/types/src/chart/axisOptions.d.ts:125 |
| amCharts 5 | native | ValueAxis.min | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/ValueAxis.d.ts:13 min and max are separate ValueAxis settings. |
| Google Charts | native | google.visualization.ChartViewWindow.min | dts-path (strong) | @types/google.visualization/index.d.ts:558 viewWindow.min only |
| uPlot | native | uPlot.Scale.range | dts-path (strong) | uplot/dist/uPlot.d.ts:633 function returning [min, max] |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | LineChart.yAxis.min | dts-path (strong) | @mui/x-charts/models/axis.d.mts:482 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | ~domainMin | dts-grep (weak) | @antv/g2/lib/spec/scale.d.ts:13 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
