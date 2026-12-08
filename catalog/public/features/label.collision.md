# Label collision avoidance

ChartKit: **native**

Hide or move overlapping labels

Matrix status: `native`. Verification: `runtime-probe` (strong).

A label whose box overlaps one already drawn is skipped. No separate option.

Source: packages/core/src/glyphs.ts:39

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
    "labels": true
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — display:'auto' |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | native | series.labelLayout, series.avoidLabelOverlap | dts-path (strong) | echarts/types/dist/shared.d.ts:8361, echarts/types/dist/shared.d.ts:11264 |
| Highcharts | native | plotOptions.series.dataLabels.allowOverlap | dts-path (strong) | highcharts/options/series.d.ts:143 |
| Plotly.js | native | layout.uniformtext | dts-path (strong) | plot-schema.json#layout.layoutAttributes.uniformtext |
| Nivo | native | Bar.labelSkipWidth, Bar.labelSkipHeight | dts-path (strong) | @nivo/bar/dist/types/types.d.ts:159, @nivo/bar/dist/types/types.d.ts:160 |
| Victory | none | — | probe-review (absence) | — Hits are VictoryAxis fixLabelOverlap, which thins axis tick labels and is scored there. Data labels have no overlap handling. |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | native | dataLabels.avoidOverlap | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5082 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | unknown | — | unverified (unknown) | — Not decided: no line in the 0.6.19 types; the docs could not be checked for it (pointer review, 2026-12-03). no label collision option in 0.6.19: dodgeX/dodgeY position dots by radius and textOverflow clips one label; searched dodge, occlusion, overlap, textOverflow in src/**/*.d.ts; docs site not readable (bot checkpoint) |
| Vega-Lite | none | — | probe-review (absence) | — Hits are axis and legend labelOverlap, which thins guide labels and is scored there. Text marks have no overlap handling. |
| AG Charts | native | AgChartLabelCollisionFitOptions.collision | dts-path (strong) | ag-charts-types/dist/types/src/chart/labelOptions.d.ts:80 |
| amCharts 5 | native | ISeriesSettings.autoLabels | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Series.d.ts:356 |
| Google Charts | none | — | probe-review (absence) | — The one hit is the timeline avoidOverlappingGridLines option. |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/config.type.d.ts:1444 showDataLabel has no overlap handling option. Hits are sequence and layout overlap helpers. |
| AntV G2 | native | ~overlapHide\|overlapDodgeY | dts-grep (weak) | @antv/g2/lib/index.d.ts:165 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
