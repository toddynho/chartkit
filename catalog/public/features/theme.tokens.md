# Design tokens (colours, font, grid, axis)

ChartKit: **native**

Override base theme tokens

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:344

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
      "axis": "#5c6b7a"
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ~defaults | dts-grep (weak) | chart.js/dist/types/index.d.ts:596 Chart.defaults.font / color |
| Recharts | partial | RechartsTheme | dts-path (strong) | recharts/types/theme/RechartsTheme.d.ts:129 |
| Apache ECharts | native | textStyle, backgroundColor | dts-path (strong) | echarts/types/dist/shared.d.ts:7437, echarts/types/dist/shared.d.ts:7435 |
| Highcharts | native | chart.style, setOptions | dts-path (strong) | highcharts/highcharts.d.ts:6649, highcharts/highcharts.d.ts:117342 |
| Plotly.js | native | layout.font, layout.paper_bgcolor | dts-path (strong) | plot-schema.json#layout.layoutAttributes.font, plot-schema.json#layout.layoutAttributes.paper_bgcolor |
| Nivo | native | Line.theme | dts-path (strong) | @nivo/line/dist/types/types.d.ts:136 theme object (text, axis, grid, tooltip...) |
| Victory | native | VictoryChart.theme | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:58 |
| visx | native | buildChartTheme | dts-path (strong) | @visx/xychart/lib/theme/buildChartTheme.d.ts:19 |
| ApexCharts | native | chart.fontFamily, chart.foreColor | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2043, apexcharts/types/apexcharts.d.ts:2042 |
| Tremor (npm) | partial | — | doc-cited (weak) | — Theming page: tokens (tremor / dark-tremor colours, boxShadow, borderRadius, fontSize) are set under theme.extend in tailwind.config.js; tremorTwMerge is a class-merge helper, not tokens |
| Observable Plot | native | PlotOptions.style | dts-indirect (weak) | @observablehq/plot/src/plot.d.ts:97 Indirect source: the style option and CSS; no theme object. |
| Vega-Lite | native | TopLevel.config | dts-path (strong) | vega-lite/build/spec/toplevel.d.ts:29 |
| AG Charts | native | AgBaseChartThemeOptions.params | dts-path (strong) | ag-charts-types/dist/types/src/chart/themeOptions.d.ts:78 theme.params / overrides |
| amCharts 5 | native | Theme.rule | dts-path (strong) | @amcharts/amcharts5/.internal/core/Theme.d.ts:65 theme rules |
| Google Charts | native | google.visualization.LineChartOptions.fontName | dts-path (strong) | @types/google.visualization/index.d.ts:794 |
| uPlot | manual | Options.hooks | dts-mechanism (weak) | uplot/dist/uPlot.d.ts:394 per-option |
| TradingView Lightweight Charts | native | ChartOptionsBase.layout | dts-path (strong) | lightweight-charts/dist/typings.d.ts:952 |
| MUI X Charts | native | ChartsComponents.MuiChartsAxis | dts-path (strong) | @mui/x-charts/themeAugmentation/components.d.ts:3 |
| Mermaid (chart-ish diagrams only) | native | MermaidConfig.themeVariables | dts-path (strong) | mermaid/dist/config.type.d.ts:84 |
| AntV G2 | native | BaseMark.theme | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:63 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
