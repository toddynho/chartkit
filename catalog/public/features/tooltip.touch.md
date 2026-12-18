# Touch-friendly tooltip

ChartKit: **native**

Tap/press to show tooltips on touch devices

Matrix status: `native`. Verification: `render` (strong).

tooltip.pin keeps the tooltip after a tap until Escape or a second tap. tooltip.hit is the hit target in px, from 8 to 48, and 18 when pin is set and hit is omitted. pinTooltip and hitSize repair to pin and hit (CK3067).

Source: chartkit:packages/core/src/interact.ts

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
    "pin": true,
    "hit": 28
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ChartOptions.events | dts-path (strong) | chart.js/dist/types/index.d.ts:1728 default events include touchstart/touchmove |
| Recharts | unknown | — | unverified (unknown) | — Not decided: no line in the 3.11.2 types; the docs could not be checked for it (pointer review, 2026-12-03). Searched touch in recharts/types (outside state/): only user event handlers (onTouchStart/Move/End), TouchPointer types and a throttledEvents default comment listing touchmove; Tooltip.trigger is 'hover' |
| Apache ECharts | native | TooltipOption.triggerOn | dts-path (strong) | echarts/types/dist/echarts.d.ts:8066 'mousemove\|click' incl. touch |
| Highcharts | native | TooltipOptions.followTouchMove | dts-path (strong) | highcharts/highcharts.d.ts:107335 |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | native | LineSvgProps.enableTouchCrosshair | dts-path (strong) | @nivo/line/dist/types/types.d.ts:185 |
| Victory | native | ~onTouchMove | dts-grep (weak) | victory-voronoi-container/dist/victory-voronoi-container.d.cts:85 |
| visx | native | EventType | dts-path (strong) | @visx/event/lib/types.d.ts:2 |
| ApexCharts | none | — | probe-review (absence) | — Both hits are an internal isTouchDevice flag; there is no touch option for the tooltip. |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | pointer | dts-indirect (weak) | @observablehq/plot/src/interactions/pointer.d.ts:62 Indirect source: the pointer transform listens to pointer events, which include touch; the types do not say so. |
| Vega-Lite | none | — | dts-absence (absence) | — |
| AG Charts | native | AgTouchOptions.dragAction | dts-path (strong) | ag-charts-types/dist/types/src/chart/chartOptions.d.ts:226 |
| amCharts 5 | native | ISpriteSettings.showTooltipOn | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Sprite.d.ts:377 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | native | ChartOptionsBase.trackingMode | dts-path (strong) | lightweight-charts/dist/typings.d.ts:1004 |
| MUI X Charts | unknown | — | unverified (unknown) | — Not decided: no line in the 9.18.1 types and no docs page shows this (pointer review, 2026-12-03). Searched touch\|pointer\|tap in @mui/x-charts and -pro .d.ts and the tooltip docs page: only the non-exported MousePosition.pointerType ('mouse' |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — Hits are layout-router names (routeTouches). Charts have no tooltip. |
| AntV G2 | unknown | ~touch | unverified (unknown) | — Not decided: touch appears only in a slider comment in @antv/g2 5.4.8. Pointer handling is in the @antv/g renderer and was not verified. |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
