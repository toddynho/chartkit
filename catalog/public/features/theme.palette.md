# Custom colour palette

ChartKit: **native**

Replace the series colour cycle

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
| Chart.js | manual | PluginOptionsByType.colors | dts-indirect (weak) | chart.js/dist/types/index.d.ts:3036 per dataset or Colors plugin. Indirect source: Chart.js 4 ships a Colors plugin with a default palette, so this may be more than manual (question recorded in resolutions.md). |
| Recharts | manual | lightPalette | dts-indirect (weak) | recharts/types/theme/lightTheme.d.ts:31 Indirect source: 3.11 exports lightPalette, darkPalette and autoPalette with its themes, so this may be more than manual (question recorded in resolutions.md). |
| Apache ECharts | native | color | dts-path (strong) | echarts/types/dist/shared.d.ts:7594 |
| Highcharts | native | colors | dts-path (strong) | highcharts/highcharts.d.ts:93499 |
| Plotly.js | native | layout.colorway | dts-path (strong) | plot-schema.json#layout.layoutAttributes.colorway |
| Nivo | native | Line.colors | dts-path (strong) | @nivo/line/dist/types/types.d.ts:137 |
| Victory | native | VictoryChart.colorScale | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:21 |
| visx | native | ThemeConfig.colors | dts-path (strong) | @visx/xychart/lib/theme/buildChartTheme.d.ts:5 |
| ApexCharts | native | colors | dts-path (strong) | apexcharts/types/apexcharts.d.ts:1669 |
| Tremor (npm) | native | LineChart.colors | dts-path (strong) | @tremor/react/dist/index.d.ts:59 |
| Observable Plot | native | ScaleOptions.range | dts-path (strong) | @observablehq/plot/src/scales.d.ts:402 |
| Vega-Lite | native | Config.range | dts-path (strong) | vega-lite/build/config.d.ts:184 |
| AG Charts | native | AgBaseChartThemeOptions.palette | dts-path (strong) | ag-charts-types/dist/types/src/chart/themeOptions.d.ts:72 |
| amCharts 5 | native | ColorSet | dts-path (strong) | @amcharts/amcharts5/.internal/core/util/ColorSet.d.ts:83 |
| Google Charts | native | LineChartOptions.colors | dts-path (strong) | @types/google.visualization/index.d.ts:786 |
| uPlot | manual | uPlot.Series.stroke | dts-indirect (weak) | uplot/dist/uPlot.d.ts:932 Indirect source: no palette; each series sets its own stroke. |
| TradingView Lightweight Charts | manual | LineStyleOptions.color | dts-indirect (weak) | lightweight-charts/dist/typings.d.ts:3270 Indirect source: no palette option; each series takes its own colour. |
| MUI X Charts | native | LineChart.colors | dts-path (strong) | @mui/x-charts/internals/plugins/corePlugins/useChartSeries/useChartSeries.types.d.ts:23 palettes exported |
| Mermaid (chart-ish diagrams only) | native | XYChartThemeConfig.plotColorPalette | dts-path (strong) | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:20 |
| AntV G2 | native | BaseScale.palette | dts-path (strong) | @antv/g2/lib/spec/scale.d.ts:9 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
