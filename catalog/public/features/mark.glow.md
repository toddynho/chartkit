# Glow / shadow effects

ChartKit: **native**

Drop shadows or glow on series

Matrix status: `native`. Verification: `dts-path` (strong).

Blurred understroke on line, sparkline, and combo. The filter is emitted only when glow is true.

Source: chartkit:packages/core/src/generated/schema.ts:955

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
    "glow": true
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | manual | Plugin.afterDatasetsDraw | dts-mechanism (weak) | chart.js/dist/types/index.d.ts:1086 plugin drawing ctx.shadow* |
| Recharts | unknown | — | unverified (unknown) | — Not decided: no line in the 3.11.2 types; the docs could not be checked for it (pointer review, 2026-12-03). No filter/shadow/glow declaration in recharts/types (searched filter, shadow, glow, feGauss outside state/); Line.filter resolves only to the generic SVG attribute in @types/react. recharts.github.io api index and guide pages (customize, patterns, theming list) have no filter or drop-shadow text. |
| Apache ECharts | native | series.lineStyle.shadowBlur | dts-path (strong) | echarts/types/dist/shared.d.ts:7623 |
| Highcharts | native | plotOptions.series.shadow | dts-path (strong) | highcharts/options/series.d.ts:1243 |
| Plotly.js | none | — | probe-review (absence) | — The shadow hits are font.shadow (a text shadow) repeated across traces. No shadow or glow on series marks. Hits not read one by one. |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | partial | VictoryLine.style | dts-indirect (weak) | victory-line/dist/victory-line.d.cts:80 Indirect source: the style prop takes SVG filter CSS; no shadow option. |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | native | chart.dropShadow | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2047 |
| Tremor (npm) | none | — | probe-review (absence) | — Hits are a box-shadow style token and an icon variant. |
| Observable Plot | manual | ~render | dts-mechanism (weak) | @observablehq/plot/src/mark.d.ts:139 |
| Vega-Lite | none | — | dts-absence (absence) | — |
| AG Charts | native | series.shadow | dts-path (strong) | ag-charts-types/dist/types/src/series/cartesian/areaOptions.d.ts:36 |
| amCharts 5 | native | IGraphicsSettings.shadowBlur | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Graphics.d.ts:115 |
| Google Charts | partial | GanttChartOptions.gantt.shadowEnabled | dts-path (strong) | @types/google.visualization/index.d.ts:1730 Gantt bars only (shadowEnabled, shadowStyle, shadowOffset). |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — Hits are C4 and node shadow styling for non-chart diagrams. Hits not read one by one. |
| AntV G2 | native | — | doc-cited (weak) | — Line mark style table documents shadowColor, shadowBlur, shadowOffsetX and shadowOffsetY; the old line was an elementHoverScale interaction option |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
