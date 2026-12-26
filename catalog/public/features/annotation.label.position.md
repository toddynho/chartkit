# Annotation label placement

ChartKit: **native**

Where an annotation's label sits

Matrix status: `native`. Verification: `dts-path` (strong).

labelPosition start|center|end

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
| Recharts | native | ReferenceLine.label | dts-path (strong) | recharts/types/cartesian/ReferenceLine.d.ts:105 |
| Apache ECharts | native | MarkLineOption.label.position | dts-path (strong) | echarts/types/dist/echarts.d.ts:7932 markLine.label.position |
| Highcharts | native | XAxisPlotLinesLabelOptions.align | dts-path (strong) | highcharts/highcharts.d.ts:109037 plotLines.label.align |
| Plotly.js | native | Annotations.xanchor | dts-path (strong) | @types/plotly.js/index.d.ts:2788 |
| Nivo | native | AnnotationSpec.noteX | dts-path (strong) | @nivo/annotations/dist/types/types.d.ts:40 noteX, noteY and noteTextOffset place an annotation's note. The labelPosition hits are bar and sankey data labels. |
| Victory | manual | VictoryBarProps.dataComponent | dts-mechanism (weak) | victory-core/dist/victory-util/common-props.d.cts:9 |
| visx | native | Label | dts-path (strong) | @visx/annotation/lib/components/Label.d.ts:59 |
| ApexCharts | native | AnnotationLabel.position | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2921 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | TextOptions.textAnchor | dts-path (strong) | @observablehq/plot/src/marks/text.d.ts:16 |
| Vega-Lite | native | MarkConfig.align | dts-path (strong) | vega-lite/build/mark.d.ts:198 |
| AG Charts | native | AgCartesianCrossLineLabelOptions.position | dts-path (strong) | ag-charts-types/dist/types/src/chart/cartesianOptions.d.ts:461 |
| amCharts 5 | native | IAxisLabelSettings.location | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/AxisLabel.d.ts:47 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | native | SeriesMarkerBase.position | dts-path (strong) | lightweight-charts/dist/typings.d.ts:3985 |
| MUI X Charts | native | ChartsReferenceLine.labelAlign | dts-path (strong) | @mui/x-charts/ChartsReferenceLine/common.d.ts:11 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — No chart annotations. Hits are edge label helpers. |
| AntV G2 | native | — | doc-cited (weak) | — lineX page example sets labels: [{text, position: 'top-left'}] on an annotation line; labels is Record<string, any>[] in the types |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
