# Locale-aware formatting (i18n)

ChartKit: **native**

Decimal/thousand separators, month names per locale

Matrix status: `native`. Verification: `dts-path` (strong).

BCP 47 via Intl

Source: chartkit:packages/core/src/generated/schema.ts:77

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
  "locale": "en-US"
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ~locale | dts-grep (weak) | chart.js/dist/types/index.d.ts:1707 options.locale |
| Recharts | manual | Customized | dts-mechanism (weak) | recharts/types/component/Customized.d.ts:30 |
| Apache ECharts | native | EChartsInitOpts.locale | dts-path (strong) | echarts/types/dist/echarts.d.ts:9016 init(el, theme, {locale}) + registerLocale |
| Highcharts | native | lang, LangOptions.locale | dts-path (strong) | highcharts/highcharts.d.ts:93572, highcharts/highcharts.d.ts:12853 |
| Plotly.js | native | config.locale, layout.separators | dts-path (strong) | plot-schema.json#config.locale, plot-schema.json#layout.layoutAttributes.separators |
| Nivo | manual | Line.layers | dts-mechanism (weak) | @nivo/line/dist/types/types.d.ts:171 |
| Victory | manual | VictoryBarProps.dataComponent | dts-mechanism (weak) | victory-core/dist/victory-util/common-props.d.cts:9 |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | native | chart.locales, chart.defaultLocale | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2337, apexcharts/types/apexcharts.d.ts:2338 |
| Tremor (npm) | manual | LineChart.valueFormatter | dts-mechanism (weak) | @tremor/react/dist/index.d.ts:60 valueFormatter callback (for example with Intl.NumberFormat); no locale prop. |
| Observable Plot | native | formatNumber | dts-path (strong) | @observablehq/plot/src/format.d.ts:9 numbers and dates use locale |
| Vega-Lite | plugin | — | npm (weak) | — formatLocale / timeFormatLocale |
| AG Charts | native | AgBaseThemeableChartOptions.locale | dts-indirect (weak) | ag-charts-types/dist/types/src/chart/chartOptions.d.ts:278 ag-charts-locale package. Indirect source: the locale option carries UI text; number and date formatting come from formatters. |
| amCharts 5 | native | Root.locale | dts-path (strong) | @amcharts/amcharts5/.internal/core/Root.d.ts:314 am5locales |
| Google Charts | native | ~language | dts-grep (weak) | @types/google.visualization/index.d.ts:21 google.charts.load({language}) |
| uPlot | manual | Options.hooks | dts-mechanism (weak) | uplot/dist/uPlot.d.ts:394 |
| TradingView Lightweight Charts | native | ~locale | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:3377 localization.locale |
| MUI X Charts | native | ChartsLocalizationProvider | dts-path (strong) | @mui/x-charts/ChartsLocalizationProvider/ChartsLocalizationProvider.d.mts:26 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | none | — | dts-absence (absence) | — No locale identifier in the @antv/g2 5.4.8 types; lib uses only localeCompare for sorting. The assessed native had no match. |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
