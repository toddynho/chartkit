# Stack totals

ChartKit: **native**

Label the total on stacked bars

Matrix status: `native`. Verification: `runtime-probe` (strong).

Labels the total on a stacked bar or stacked area. On a bar this also stacks the series.

Source: packages/core/src/totals.ts:6

## ChartKit spec

```json
{
  "version": "1",
  "type": "stacked-area",
  "data": [
    {
      "x": "A",
      "a": 2,
      "b": 3
    },
    {
      "x": "B",
      "a": 4,
      "b": 2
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
    "alt": "B is higher."
  },
  "size": {
    "width": 640,
    "height": 260
  },
  "mark": {
    "stackTotal": true
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — |
| Recharts | manual | Customized | dts-mechanism (weak) | recharts/types/component/Customized.d.ts:30 |
| Apache ECharts | manual | series.type=custom | dts-mechanism (weak) | echarts/types/src/chart/custom/CustomSeries.d.ts:208 |
| Highcharts | native | yAxis.stackLabels | dts-path (strong) | highcharts/highcharts.d.ts:110590 |
| Plotly.js | manual | layout.shapes | dts-mechanism (weak) | plot-schema.json#layout.layoutAttributes.shapes |
| Nivo | native | Bar.enableTotals | dts-path (strong) | @nivo/bar/dist/types/types.d.ts:176 |
| Victory | manual | VictoryBarProps.dataComponent | dts-mechanism (weak) | victory-core/dist/victory-util/common-props.d.cts:9 |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | native | plotOptions.bar.dataLabels.total | dts-path (strong) | apexcharts/types/apexcharts.d.ts:3428 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | manual | text | dts-indirect (weak) | @observablehq/plot/src/marks/text.d.ts:211 text on groupX sum. Indirect source: built from the text mark over a groupX sum, not from a custom render function; there is no dedicated mark. |
| Vega-Lite | manual | TopLevelSpec.layer | dts-mechanism (weak) | vega-lite/build/spec/layer.d.ts:27 |
| AG Charts | none | — | dts-absence (absence) | — No stack-total label option and no custom-draw hook in the types (formatters and itemStyler only), so the assessed manual has no mechanism. |
| amCharts 5 | manual | Graphics | dts-mechanism (weak) | @amcharts/amcharts5/.internal/core/render/Graphics.d.ts:162 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | manual | ChartsContainer | dts-mechanism (weak) | @mui/x-charts/ChartsContainer/ChartsContainer.d.mts:34 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | manual | ~text | dts-indirect (weak) | @antv/g2/lib/index.d.ts:69 Indirect source: a text mark over totals you aggregate; no stack-total option. |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
