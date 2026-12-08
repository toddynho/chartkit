# Dark mode

ChartKit: **native**

Dark theme / auto light-dark

Matrix status: `native`. Verification: `dts-path` (strong).

dark preset, or auto light/dark by default; theme.mode light|dark warns CK3012 since PR #16

Source: chartkit:packages/core/src/generated/schema.ts:315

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
    "preset": "midnight"
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | manual | Plugin.afterDatasetsDraw | dts-mechanism (weak) | chart.js/dist/types/index.d.ts:1086 set colours manually |
| Recharts | native | darkTheme | dts-path (strong) | recharts/types/theme/darkTheme.d.ts:38 darkTheme through RechartsThemeProvider (3.11). |
| Apache ECharts | native | EChartsOption.darkMode | dts-path (strong) | echarts/types/dist/echarts.d.ts:7435 init(el, 'dark') |
| Highcharts | native | PaletteOptions.dark | dts-path (strong) | highcharts/highcharts.d.ts:93933 dark themes / adaptive theme module |
| Plotly.js | native | layout.template | dts-path (strong) | plot-schema.json#layout.layoutAttributes.template plotly_dark |
| Nivo | partial | Line.theme | dts-path (strong) | @nivo/line/dist/types/types.d.ts:136 |
| Victory | manual | VictoryBarProps.dataComponent | dts-mechanism (weak) | victory-core/dist/victory-util/common-props.d.cts:9 |
| visx | native | darkTheme | dts-path (strong) | @visx/xychart/lib/theme/themes/dark.d.ts:1 |
| ApexCharts | native | theme.mode=dark | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5715 |
| Tremor (npm) | partial | — | doc-cited (weak) | — Theming page: dark-mode colours are the 'dark-tremor' token group in tailwind.config, applied through Tailwind dark: classes; the old line was a palette shade number |
| Observable Plot | manual | PlotOptions.style | dts-indirect (weak) | @observablehq/plot/src/plot.d.ts:97 CSS currentColor. Indirect source: marks default to currentColor, so page CSS or the style option sets a dark look; no dark theme. |
| Vega-Lite | plugin | — | npm (weak) | — dark theme |
| AG Charts | native | ~ag-default-dark | dts-grep (weak) | ag-charts-types/dist/types/src/chart/themeOptions.d.ts:48 Built-in dark themes (ag-default-dark and the other -dark names). |
| amCharts 5 | native | MidnightTheme | dts-path (strong) | @amcharts/amcharts5/.internal/themes/MidnightTheme.d.ts:10 |
| Google Charts | none | — | probe-review (absence) | — The one hit is a gantt track colour. No dark theme option. |
| uPlot | manual | Options.hooks | dts-mechanism (weak) | uplot/dist/uPlot.d.ts:394 |
| TradingView Lightweight Charts | native | LayoutOptions.background | dts-indirect (weak) | lightweight-charts/dist/typings.d.ts:3149 Indirect source: a dark look is set by hand through layout.background and textColor; there is no dark theme option. |
| MUI X Charts | native | LineChart.theme | dts-path (strong) | @mui/x-charts/internals/plugins/corePlugins/useChartSeries/useChartSeries.types.d.ts:28 follows MUI palette mode |
| Mermaid (chart-ish diagrams only) | native | MermaidConfig.theme=dark | dts-path (strong) | mermaid/dist/config.type.d.ts:83 |
| AntV G2 | native | DarkTheme.type=dark | dts-path (strong) | @antv/g2/lib/spec/theme.d.ts:14 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
