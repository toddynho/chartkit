# Point marker / callout

ChartKit: **native**

Marker or arrow highlighting a point

Matrix status: `native`. Verification: `dts-path` (strong).

Point, leader, and a text box kept inside the plot. Later callouts move clear of earlier ones.

Source: chartkit:packages/core/src/annotations.ts:19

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
  "annotations": [
    {
      "type": "marker",
      "x": "Q2",
      "label": "Peak"
    }
  ]
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — |
| Recharts | native | ReferenceDot | dts-path (strong) | recharts/types/cartesian/ReferenceDot.d.ts:148 |
| Apache ECharts | native | series.markPoint | dts-path (strong) | echarts/types/dist/shared.d.ts:12500 |
| Highcharts | native | AnnotationsOptions.shapes | dts-path (strong) | highcharts/highcharts.d.ts:2380 shapes + labels |
| Plotly.js | native | layout.annotations | dts-path (strong) | plot-schema.json#layout.layoutAttributes.annotations showarrow |
| Nivo | native | ScatterPlotCommonProps.annotations | dts-path (strong) | @nivo/scatterplot/dist/types/types.d.ts:110 @nivo/annotations |
| Victory | manual | VictoryBarProps.dataComponent | dts-mechanism (weak) | victory-core/dist/victory-util/common-props.d.cts:9 |
| visx | native | Annotation, Connector | dts-path (strong) | @visx/annotation/lib/components/Annotation.d.ts:7, @visx/annotation/lib/components/Connector.d.ts:13 |
| ApexCharts | native | annotations.points | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2907 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | arrow, dot | dts-path (strong) | @observablehq/plot/src/marks/arrow.d.ts:111, @observablehq/plot/src/marks/dot.d.ts:112 |
| Vega-Lite | manual | TopLevelSpec.layer | dts-mechanism (weak) | vega-lite/build/spec/layer.d.ts:27 |
| AG Charts | native | AgCalloutAnnotation.type=callout | dts-path (strong) | ag-charts-types/dist/types/src/chart/annotationsOptions.d.ts:192 |
| amCharts 5 | native | IAxisDataItem.bullet | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/Axis.d.ts:211 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | manual | Options.hooks | dts-mechanism (weak) | uplot/dist/uPlot.d.ts:394 |
| TradingView Lightweight Charts | native | ~SeriesMarker | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:4936 series markers (arrows/circles) at times |
| MUI X Charts | manual | ChartsContainer | dts-mechanism (weak) | @mui/x-charts/ChartsContainer/ChartsContainer.d.mts:34 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | — | doc-cited (weak) | — Text mark page documents the badge shape (text with a marker) and the connector / startMarker styles used for callouts; annotations in G2 are ordinary marks |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
