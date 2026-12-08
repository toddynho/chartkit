# Aspect ratio sizing

ChartKit: **native**

Height derived from width by ratio

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:1105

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
    "height": 260,
    "aspectRatio": 2
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ChartOptions.aspectRatio | dts-path (strong) | chart.js/dist/types/index.d.ts:1701 |
| Recharts | native | ResponsiveContainer.aspect | dts-path (strong) | recharts/types/component/ResponsiveContainer.d.ts:11 |
| Apache ECharts | none | — | probe-review (absence) | — Hits are minAspectRatio and maxAspectRatio in media queries, which are scored as breakpoints; no aspect-ratio sizing. |
| Highcharts | partial | chart.height | dts-path (strong) | highcharts/highcharts.d.ts:6350 '56%' percentage height |
| Plotly.js | none | — | probe-review (absence) | — Both hits are the 3D scene aspectratio. No chart-level aspect-ratio sizing. |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | partial | VictoryChart.width | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:55 viewBox scales with fixed ratio |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | partial | trellis.aspectRatio | dts-path (strong) | apexcharts/types/apexcharts.d.ts:1829 Trellis panels only. A single chart has width and height, no ratio. |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | PlotOptions.aspectRatio | dts-path (strong) | @observablehq/plot/src/plot.d.ts:39 |
| Vega-Lite | none | — | dts-absence (absence) | — |
| AG Charts | none | — | probe-review (absence) | — Hits are zoom keepAspectRatio and map and label geometry internals; no chart aspect-ratio option. |
| amCharts 5 | none | — | dts-absence (absence) | — |
| Google Charts | none | — | probe-review (absence) | — The one hit is GeoChart keepAspectRatio for the map, not chart sizing. |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | probe-review (absence) | — Both hits are the SVG preserveAspectRatio attribute. |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — Hits are image aspect ratios and a layout score. |
| AntV G2 | none | — | dts-absence (absence) | — |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
