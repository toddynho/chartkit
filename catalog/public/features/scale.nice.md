# Nice rounding

ChartKit: **native**

Round domain to nice values

Matrix status: `native`. Verification: `runtime-probe` (strong).

nice:false honoured since PR #16; drawn on createRenderer([line]) since PR #17 (main 116d0af)

Source: chartkit:packages/core/src/generated/schema.ts:697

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
        "nice": false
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
| Chart.js | native | CartesianScaleOptions.bounds | dts-path (strong) | chart.js/dist/types/index.d.ts:3271 bounds:'ticks' / grace |
| Recharts | native | YAxis.allowDecimals, YAxis.niceTicks | dts-path (strong) | recharts/types/util/types.d.ts:838, recharts/types/cartesian/YAxis.d.ts:171 |
| Apache ECharts | partial | yAxis.splitNumber | dts-path (strong) | echarts/types/dist/shared.d.ts:2683 nice by default |
| Highcharts | native | yAxis.startOnTick, yAxis.endOnTick | dts-path (strong) | highcharts/highcharts.d.ts:110609, highcharts/highcharts.d.ts:110145 |
| Plotly.js | partial | layout.yaxis.autorange | dts-path (strong) | plot-schema.json#layout.layoutAttributes.yaxis.autorange |
| Nivo | native | ScaleLinearSpec.nice | dts-path (strong) | @nivo/scales/dist/types/types.d.ts:40 |
| Victory | none | — | dts-absence (absence) | — |
| visx | native | LinearScaleConfig.nice | dts-path (strong) | @visx/scale/lib/types/BaseScaleConfig.d.ts:56 |
| ApexCharts | native | yaxis.forceNiceScale | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5434 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | ScaleOptions.nice | dts-path (strong) | @observablehq/plot/src/scales.d.ts:257 |
| Vega-Lite | native | Scale.nice | dts-path (strong) | vega-lite/build/scale.d.ts:482 |
| AG Charts | native | AgNumberAxisOptions.nice | dts-path (strong) | ag-charts-types/dist/types/src/chart/axisOptions.d.ts:138 |
| amCharts 5 | partial | IValueAxisSettings.strictMinMax | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/ValueAxis.d.ts:32 |
| Google Charts | partial | ~viewWindowMode | dts-grep (weak) | @types/google.visualization/index.d.ts:547 'pretty' |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | LineChart.yAxis.domainLimit | dts-path (strong) | @mui/x-charts/models/axis.d.mts:547 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | LinearScale.nice | dts-path (strong) | @antv/scale/lib/types.d.ts:104 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
