# Point marker shapes

ChartKit: **native**

Circle, square, triangle, custom symbols

Matrix status: `native`. Verification: `runtime-probe` (strong).

circle, square, diamond, triangle, cross, or none. A y series may set pointShape, pointSize, and pointFill. The legend swatch uses the marker. Drawn on createRenderer([line]).

Source: packages/core/src/glyphs.ts:15

## ChartKit spec

```json
{
  "version": "1",
  "type": "scatter",
  "data": [
    {
      "x": 16,
      "y": 3
    },
    {
      "x": 22,
      "y": 5
    }
  ],
  "encoding": {
    "x": "x",
    "y": "y"
  },
  "a11y": {
    "alt": "Y peaks at 22."
  },
  "size": {
    "width": 640,
    "height": 260
  },
  "mark": {
    "pointShape": "diamond"
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ChartConfiguration.data.datasets.pointStyle | dts-path (strong) | chart.js/dist/types/index.d.ts:2124 |
| Recharts | native | Line.dot, Scatter.shape | dts-path (strong) | recharts/types/cartesian/Line.d.ts:146, recharts/types/cartesian/Scatter.d.ts:207 |
| Apache ECharts | native | series.symbol | dts-path (strong) | echarts/types/dist/shared.d.ts:7754 |
| Highcharts | native | plotOptions.series.marker.symbol | dts-path (strong) | highcharts/highcharts.d.ts:97668 |
| Plotly.js | native | trace.marker.symbol | dts-path (strong) | plot-schema.json#traces.{box,scatter,scatter3d,scattercarpet,scattergeo,scattergl,…}.attributes.marker.symbol |
| Nivo | native | Line.pointSymbol | dts-path (strong) | @nivo/line/dist/types/types.d.ts:140 |
| Victory | native | VictoryScatter.symbol | dts-path (strong) | victory-scatter/dist/victory-scatter.d.cts:15 |
| visx | native | GlyphSquare, GlyphTriangle | dts-path (strong) | @visx/glyph/lib/glyphs/GlyphSquare.d.ts:17, @visx/glyph/lib/glyphs/GlyphTriangle.d.ts:17 |
| ApexCharts | native | markers.shape | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5004 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | DotOptions.symbol | dts-path (strong) | @observablehq/plot/src/marks/dot.d.ts:48 symbol channel |
| Vega-Lite | native | Encoding.shape | dts-path (strong) | vega-lite/build/encoding.d.ts:156 |
| AG Charts | native | series.marker.shape | dts-path (strong) | ag-charts-types/dist/types/src/series/markerOptions.d.ts:9 |
| amCharts 5 | native | Star | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Star.d.ts:25 bullets with any sprite |
| Google Charts | native | LineChartOptions.pointShape | dts-path (strong) | @types/google.visualization/index.d.ts:807 |
| uPlot | partial | Options.series.points | dts-path (strong) | uplot/dist/uPlot.d.ts:923 custom points path |
| TradingView Lightweight Charts | native | SeriesMarkerShape | dts-path (strong) | lightweight-charts/dist/typings.d.ts:4954 series markers circle/square/arrowUp/arrowDown |
| MUI X Charts | native | LineSeriesType.shape | dts-path (strong) | @mui/x-charts/models/seriesType/line.d.ts:77 scatter/line marker shape |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — Hits are use-case diagram symbol kinds, not chart markers. |
| AntV G2 | native | ChannelTypes=shape | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:14 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
