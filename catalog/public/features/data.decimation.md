# Downsampling / decimation

ChartKit: **native**

Reduce large series before drawing (LTTB, min-max)

Matrix status: `native`. Verification: `dts-path` (strong).

auto | minmax | lttb | none. Columnar data.sampling overrides mark.sampling.

Source: chartkit:packages/core/src/generated/schema.ts:1149, chartkit:packages/core/src/generated/schema.ts:177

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
  "mark": {
    "sampling": "lttb"
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ChartConfiguration.options.plugins.decimation | dts-path (strong) | chart.js/dist/types/index.d.ts:3037 lttb, min-max |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | native | series.sampling | dts-path (strong) | echarts/types/dist/shared.d.ts:8421 lttb, average, max, min, sum, minmax |
| Highcharts | native | DataGroupingOptionsObject.approximation | dts-path (strong) | highcharts/highcharts.d.ts:9341 Stock dataGrouping; boost module for raw speed |
| Plotly.js | none | — | dts-absence (absence) | — scattergl for speed; no decimation option |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | partial | VictoryZoomContainer.downsample | dts-path (strong) | victory-zoom-container/dist/victory-zoom-container.d.cts:13 Only inside VictoryZoomContainer (downsample caps the points drawn while zoomed). |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | none | — | dts-absence (absence) | — |
| AG Charts | none | — | dts-absence (absence) | — |
| amCharts 5 | native | IDateAxisSettings.groupData | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/DateAxis.d.ts:41 DateAxis groupData |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — draws every point; relies on fast canvas paths |
| TradingView Lightweight Charts | native | HorzScaleOptions.enableConflation | dts-path (strong) | lightweight-charts/dist/typings.d.ts:1506 data conflation |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | none | — | dts-absence (absence) | — |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
