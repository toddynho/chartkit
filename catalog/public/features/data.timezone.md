# Time zone handling

ChartKit: **native**

UTC vs local display and explicit time zones

Matrix status: `native`. Verification: `dts-path` (strong).

IANA timezone for temporal axes, ticks, and tooltips. Omitted means UTC so server and client labels match.

Source: chartkit:packages/core/src/timezone.ts:1

## ChartKit spec

```json
{
  "version": "1",
  "type": "line",
  "data": [
    {
      "t": "2026-03-08T05:00:00Z",
      "load": 40
    },
    {
      "t": "2026-03-08T06:00:00Z",
      "load": 42
    },
    {
      "t": "2026-03-08T07:00:00Z",
      "load": 48
    },
    {
      "t": "2026-03-08T08:00:00Z",
      "load": 45
    }
  ],
  "encoding": {
    "x": {
      "field": "t",
      "type": "temporal"
    },
    "y": "load"
  },
  "a11y": {
    "alt": "Load stepped across the New York spring-forward."
  },
  "size": {
    "width": 640,
    "height": 260
  },
  "timezone": "America/New_York"
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — zone via adapter options |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | native | ~useUTC | dts-grep (weak) | echarts/types/src/model/globalDefault.d.ts:66 |
| Highcharts | native | time.timezone, time.useUTC | dts-path (strong) | highcharts/highcharts.d.ts:106988, highcharts/highcharts.d.ts:107015 |
| Plotly.js | none | — | dts-absence (absence) | — dates are treated as naive (no tz conversion) |
| Nivo | partial | ~useUTC | dts-grep (weak) | @nivo/scales/dist/types/types.d.ts:90 xScale.useUTC |
| Victory | none | — | dts-absence (absence) | — |
| visx | native | ~scaleUtc | dts-grep (weak) | @visx/scale/lib/index.d.ts:6 |
| ApexCharts | native | xaxis.labels.datetimeUTC | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5319 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | ~utc | dts-grep (weak) | @observablehq/plot/src/scales.d.ts:214 utc vs time scales |
| Vega-Lite | native | ~utc | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:1664 timeUnit utc*, scale type utc |
| AG Charts | native | ~timezone\|utc | dts-grep (weak) | ag-charts-types/dist/types/src/chart/axisOptions.d.ts:310 |
| amCharts 5 | native | ~timezone | dts-grep (weak) | @amcharts/amcharts5/index.d.ts:48 root.timezone |
| Google Charts | partial | DateFormatOptions.timeZone | dts-path (strong) | @types/google.visualization/index.d.ts:1593 A GMT offset on the DateFormat formatter only. No named time zones. |
| uPlot | native | Options.tzDate | dts-path (strong) | uplot/dist/uPlot.d.ts:361 |
| TradingView Lightweight Charts | native | ~localization\|timeFormatter | dts-grep (weak) | lightweight-charts/dist/typings.d.ts timestamps are UTC; format via localization |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | partial | ~utc | dts-grep (weak) | @antv/scale/lib/types.d.ts:151 A utc flag on the time scale, declared in the @antv/scale dependency. No named time zones. |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
