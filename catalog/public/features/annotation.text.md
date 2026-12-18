# Text annotation at a data point

ChartKit: **native**

Label pinned to data coordinates

Matrix status: `native`. Verification: `dts-path` (strong).

{type:'text', x, y, label}

Source: chartkit:packages/core/src/generated/schema.ts:69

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
      "type": "rule",
      "axis": "y",
      "value": 50,
      "label": "Mark"
    }
  ]
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — |
| Recharts | native | ReferenceDot, Label | dts-path (strong) | recharts/types/cartesian/ReferenceDot.d.ts:148, recharts/types/component/Label.d.ts:192 |
| Apache ECharts | native | series.markPoint | dts-path (strong) | echarts/types/dist/shared.d.ts:12500 |
| Highcharts | native | AnnotationsOptions.labels | dts-path (strong) | highcharts/highcharts.d.ts:2368 annotations module labels |
| Plotly.js | native | layout.annotations | dts-path (strong) | plot-schema.json#layout.layoutAttributes.annotations |
| Nivo | native | Line.markers, CartesianMarkerProps.legend | dts-path (strong) | @nivo/line/dist/types/types.d.ts:186, @nivo/core/index.d.ts:330 |
| Victory | native | VictoryLabel | dts-path (strong) | victory-core/dist/victory-label/victory-label.d.cts:55 |
| visx | native | Annotation, Label | dts-path (strong) | @visx/annotation/lib/components/Annotation.d.ts:7, @visx/annotation/lib/components/Label.d.ts:59 |
| ApexCharts | native | annotations.points | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2907 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | text | dts-path (strong) | @observablehq/plot/src/marks/text.d.ts:211 |
| Vega-Lite | native | mark=text | dts-path (strong) | vega-lite/build/spec/unit.d.ts:19 |
| AG Charts | native | AgTextAnnotation.type=text | dts-path (strong) | ag-charts-types/dist/types/src/chart/annotationsOptions.d.ts:214 enterprise annotations / crossLines label |
| amCharts 5 | native | IAxisDataItem.label | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/Axis.d.ts:195 |
| Google Charts | native | google.visualization.LineChartOptions.annotations | dts-path (strong) | @types/google.visualization/index.d.ts:782 annotation role column |
| uPlot | manual | Options.hooks | dts-mechanism (weak) | uplot/dist/uPlot.d.ts:394 |
| TradingView Lightweight Charts | native | SeriesMarkerBase.text | dts-path (strong) | lightweight-charts/dist/typings.d.ts:4001 |
| MUI X Charts | manual | ChartsContainer | dts-mechanism (weak) | @mui/x-charts/ChartsContainer/ChartsContainer.d.mts:34 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:98 XYChartData has axes, title and plots only. Hits are class-diagram and Wardley-map annotations. |
| AntV G2 | native | MarkTypes=text | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:13 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
