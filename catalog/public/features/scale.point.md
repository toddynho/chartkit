# Point / ordinal scale

ChartKit: **native**

Discrete positions without bands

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
        "type": "point"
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
| Chart.js | partial | CartesianScaleOptions.offset | dts-path (strong) | chart.js/dist/types/index.d.ts:3308 offset:false |
| Recharts | native | XAxis.scale=point | dts-path (strong) | recharts/types/cartesian/XAxis.d.ts:90 |
| Apache ECharts | native | xAxis.boundaryGap | dts-path (strong) | echarts/types/dist/shared.d.ts:2679 category with boundaryGap false |
| Highcharts | partial | xAxis.categories | dts-path (strong) | highcharts/highcharts.d.ts:108166 |
| Plotly.js | partial | layout.xaxis.type=category | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.type |
| Nivo | native | ScalePointSpec.type=point | dts-path (strong) | @nivo/scales/dist/types/types.d.ts:72 |
| Victory | none | — | probe-review (absence) | — Hits are brush, voronoi and point primitives; the scale prop takes linear, time, log or sqrt. Hits not read one by one. |
| visx | native | createPointScale | dts-path (strong) | @visx/scale/lib/scales/point.d.ts:4 |
| ApexCharts | partial | xaxis.tickPlacement | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5355 Category axis with tickPlacement: on puts points on ticks; no separate point scale. Hits not read one by one. |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | ScaleOptions.type=point | dts-path (strong) | @observablehq/plot/src/scales.d.ts:370 |
| Vega-Lite | native | Scale.type=point | dts-path (strong) | vega-lite/build/scale.d.ts:334 |
| AG Charts | partial | AgCategoryAxisOptions.type=category | dts-path (strong) | ag-charts-types/dist/types/src/chart/cartesianOptions.d.ts:245 |
| amCharts 5 | partial | CategoryAxis | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/CategoryAxis.d.ts:108 |
| Google Charts | none | — | probe-review (absence) | — Hits are pointSize, pointShape and annotation style. A discrete axis comes from the column type; there is no scale option. |
| uPlot | none | — | probe-review (absence) | — Hits are point marker and cursor point options. |
| TradingView Lightweight Charts | none | — | probe-review (absence) | — Hits are point marker options and Point types. The horizontal scale is time or a custom behaviour; no point scale. Hits not read one by one. |
| MUI X Charts | native | LineChart.xAxis.scaleType=point | dts-path (strong) | @mui/x-charts/models/axis.d.mts:380 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:61 xychart axes are linear or band; no point scale. Hits are quadrant point styling and geometry points. Hits not read one by one. |
| AntV G2 | native | ~point | dts-grep (weak) | @antv/g2/lib/index.d.ts:95 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
