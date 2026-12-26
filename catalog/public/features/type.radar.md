# Radar / spider chart

ChartKit: **native**

Multivariate values on radial axes

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:24

## ChartKit spec

```json
{
  "version": "1",
  "type": "radar",
  "data": [
    {
      "x": "S",
      "a": 4,
      "b": 2
    },
    {
      "x": "C",
      "a": 2,
      "b": 5
    },
    {
      "x": "E",
      "a": 3,
      "b": 4
    }
  ],
  "encoding": {
    "x": "x",
    "y": [
      "a",
      "b"
    ]
  },
  "a11y": {
    "alt": "B leads on C."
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
| Chart.js | native | ChartTypeRegistry.radar | dts-path (strong) | chart.js/dist/types/index.d.ts:3818 |
| Recharts | native | RadarChart, Radar | dts-path (strong) | recharts/types/chart/RadarChart.d.ts:28, recharts/types/polar/Radar.d.ts |
| Apache ECharts | native | series.type=radar | dts-path (strong) | echarts/types/src/chart/radar/RadarSeries.d.ts:19 |
| Highcharts | native | chart.polar | dts-path (strong) | highcharts/highcharts.d.ts:6526 line series, gridLineInterpolation polygon |
| Plotly.js | native | trace.type=scatterpolar | dts-path (strong) | plot-schema.json#traces.scatterpolar fill:'toself' |
| Nivo | native | Radar | dts-path (strong) | @nivo/radar/dist/types/Radar.d.ts:4 |
| Victory | native | VictoryChart.polar | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:40 |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 GridPolar + LineRadial |
| ApexCharts | native | chart.type=radar | dts-path (strong) | apexcharts/types/apexcharts.d.ts:1984 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | manual | line | dts-indirect (weak) | @observablehq/plot/src/marks/line.d.ts:113 documented radar example built from line + projection. Indirect source: built from the line and link marks on computed polar positions, not from a custom render function; there is no dedicated mark. |
| Vega-Lite | manual | TopLevelSpec.layer | dts-mechanism (weak) | vega-lite/build/spec/layer.d.ts:27 |
| AG Charts | native | series.type=radar-line | dts-path (strong) | ag-charts-types/dist/types/src/series/polar/radarLineOptions.d.ts:15 |
| amCharts 5 | native | RadarChart, RadarLineSeries | dts-path (strong) | @amcharts/amcharts5/.internal/charts/radar/RadarChart.d.ts:72, @amcharts/amcharts5/.internal/charts/radar/RadarLineSeries.d.ts:25 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | RadarChart | dts-path (strong) | @mui/x-charts/RadarChart/RadarChart.d.mts:45 |
| Mermaid (chart-ish diagrams only) | native | MermaidConfig.radar | dts-path (strong) | mermaid/dist/config.type.d.ts:374 |
| AntV G2 | native | ~polar | dts-grep (weak) | @antv/g2/lib/index.d.ts:53 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
