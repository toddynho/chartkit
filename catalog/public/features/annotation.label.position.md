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
| Apache ECharts | native | ~position | dts-grep (weak) | echarts/types/dist/shared.d.ts:63 markLine.label.position |
| Highcharts | native | ~align\|verticalAlign | dts-grep (weak) | highcharts/highcharts.src.d.ts plotLines.label.align |
| Plotly.js | native | ~xanchor\|yanchor | dts-grep (weak) | @types/plotly.js/index.d.ts |
| Nivo | native | AnnotationSpec.noteX | dts-path (strong) | @nivo/annotations/dist/types/types.d.ts:40 noteX, noteY and noteTextOffset place an annotation's note. The labelPosition hits are bar and sankey data labels. |
| Victory | manual | VictoryBarProps.dataComponent | dts-mechanism (weak) | victory-core/dist/victory-util/common-props.d.cts:9 |
| visx | native | Label | dts-path (strong) | @visx/annotation/lib/components/Label.d.ts:59 |
| ApexCharts | native | ~position\|offsetX | dts-grep (weak) | apexcharts/types/unit-shapes.d.ts:48 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | ~textAnchor\|frameAnchor | dts-grep (weak) | @observablehq/plot/src/mark.d.ts:18 |
| Vega-Lite | native | ~align\|baseline | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:112 |
| AG Charts | native | ~position | dts-grep (weak) | ag-charts-community/dist/types/src/module-support.d.ts |
| amCharts 5 | native | ~centerX\|location | dts-grep (weak) | @amcharts/amcharts5/.internal/charts/xy/series/XYSeries.d.ts:140 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | native | ~axisLabelVisible\|title | dts-grep (weak) | lightweight-charts/dist/typings.d.ts |
| MUI X Charts | native | ~labelAlign\|labelStyle | dts-grep (weak) | @mui/x-charts/internals/useDefaultTickLabelStyle.d.ts:7 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — No chart annotations. Hits are edge label helpers. |
| AntV G2 | native | ~position | dts-grep (weak) | @antv/g2/lib/index.d.ts |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
