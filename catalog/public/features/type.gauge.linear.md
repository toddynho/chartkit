# Linear gauge / progress bar

ChartKit: **partial**

Single value on a straight scale

Matrix status: `partial`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:24

## ChartKit spec

```json
{
  "version": "1",
  "type": "bullet",
  "data": [
    {
      "x": "R",
      "y": 275,
      "t": 250,
      "g": 300
    }
  ],
  "encoding": {
    "x": "x",
    "y": "y",
    "target": "t"
  },
  "mark": {
    "ranges": [
      "g"
    ]
  },
  "a11y": {
    "alt": "R beats target."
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
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | manual | series.type=custom | dts-mechanism (weak) | echarts/types/src/chart/custom/CustomSeries.d.ts:208 |
| Highcharts | partial | series.type=bullet | dts-path (strong) | highcharts/options/bullet.d.ts:1537 |
| Plotly.js | partial | trace.gauge.shape=bullet | dts-path (strong) | plot-schema.json#traces.{indicator}.attributes.gauge.shape |
| Nivo | partial | Bullet | dts-path (strong) | @nivo/bullet/dist/types/Bullet.d.ts:1 |
| Victory | none | — | dts-absence (absence) | — |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | manual | ApexCharts.registerPlugin | dts-mechanism (weak) | apexcharts/types/apexcharts.d.ts:501 chart.type has gauge (radial) and bar goals for bullet; no linear gauge type. Drawable through a plugin draw hook. |
| Tremor (npm) | native | ProgressBar, CategoryBar | dts-path (strong) | @tremor/react/dist/index.d.ts:680, @tremor/react/dist/index.d.ts:652 |
| Observable Plot | manual | ~render | dts-mechanism (weak) | @observablehq/plot/src/mark.d.ts:139 |
| Vega-Lite | manual | TopLevelSpec.layer | dts-mechanism (weak) | vega-lite/build/spec/layer.d.ts:27 |
| AG Charts | native (ent) | AgLinearGaugePreset.type=linear-gauge | dts-path (strong) | ag-charts-types/dist/types/src/presets/gauge/linearGaugeOptions.d.ts:110 |
| amCharts 5 | manual | Graphics | dts-mechanism (weak) | @amcharts/amcharts5/.internal/core/render/Graphics.d.ts:162 |
| Google Charts | none | — | probe-review (absence) | @types/google.visualization/index.d.ts:1751 Both hits are the radial Gauge chart. No linear gauge. |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | manual | ChartsContainer | dts-mechanism (weak) | @mui/x-charts/ChartsContainer/ChartsContainer.d.mts:34 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | manual | register | dts-mechanism (weak) | @antv/g2/lib/api/library.d.ts:4 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
