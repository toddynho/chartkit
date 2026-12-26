# Paginated / scrolling legend

ChartKit: **native**

Handle many legend items

Matrix status: `native`. Verification: `dts-path` (strong).

Rows past maxRows page.

Source: chartkit:packages/core/src/generated/schema.ts:203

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
  "legend": {
    "maxRows": 1
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | native | legend.type | dts-path (strong) | echarts/types/dist/shared.d.ts:8225 'scroll' |
| Highcharts | native | legend.navigation, legend.maxHeight | dts-path (strong) | highcharts/highcharts.d.ts:13563, highcharts/highcharts.d.ts:13550 |
| Plotly.js | partial | layout.legend.maxheight | dts-path (strong) | plot-schema.json#layout.layoutAttributes.legend.maxheight |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | native | VictoryLegend.itemsPerRow | dts-path (strong) | victory-legend/dist/victory-legend.d.cts:17 |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | native | LineChart.enableLegendSlider | dts-path (strong) | @tremor/react/dist/index.d.ts:75 |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | native | ~columns\|symbolLimit | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:13567 |
| AG Charts | native | AgChartLegendOptions.pagination | dts-path (strong) | ag-charts-types/dist/types/src/chart/legendOptions.d.ts:237 |
| amCharts 5 | native | ILegendSettings.verticalScrollbar | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Container.d.ts:73 |
| Google Charts | native | ~maxLines\|scrollArrows | dts-grep (weak) | @types/google.visualization/index.d.ts:512 legend.pageIndex / scrollArrows |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | — | doc-cited (weak) | — Legend page, "Scrollable legend": set overflowY / overflowX through slotProps.legend.sx on a fixed-size legend; no pagination option |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | — | doc-cited (weak) | — Legend page documents pagination: maxRows, maxCols and the nav* options (navEffect, navDuration) |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
