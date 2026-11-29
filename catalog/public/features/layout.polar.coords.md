# Coordinate systems (polar, transpose, geo)

ChartKit: **partial**

Switch coordinate system of the same marks

Matrix status: `partial`. Verification: `dts-path` (strong).

layout.coordinate polar draws on radial-bar and rose. A bar repairs to radial-bar, and a pie or donut repairs to rose. Other marks stay cartesian and the coordinate is removed.

Source: chartkit:packages/core/src/charts/radial-bar.ts:1

## ChartKit spec

```json
{
  "version": "1",
  "type": "radial-bar",
  "data": [
    {
      "desk": "Music",
      "weeknight": 186,
      "saturday": 210
    },
    {
      "desk": "Talk",
      "weeknight": 74,
      "saturday": 48
    },
    {
      "desk": "News",
      "weeknight": 36,
      "saturday": 22
    },
    {
      "desk": "Sky",
      "weeknight": 18,
      "saturday": 16
    }
  ],
  "encoding": {
    "x": "desk",
    "y": [
      "weeknight",
      "saturday"
    ]
  },
  "layout": {
    "coordinate": "polar"
  },
  "a11y": {
    "alt": "Saturday music runs longer, and talk shrinks."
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
| Chart.js | native | ~RadialLinearScale | dts-grep (weak) | chart.js/dist/types/index.d.ts:3569 radial scale for radar/polarArea only |
| Recharts | native | PolarAngleAxis, PolarRadiusAxis | dts-path (strong) | recharts/types/polar/PolarAngleAxis.d.ts:186, recharts/types/polar/PolarRadiusAxis.d.ts:187 |
| Apache ECharts | native | polar, angleAxis | dts-path (strong) | echarts/types/dist/shared.d.ts:12572, echarts/types/dist/shared.d.ts:12574 |
| Highcharts | native | chart.polar | dts-path (strong) | highcharts/highcharts.d.ts:6526 |
| Plotly.js | native | layout.polar | dts-path (strong) | plot-schema.json#layout.layoutAttributes.polar |
| Nivo | none | — | probe-review (absence) | — Hits are geometry coordinates in calendar and geo types. |
| Victory | native | VictoryChart.polar | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:40 |
| visx | native | GridPolar, LineRadial | dts-path (strong) | @visx/grid/lib/grids/GridPolar.d.ts:113, @visx/shape/lib/shapes/LineRadial.d.ts:11 |
| ApexCharts | none | — | probe-review (absence) | — The one hit is a comment about annotation data coordinates. No coordinate-system option. |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | ~projection | dts-grep (weak) | @observablehq/plot/src/projection.d.ts:117 |
| Vega-Lite | native | ~projection\|theta | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:860 |
| AG Charts | native | ~angle-category\|radius-number | dts-grep (weak) | ag-charts-types/dist/types/src/chart/radiusAxisOptions.d.ts:12 polar axes |
| amCharts 5 | native | RadarChart | dts-path (strong) | @amcharts/amcharts5/.internal/charts/radar/RadarChart.d.ts:72 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | probe-review (absence) | — Hits are price and time coordinate conversion methods. |
| MUI X Charts | native | ~rotationAxis\|radiusAxis | dts-grep (weak) | @mui/x-charts/index.d.ts:34 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — Hits are Wardley-map and layout coordinates. xychart chartOrientation only swaps the axes. |
| AntV G2 | native | ~coordinate | dts-grep (weak) | @antv/g2/lib/index.d.ts:52 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
