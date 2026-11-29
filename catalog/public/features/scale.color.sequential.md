# Sequential / diverging colour scale

ChartKit: **native**

Continuous colour mapping for heatmaps etc

Matrix status: `native`. Verification: `dts-path` (strong).

sequential, diverging, quantize, and threshold. A threshold legend labels the cuts, not the data ends. scheme blue, teal, orange, or violet.

Source: chartkit:packages/core/src/generated/schema.ts:779

## ChartKit spec

```json
{
  "version": "1",
  "type": "heatmap",
  "data": [
    {
      "x": "A",
      "y": "L",
      "v": 1
    },
    {
      "x": "B",
      "y": "L",
      "v": 4
    }
  ],
  "encoding": {
    "x": "x",
    "y": "y",
    "color": {
      "field": "v",
      "scale": {
        "type": "sequential"
      }
    }
  },
  "a11y": {
    "alt": "B is darker."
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
| Chart.js | none | — | probe-review (absence) | — Hits are point and line interpolation helpers. |
| Recharts | none | — | probe-review (absence) | — Hits are animation interpolators. The sequential entry in RechartsScaleType is an axis scale; there is no colour scale. Hits not read one by one. |
| Apache ECharts | native | visualMap.inRange | dts-path (strong) | echarts/types/dist/shared.d.ts:5807 continuous visualMap |
| Highcharts | native | colorAxis.stops | dts-path (strong) | highcharts/highcharts.d.ts:8692 |
| Plotly.js | native | trace.colorscale | dts-path (strong) | plot-schema.json#traces.{choropleth,choroplethmap,cone,contour,contourcarpet,densitymap,…}.attributes.colorscale |
| Nivo | native | ~colors\|scheme | dts-grep (weak) | @nivo/tree/package.json:33 |
| Victory | none | — | probe-review (absence) | — Hits are the line interpolation prop. |
| visx | native | ~scaleLinear | dts-grep (weak) | @visx/scale/lib/index.d.ts:3 with colour range |
| ApexCharts | native | plotOptions.heatmap.colorScale | dts-path (strong) | apexcharts/types/apexcharts.d.ts:3721 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | ~scheme\|interpolate | dts-grep (weak) | @observablehq/plot/src/scales.d.ts |
| Vega-Lite | native | ~scheme | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:4954 |
| AG Charts | native (ent) | AgHeatmapSeriesOptions.colorKey, ~gradientLegend | dts-path (strong) | ag-charts-types/dist/types/src/series/cartesian/heatmapOptions.d.ts:66, ag-charts-types/dist/types/src/main.d.ts:26 heatmap colorScale + gradient legend |
| amCharts 5 | native | ~heatRules | dts-grep (weak) | @amcharts/amcharts5/examples/xy-bubble/config.json:551 |
| Google Charts | native | ~colorAxis | dts-grep (weak) | @types/google.visualization/index.d.ts:373 |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | ~continuous | dts-grep (weak) | @mui/x-charts-pro/Heatmap/Heatmap.d.ts colorMap type 'continuous' |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — Hits are flowchart edge interpolate options. |
| AntV G2 | native | ~palette\|interpolate | dts-grep (weak) | @antv/g2/lib/index.d.ts:89 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
