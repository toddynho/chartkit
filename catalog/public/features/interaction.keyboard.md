# Keyboard navigation

ChartKit: **native**

Move focus between data points with the keyboard

Matrix status: `native`. Verification: `dts-path` (strong).

ArrowLeft/ArrowRight with aria-live announcements; must be set true

Source: chartkit:packages/core/src/generated/schema.ts:1181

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
    "alt": "Units rose in Q2.",
    "keyboard": true
  },
  "size": {
    "width": 640,
    "height": 260
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | native | LineChart.accessibilityLayer | dts-path (strong) | recharts/types/util/types.d.ts:1375 RechartsChart accessibilityLayer |
| Apache ECharts | native | aria.enabled | dts-path (strong) | echarts/types/dist/shared.d.ts:8470 aria describes chart; no keyboard point navigation |
| Highcharts | native | accessibility.keyboardNavigation.enabled | dts-path (strong) | highcharts/highcharts.d.ts:11867 |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | native | Line.isFocusable, LineSvgProps.isFocusable | dts-path (strong) | @nivo/line/dist/types/types.d.ts:193, @nivo/line/dist/types/types.d.ts:193 isFocusable / role props on some charts |
| Victory | native | VictoryCommonPrimitiveProps.tabIndex | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:77 |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | native | chart.accessibility.keyboard | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2624 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | none | — | dts-absence (absence) | — |
| AG Charts | native | ~keyboard | dts-grep (weak) | ag-charts-types/dist/types/src/chart/chartOptions.d.ts:282 keyboard navigation (accessibility) |
| amCharts 5 | native | ISpriteSettings.focusable | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Sprite.d.ts:484 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | ChartsContainer.disableKeyboardNavigation | dts-path (strong) | @mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/useChartKeyboardNavigation.types.d.ts:99 Keyboard navigation is on unless disableKeyboardNavigation is set. |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | none | — | dts-absence (absence) | — |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
