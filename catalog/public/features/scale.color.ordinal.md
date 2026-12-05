# Categorical colour scale / palette

ChartKit: **native**

Map categories to a palette

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:395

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
  "theme": {
    "tokens": {
      "series": [
        "#0066cc",
        "#c45c26"
      ]
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | manual | Plugin.afterDatasetsDraw | dts-mechanism (weak) | chart.js/dist/types/index.d.ts:1086 dataset colours; Colors plugin cycles defaults |
| Recharts | partial | Cell | dts-path (strong) | recharts/types/component/Cell.d.ts:29 per-series colours manual |
| Apache ECharts | native | color | dts-path (strong) | echarts/types/dist/shared.d.ts:7594 top-level palette |
| Highcharts | native | colors | dts-path (strong) | highcharts/highcharts.d.ts:93499 |
| Plotly.js | native | layout.colorway | dts-path (strong) | plot-schema.json#layout.layoutAttributes.colorway |
| Nivo | native | Line.colors | dts-path (strong) | @nivo/line/dist/types/types.d.ts:137 scheme name or array |
| Victory | native | VictoryChart.theme | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:58 colorScale is on the same props (common-props.d.cts). |
| visx | native | createOrdinalScale | dts-path (strong) | @visx/scale/lib/scales/ordinal.d.ts:4 |
| ApexCharts | native | colors | dts-path (strong) | apexcharts/types/apexcharts.d.ts:1669 |
| Tremor (npm) | native | LineChart.colors | dts-path (strong) | @tremor/react/dist/index.d.ts:59 |
| Observable Plot | native | ScaleOptions.scheme | dts-path (strong) | @observablehq/plot/src/scales.d.ts:467 |
| Vega-Lite | native | Scale.scheme | dts-path (strong) | vega-lite/build/scale.d.ts:409 |
| AG Charts | native | AgBaseChartThemeOptions.palette | dts-path (strong) | ag-charts-types/dist/types/src/chart/themeOptions.d.ts:72 |
| amCharts 5 | native | ColorSet | dts-path (strong) | @amcharts/amcharts5/.internal/core/util/ColorSet.d.ts:83 |
| Google Charts | native | LineChartOptions.colors | dts-path (strong) | @types/google.visualization/index.d.ts:786 |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | OrdinalColorConfig.type=ordinal | dts-path (strong) | @mui/x-charts/models/colorMapping.d.ts:39 colorMap type 'ordinal' |
| Mermaid (chart-ish diagrams only) | native | ~plotColorPalette | dts-grep (weak) | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:20 |
| AntV G2 | native | ~palette\|category10 | dts-grep (weak) | @antv/g2/lib/index.d.ts:89 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
