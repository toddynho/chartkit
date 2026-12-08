# Venn / Euler diagram

ChartKit: **native**

Overlapping set circles

Matrix status: `native`. Verification: `dts-grep` (weak).

phase 4 type; not in core schema enum

Source: chartkit:packages/core/src/validate-phase4.ts:13

## ChartKit spec

```json
{
  "version": "1",
  "type": "venn",
  "data": [
    {
      "set": "A",
      "size": 12
    },
    {
      "set": "B",
      "size": 8
    },
    {
      "set": "A+B",
      "size": 3
    }
  ],
  "a11y": {
    "alt": "A and B overlap."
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
| Chart.js | plugin | — | npm (weak) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | none | — | dts-absence (absence) | — |
| Highcharts | native | series.type=venn | dts-path (strong) | highcharts/options/venn.d.ts:1690 |
| Plotly.js | manual | layout.shapes | dts-mechanism (weak) | plot-schema.json#layout.layoutAttributes.shapes shapes |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | none | — | dts-absence (absence) | — |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | manual | ~render | dts-mechanism (weak) | @observablehq/plot/src/mark.d.ts:139 |
| Vega-Lite | none | — | probe-review (absence) | — Hits are a substring (parentGivenName). |
| AG Charts | none | — | dts-absence (absence) | — |
| amCharts 5 | native | Venn | dts-path (strong) | @amcharts/amcharts5/.internal/charts/venn/Venn.d.ts:82 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | native | MermaidConfig.venn | dts-path (strong) | mermaid/dist/config.type.d.ts:376 |
| AntV G2 | manual | ~venn | dts-indirect (weak) | @antv/g2/lib/index.d.ts:171 Indirect source: a built-in venn data transform lays the sets out and a path mark draws them, so this may be more than manual (question recorded in resolutions.md). |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
