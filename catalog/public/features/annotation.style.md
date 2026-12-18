# Annotation styling (dash, colour, opacity)

ChartKit: **native**

Line dash, colour and opacity of annotations

Matrix status: `native`. Verification: `dts-path` (strong).

dash, color, opacity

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
| Recharts | native | ReferenceLine.strokeDasharray | dts-path (strong) | @types/react/index.d.ts:3931 |
| Apache ECharts | native | MarkLineOption.lineStyle | dts-path (strong) | echarts/types/dist/echarts.d.ts:10999 |
| Highcharts | native | XAxisPlotLinesOptions.dashStyle | dts-path (strong) | highcharts/highcharts.d.ts:109139 |
| Plotly.js | native | ShapeLine.dash | dts-path (strong) | @types/plotly.js/index.d.ts:1158 |
| Nivo | native | CartesianMarkerProps.lineStyle | dts-path (strong) | @nivo/core/index.d.ts:333 |
| Victory | manual | VictoryBarProps.dataComponent | dts-mechanism (weak) | victory-core/dist/victory-util/common-props.d.cts:9 |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | native | XAxisAnnotations.strokeDashArray | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2959 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | RuleYOptions.strokeDasharray | dts-path (strong) | @observablehq/plot/src/mark.d.ts:364 |
| Vega-Lite | native | ~strokeDash | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:17492 |
| AG Charts | native | AgCommonCrossLineOptions.lineDash | dts-path (strong) | ag-charts-types/dist/types/src/chart/crossLineOptions.d.ts:25 |
| amCharts 5 | native | IGridSettings.strokeDasharray | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Graphics.d.ts:51 |
| Google Charts | partial | ChartAnnotations.stem | dts-path (strong) | @types/google.visualization/index.d.ts:408 Stem colour and length, text style and box style. No dash option for annotations; lineDashStyle is a series option. |
| uPlot | none | — | probe-review (absence) | — No annotations. Hits are series and legend dash options. |
| TradingView Lightweight Charts | native | PriceLineOptions.lineStyle | dts-path (strong) | lightweight-charts/dist/typings.d.ts:3668 |
| MUI X Charts | native | ChartsReferenceLine.lineStyle | dts-path (strong) | @mui/x-charts/ChartsReferenceLine/common.d.ts:37 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — No chart annotations. Hits are a use-case token and Wardley-map links. |
| AntV G2 | native | — | doc-cited (weak) | — lineX page documents style stroke, strokeOpacity, lineWidth and lineDash for annotation lines |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
