# Right-to-left support

ChartKit: **native**

RTL text and layout

Matrix status: `native`. Verification: `runtime-probe` (strong).

layout.direction rtl sets dir=rtl, mirrors every categorical bar, keeps every category label, moves the y axis to the right with a rotated title, and centres the x title.

Source: packages/core/src/layout.ts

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
    "alt": "Units rose in Q2, laid out right to left."
  },
  "size": {
    "width": 640,
    "height": 260
  },
  "title": "الوحدات",
  "layout": {
    "direction": "rtl"
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ~rtl\|textDirection | dts-grep (weak) | chart.js/dist/types/index.d.ts:2551 |
| Recharts | native | ~direction\|rtl | dts-grep (weak) | recharts/types/index.d.ts |
| Apache ECharts | none | — | probe-review (absence) | — Hits are substrings (_startLoop, startLocator). |
| Highcharts | native | ~rtl\|useHTML | dts-grep (weak) | highcharts/highcharts.src.d.ts |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | none | — | probe-review (absence) | — Hits are substrings (startLabel). |
| Victory | none | — | probe-review (absence) | — The one hit is a substring (convertLengthToPixels). |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | probe-review (absence) | — The one hit is a substring in the ChartLegend signature. |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | none | — | probe-review (absence) | — Hits are substrings (supportLegend, partLayerMixins). |
| AG Charts | none | — | probe-review (absence) | — Hits are substrings (chartLayout). Hits not read one by one. |
| amCharts 5 | native | Label.direction=rtl | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Label.d.ts:88 Label direction and a root-level direction setting (Root.d.ts). The earlier pointer was the bundled xlsx types. |
| Google Charts | partial | TableOptions.rtlTable | dts-path (strong) | @types/google.visualization/index.d.ts:1185 Table chart only. The rtl probe hits are substrings. |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | probe-review (absence) | — Hits are substrings (vertLine, vertLines). |
| MUI X Charts | native | ~rtl\|direction | dts-grep (weak) | @mui/x-charts/locales/svSE.d.ts:69 MUI theme direction |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — Hits are substrings (startLoc, startLine). Hits not read one by one. |
| AntV G2 | none | — | dts-absence (absence) | — |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
