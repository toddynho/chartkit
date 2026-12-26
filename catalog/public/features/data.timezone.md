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
| Apache ECharts | partial | EChartsOption.useUTC | dts-path (strong) | echarts/types/dist/echarts.d.ts:7437 UTC or local only: no named or explicit time zone option in the types. Scored like Nivo, G2 and Google Charts; was native. |
| Highcharts | native | time.timezone, time.useUTC | dts-path (strong) | highcharts/highcharts.d.ts:106988, highcharts/highcharts.d.ts:107015 |
| Plotly.js | none | — | dts-absence (absence) | — dates are treated as naive (no tz conversion) |
| Nivo | partial | ScaleTimeSpec.useUTC | dts-path (strong) | @nivo/scales/dist/types/types.d.ts:90 xScale.useUTC |
| Victory | none | — | dts-absence (absence) | — |
| visx | partial | createUtcScale | dts-path (strong) | @visx/scale/lib/scales/utc.d.ts:4 UTC or local only: no named or explicit time zone option in the types. Scored like Nivo, G2 and Google Charts; was native. |
| ApexCharts | partial | xaxis.labels.datetimeUTC | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5319 UTC or local only: no named or explicit time zone option in the types. Scored like Nivo, G2 and Google Charts; was native. |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | partial | ScaleOptions.type=utc | dts-path (strong) | @observablehq/plot/src/scales.d.ts:370 utc vs time scales. UTC or local only: no named or explicit time zone option in the types. Scored like Nivo, G2 and Google Charts; was native. |
| Vega-Lite | partial | Scale.type=utc | dts-path (strong) | vega-lite/build/scale.d.ts:334 timeUnit utc*, scale type utc. UTC or local only: no named or explicit time zone option in the types. Scored like Nivo, G2 and Google Charts; was native. |
| AG Charts | partial | ~timezone\|utc | dts-grep (weak) | ag-charts-types/dist/types/src/chart/axisOptions.d.ts:310 UTC or local only: no named or explicit time zone option in the types. Scored like Nivo, G2 and Google Charts; was native. |
| amCharts 5 | native | Root.timezone | dts-path (strong) | @amcharts/amcharts5/.internal/core/Root.d.ts:333 root.timezone |
| Google Charts | partial | DateFormatOptions.timeZone | dts-path (strong) | @types/google.visualization/index.d.ts:1593 A GMT offset on the DateFormat formatter only. No named time zones. |
| uPlot | native | Options.tzDate | dts-path (strong) | uplot/dist/uPlot.d.ts:361 |
| TradingView Lightweight Charts | none | — | doc-cited (weak) | — The library's own Time zones page says it does not natively support time zones; timestamps have to be shifted before they are passed in (fetched 2026-12-03). Was native on a name match. |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | partial | ~utc | dts-grep (weak) | @antv/scale/lib/types.d.ts:151 A utc flag on the time scale, declared in the @antv/scale dependency. No named time zones. |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
