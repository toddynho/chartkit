# Hover highlight

ChartKit: **native**

Emphasise hovered mark/series, dim others

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:1141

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
  "interaction": {
    "hover": true
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | BarControllerDatasetOptions.hoverBackgroundColor | dts-path (strong) | chart.js/dist/types/index.d.ts:1869 |
| Recharts | native | Line.activeDot, Bar.activeBar | dts-path (strong) | recharts/types/cartesian/Line.d.ts:61, recharts/types/cartesian/Bar.d.ts:189 |
| Apache ECharts | native | series.emphasis.focus | dts-path (strong) | echarts/types/dist/shared.d.ts:8265 |
| Highcharts | native | plotOptions.series.states.hover, plotOptions.series.states.inactive | dts-path (strong) | highcharts/highcharts.d.ts:103192, highcharts/highcharts.d.ts:103196 |
| Plotly.js | partial | trace.hoverlabel | dts-path (strong) | plot-schema.json#traces.{bar,barpolar,box,candlestick,choropleth,choroplethmap,…}.attributes.hoverlabel no dimming of other traces |
| Nivo | native | Line.enableSlices, BumpCommonProps.activeLineWidth | dts-path (strong) | @nivo/line/dist/types/types.d.ts:181, @nivo/bump/dist/types/bump/types.d.ts:101 |
| Victory | native | VictoryVoronoiContainer, VictoryVoronoiContainerProps.activateData | dts-path (strong) | victory-voronoi-container/dist/victory-voronoi-container.d.cts:76, victory-voronoi-container/dist/victory-voronoi-container.d.cts:4 |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | native | states.hover.filter, states.active.filter | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2643, apexcharts/types/apexcharts.d.ts:2657 |
| Tremor (npm) | native | ~activeDot\|onValueChange | dts-grep (weak) | @tremor/react/dist/index.d.ts:74 |
| Observable Plot | native | pointer | dts-path (strong) | @observablehq/plot/src/interactions/pointer.d.ts:62 pointer transform highlights |
| Vega-Lite | native | PointSelectionConfig.on | dts-path (strong) | vega-lite/build/selection.d.ts:41 selection params + condition |
| AG Charts | native | AgBarSeriesOptions.highlight | dts-path (strong) | ag-charts-types/dist/types/src/series/cartesian/barOptions.d.ts:76 |
| amCharts 5 | native | States.create | dts-path (strong) | @amcharts/amcharts5/.internal/core/util/States.d.ts:111 |
| Google Charts | native | ~focusTarget | dts-grep (weak) | @types/google.visualization/index.d.ts:726 |
| uPlot | native | Options.focus.alpha | dts-path (strong) | uplot/dist/uPlot.d.ts:401 cursor.focus dims other series |
| TradingView Lightweight Charts | partial | LineStyleOptions.crosshairMarkerVisible | dts-path (strong) | lightweight-charts/dist/typings.d.ts:3312 hover marker only |
| MUI X Charts | native | LineChart.series.highlightScope | dts-path (strong) | @mui/x-charts/models/seriesType/common.d.mts:51 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | ~elementHighlight | dts-grep (weak) | @antv/g2/lib/index.d.ts:133 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
