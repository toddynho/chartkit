# Automatic light/dark from page

ChartKit: **native**

Follows prefers-color-scheme without re-render

Matrix status: `native`. Verification: `dts-path` (strong).

Soft default follows prefers-color-scheme via light-dark()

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
    "preset": "auto"
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | native | autoTheme | dts-path (strong) | recharts/types/theme/autoTheme.d.ts:48 autoTheme uses CSS light-dark() values and follows color-scheme with no re-render (3.11). |
| Apache ECharts | none | — | dts-absence (absence) | — |
| Highcharts | native | PaletteOptions.colorScheme | dts-path (strong) | highcharts/highcharts.d.ts:93929 adaptive theme module |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | partial | — | doc-cited (weak) | — Theming page: by default the prefers-color-scheme media feature toggles dark mode; darkMode 'class' switches to manual control |
| Observable Plot | native | PlotOptions.style | dts-indirect (weak) | @observablehq/plot/src/plot.d.ts:97 inherits CSS colour. Indirect source: the style option and CSS; no theme object. |
| Vega-Lite | none | — | dts-absence (absence) | — |
| AG Charts | none | — | dts-absence (absence) | — |
| amCharts 5 | none | — | dts-absence (absence) | — |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | unknown | ~colorSchemes\|CssVarsProvider | unverified (unknown) | — Not decided: default styles read (theme.vars \|\| theme) (RadarGrid.types.d.ts), which suggests MUI CSS theme variables work, but following prefers-color-scheme without a re-render was not verified in docs or by rendering. |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | none | — | dts-absence (absence) | — |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
