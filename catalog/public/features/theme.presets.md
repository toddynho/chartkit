# Built-in themes

ChartKit: **native**

Named theme presets

Matrix status: `native`. Verification: `dts-path` (strong).

20+ presets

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
| Chart.js | none | — | dts-absence (absence) | — defaults only; Colors plugin |
| Recharts | native | lightTheme | dts-path (strong) | recharts/types/theme/lightTheme.d.ts:40 lightTheme, darkTheme, autoTheme and emptyTheme through RechartsThemeProvider (3.11). |
| Apache ECharts | native | registerTheme | dts-path (strong) | echarts/types/dist/echarts.d.ts:9274 echarts.init(el, 'dark'), registerTheme |
| Highcharts | native | — | doc-cited (weak) | — The Themes docs page describes the bundled theme files (loaded as themes/<name>.js, e.g. sand-signika) and applying them with Highcharts.setOptions; theme files are not in the option types. |
| Plotly.js | native | layout.template | dts-path (strong) | plot-schema.json#layout.layoutAttributes.template plotly, plotly_dark, ggplot2, seaborn... |
| Nivo | native | Line.theme | dts-path (strong) | @nivo/line/dist/types/types.d.ts:136 |
| Victory | native | VictoryChart.theme | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:58 grayscale, material, clean |
| visx | native | lightTheme | dts-path (strong) | @visx/xychart/lib/theme/themes/light.d.ts:1 |
| ApexCharts | native | theme.palette, theme.mode | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5722, apexcharts/types/apexcharts.d.ts:5715 |
| Tremor (npm) | none | — | probe-review (absence) | — The one hit is an internal colour range. Styling is through Tailwind classes. |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | unknown | — | unverified (unknown) | — Not decided: no line in the 6.5.0 types and no docs page shows this (pointer review, 2026-12-03). Named themes come from the separate vega-themes package, not Vega-Lite. The word theme does not occur in build/*.d.ts, build/spec/*.d.ts or the schema; docs/config.html and ecosystem.html do not mention vega-themes. |
| AG Charts | native | ~AgChartThemeName | dts-grep (weak) | ag-charts-types/dist/types/src/chart/themeOptions.d.ts:48 ag-default, ag-sheets, ag-polychroma, ag-vivid, ag-material + dark |
| amCharts 5 | native | KellyDarkTheme | dts-path (strong) | @amcharts/amcharts5/.internal/themes/KellyDarkTheme.d.ts:10 themes package (Animated, Dark, Dataviz...) |
| Google Charts | native | ~theme | dts-grep (weak) | @types/google.visualization/index.d.ts:696 theme: 'material' only |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | unknown | — | unverified (unknown) | — Not decided: no line in the 5.3.0 types and no docs page shows this (pointer review, 2026-12-03). No named theme presets exist: a case-insensitive search of typings.d.ts for theme, preset and dark has no hits, and the docs landing page mentions none; only layout.background / textColor colours can be set by hand. |
| MUI X Charts | unknown | ~ThemeProvider | unverified (unknown) | — Not decided: charts follow the MUI theme and ship named colour palettes, but no chart-specific named theme preset was found in the @mui/x-charts 9.18.1 types. Whether the MUI theme counts is a scoring call. |
| Mermaid (chart-ish diagrams only) | native | MermaidConfig.theme | dts-path (strong) | mermaid/dist/config.type.d.ts:83 default, neutral, dark, forest, base |
| AntV G2 | native | ThemeTypes=classic | dts-path (strong) | @antv/g2/lib/spec/theme.d.ts:3 light, dark, classic, academy |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
