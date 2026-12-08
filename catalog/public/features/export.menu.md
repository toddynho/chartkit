# Built-in export menu / toolbar

ChartKit: **native**

UI button for download/print

Matrix status: `native`. Verification: `dts-path` (strong).

Keyboard menu, loaded only when interaction.export is set.

Source: chartkit:packages/core/src/generated/schema.ts:2611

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
  "interaction": {
    "export": [
      "png",
      "svg",
      "csv"
    ]
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | native | toolbox.feature.saveAsImage | dts-path (strong) | echarts/types/dist/shared.d.ts:12480 |
| Highcharts | plugin | ExportingButtonsOptions.contextButton | dts-path (strong) | highcharts/highcharts.d.ts:10810 exporting module menu |
| Plotly.js | native | config.displayModeBar | dts-path (strong) | plot-schema.json#config.displayModeBar |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | native | chart.toolbar.show, chart.toolbar.tools.download | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2402, apexcharts/types/apexcharts.d.ts:2406 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | plugin | — | npm (weak) | — actions menu |
| AG Charts | native | ~download | dts-grep (weak) | ag-charts-types/dist/types/src/chart/contextMenuOptions.d.ts:5 |
| amCharts 5 | plugin | ExportingMenu | dts-path (strong) | @amcharts/amcharts5/.internal/plugins/exporting/ExportingMenu.d.ts:126 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native (pro) | ChartsToolbarPro | dts-path (strong) | @mui/x-charts-pro/ChartsToolbarPro/ChartsToolbarPro.d.mts:56 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | none | — | dts-absence (absence) | — |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
