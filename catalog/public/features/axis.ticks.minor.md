# Minor ticks / minor grid

ChartKit: **native**

Secondary tick level

Matrix status: `native`. Verification: `render` (strong).

axes.y.minorTicks is how many minor ticks sit between major ticks, 0 to 8. minor, minorTick, and minorGrid repair to minorTicks (CK3065).

Source: chartkit:packages/core/src/renderers/cartesian.ts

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
      "minorTicks": 1
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | probe-review (absence) | — The one hit is a comment in the time scale. Tick options have major only; the assessed ticks.minor is not in 4.6.2. |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | native | xAxis.minorTick, xAxis.minorSplitLine | dts-path (strong) | echarts/types/dist/shared.d.ts:2620, echarts/types/dist/shared.d.ts:2622 |
| Highcharts | native | xAxis.minorTicks, xAxis.minorGridLineWidth | dts-path (strong) | highcharts/highcharts.d.ts:108444, highcharts/highcharts.d.ts:108402 |
| Plotly.js | native | layout.xaxis.minor | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.minor |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | none | — | probe-review (absence) | — The one hit is a box-plot whisker prop. |
| visx | none | — | probe-review (absence) | — Both hits are Graticule minor-line options for maps. |
| ApexCharts | none | — | probe-review (absence) | — The one hit is ticks.minor on the radial gauge (plotOptions), not an axis option. ApexXAxis and ApexYAxis have no minor ticks. |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | none | — | probe-review (absence) | — Hits are a compiler helper (substring) and the graticule extentMinor option. |
| AG Charts | none | — | dts-absence (absence) | — The 14.2.0 grep hit was pickOutsideVisibleMinorAxis, which is unrelated; no minor identifier is left in the 14.3.0 types. |
| amCharts 5 | native | IAxisRendererSettings.minorGridEnabled | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/AxisRenderer.d.ts:58 |
| Google Charts | native | ~minorGridlines | dts-grep (weak) | @types/google.visualization/index.d.ts:531 |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | none | — | dts-absence (absence) | — |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
