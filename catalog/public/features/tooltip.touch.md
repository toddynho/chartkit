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
| Chart.js | native | ~touchstart\|events | dts-grep (weak) | chart.js/dist/types/index.d.ts:586 default events include touchstart/touchmove |
| Recharts | native | ~touch | dts-grep (weak) | recharts/types/index.d.ts:144 |
| Apache ECharts | native | ~triggerOn | dts-grep (weak) | echarts/types/src/coord/parallel/ParallelModel.d.ts:17 'mousemove\|click' incl. touch |
| Highcharts | native | ~touch\|followTouchMove | dts-grep (weak) | highcharts/highcharts.src.d.ts |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | native | ~touch | dts-grep (weak) | @nivo/grid/dist/types/boundingBoxes.d.ts |
| Victory | native | ~touch | dts-grep (weak) | victory-selection-container/dist/victory-selection-container.d.cts |
| visx | native | ~touch | dts-grep (weak) | @visx/event/lib/types.d.ts:1 |
| ApexCharts | none | — | probe-review (absence) | — Both hits are an internal isTouchDevice flag; there is no touch option for the tooltip. |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | ~pointer | dts-grep (weak) | @observablehq/plot/src/mark.d.ts:5 |
| Vega-Lite | none | — | dts-absence (absence) | — |
| AG Charts | native | ~touch | dts-grep (weak) | ag-charts-community/dist/types/src/core/eventsHub.d.ts:42 |
| amCharts 5 | native | ~touch | dts-grep (weak) | @amcharts/amcharts5/.internal/plugins/json/Serializer.d.ts |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | native | ~touch\|handleScroll | dts-grep (weak) | lightweight-charts/dist/typings.d.ts |
| MUI X Charts | native | ~touch\|pointer | dts-grep (weak) | @mui/x-charts/hooks/useInteractionItemProps.d.ts |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — Hits are layout-router names (routeTouches). Charts have no tooltip. |
| AntV G2 | unknown | ~touch | unverified (unknown) | — Not decided: touch appears only in a slider comment in @antv/g2 5.4.8. Pointer handling is in the @antv/g renderer and was not verified. |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
