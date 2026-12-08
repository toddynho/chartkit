# Tooltip positioning / follow cursor

ChartKit: **native**

Fixed, follow-cursor or anchored placement

Matrix status: `native`. Verification: `runtime-probe` (strong).

auto, top, bottom, left, or right. The interaction runtime places the tooltip.

Source: packages/core/src/interact.ts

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
  "tooltip": {
    "position": "top"
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ChartOptions.plugins.tooltip.position | dts-path (strong) | chart.js/dist/types/index.d.ts:2814 tooltip.position + custom positioners |
| Recharts | native | Tooltip.position, Tooltip.offset | dts-path (strong) | recharts/types/component/Tooltip.d.ts:171, recharts/types/component/Tooltip.d.ts:155 |
| Apache ECharts | native | tooltip.position, tooltip.confine | dts-path (strong) | echarts/types/dist/shared.d.ts:8086, echarts/types/dist/shared.d.ts:8087 |
| Highcharts | native | tooltip.positioner, tooltip.followPointer | dts-path (strong) | highcharts/highcharts.d.ts:107507, highcharts/highcharts.d.ts:107322 |
| Plotly.js | none | — | probe-review (absence) | — Hits are image, legend and colour-bar position attributes. Hover labels follow the point; no placement option. |
| Nivo | partial | Tree.nodeTooltipPosition | dts-path (strong) | @nivo/tree/dist/types/types.d.ts:211 Tree (fixed or cursor, with an anchor) and the voronoi Mesh layer only. Other charts follow the cursor with no option. Hits not read one by one. |
| Victory | native | VictoryTooltip.orientation, VictoryTooltip.dx | dts-path (strong) | victory-tooltip/dist/victory-tooltip.d.cts, victory-core/dist/victory-label/victory-label.d.cts:46 |
| visx | native | TooltipWithBounds | dts-path (strong) | @visx/tooltip/lib/tooltips/TooltipWithBounds.d.ts:8 keeps inside bounds |
| ApexCharts | native | tooltip.followCursor, tooltip.fixed | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5217, apexcharts/types/apexcharts.d.ts:5269 |
| Tremor (npm) | none | — | probe-review (absence) | — All 9 hits are icon positions on Button and inputs. |
| Observable Plot | native | TipOptions.anchor | dts-path (strong) | @observablehq/plot/src/marks/tip.d.ts:63 |
| Vega-Lite | plugin | — | npm (weak) | — vega-tooltip options: offsetX, offsetY, anchor (cursor or mark) and position (vega-tooltip 1.1.0 types read from unpkg on 2026-11-28). Nothing in the spec. |
| AG Charts | native | AgChartTooltipOptions.position | dts-path (strong) | ag-charts-types/dist/types/src/chart/tooltipOptions.d.ts:33 |
| amCharts 5 | native | ISpriteSettings.tooltipPosition | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Sprite.d.ts:220 |
| Google Charts | unknown | — | unverified (unknown) | — Not decided: no line in the 0.0.75 types and no docs page shows this (pointer review, 2026-12-03). No tooltip placement or follow-cursor option exists. Searched index.d.ts for position, follow, anchor (only legend, axis-title and text positions) and ChartTooltip members (isHtml, showColorCode, textStyle, trigger, ignoreBounds); read the linechart and customizing_tooltip_content doc pages, which say tooltips are always attached to the mark; the cited line was ChartCrosshair.trigger |
| uPlot | none | — | probe-review (absence) | — No built-in tooltip. Hits are cursor position comments and methods. |
| TradingView Lightweight Charts | none | — | probe-review (absence) | — No built-in tooltip. Hits are marker positions and crosshair positions. |
| MUI X Charts | native | ChartsTooltipContainerProps.anchor | dts-path (strong) | @mui/x-charts/ChartsTooltip/ChartsTooltipContainer.d.ts:40 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — No chart tooltip. Hits are label, legend and axis positions. Hits not read one by one. |
| AntV G2 | native | TooltipInteraction.position | dts-path (strong) | @antv/g2/lib/spec/interaction.d.ts:142 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
