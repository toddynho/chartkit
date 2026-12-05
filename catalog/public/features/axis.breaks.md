# Axis breaks

ChartKit: **native**

Skip a range of an axis (gaps, weekends)

Matrix status: `native`. Verification: `render` (strong).

axes.y.breaks is a list of {from, to}, up to three gaps. Ticks inside a gap are omitted and the spine draws a zigzag. Overlapping gaps warn CK3069. from must be below to (CK3061).

Source: chartkit:packages/core/src/svg.ts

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
  "axes": {
    "y": {
      "breaks": [
        {
          "from": 45,
          "to": 52
        }
      ]
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | native | xAxis.breaks | dts-path (strong) | echarts/types/dist/shared.d.ts:2658 ECharts 6 axis breaks |
| Highcharts | native | xAxis.breaks | dts-path (strong) | highcharts/highcharts.d.ts:108155 broken-axis module |
| Plotly.js | native | layout.xaxis.rangebreaks | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.rangebreaks |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | probe-review (absence) | — Both hits are about line breaks in text marks. |
| Vega-Lite | none | — | dts-absence (absence) | — |
| AG Charts | none | — | dts-absence (absence) | — |
| amCharts 5 | native | GaplessDateAxis | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/GaplessDateAxis.d.ts:25 GaplessDateAxis removes empty dates such as weekends, scored like the Lightweight Charts business-day scale. No break ranges on value axes. |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | native | ~ignoreWhitespaceIndices\|business | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:1497 business-day time scale skips gaps |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | partial | ~setExcludes | dts-grep (weak) | mermaid/dist/diagrams/gantt/ganttDb.d.ts:19 Gantt only: excludes weekends or dates removes days from the time axis. No break option on xychart. The breaks hits themselves are line-break helpers. |
| AntV G2 | native | LinearScale.breaks | dts-path (strong) | @antv/scale/lib/types.d.ts:112 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
