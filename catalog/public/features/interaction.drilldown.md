# Drilldown

ChartKit: **native**

Click a mark to drill into a child dataset

Matrix status: `native`. Verification: `runtime-probe` (strong).

interaction.drilldown.children maps a category to a child JSON spec. Click, Enter, or Space swaps to that spec. Back and Escape pop. The server SVG lists the keys on data-ck-drill. An empty map warns CK3037. A child with no type warns CK3038. A key that is not a field warns CK3039.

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
  "interaction": {
    "drilldown": {
      "key": "quarter",
      "children": {
        "Q1": {
          "version": "1",
          "type": "bar",
          "data": [
            {
              "name": "East",
              "units": 12
            },
            {
              "name": "West",
              "units": 9
            }
          ],
          "encoding": {
            "x": "name",
            "y": "units"
          },
          "a11y": {
            "alt": "East leads West in this category."
          }
        }
      }
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | manual | Plugin.afterDatasetsDraw | dts-mechanism (weak) | chart.js/dist/types/index.d.ts:1086 |
| Recharts | manual | Customized | dts-mechanism (weak) | recharts/types/component/Customized.d.ts:30 |
| Apache ECharts | native | series.nodeClick | dts-path (strong) | echarts/types/dist/shared.d.ts:11442 treemap/sunburst zoomToNode; universal transition for drilldown |
| Highcharts | native | drilldown.series | dts-path (strong) | highcharts/highcharts.d.ts:10666 drilldown module |
| Plotly.js | partial | ~level | dts-grep (weak) | @types/plotly.js/index.d.ts:1727 treemap/sunburst/icicle drill by click |
| Nivo | manual | Line.layers | dts-mechanism (weak) | @nivo/line/dist/types/types.d.ts:171 |
| Victory | manual | VictoryBarProps.dataComponent | dts-mechanism (weak) | victory-core/dist/victory-util/common-props.d.cts:9 |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | native | drilldown | dts-path (strong) | apexcharts/types/apexcharts.d.ts:1674 Opt-in: import apexcharts/features/drilldown (not in the default bundle since 8.0). |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | manual | TopLevelSpec.layer | dts-mechanism (weak) | vega-lite/build/spec/layer.d.ts:27 |
| AG Charts | unknown | — | unverified (unknown) | — Not decided: no line in the 14.3.0 types and no docs page shows this (pointer review, 2026-12-03). No drilldown option or event is declared for treemap or sunburst (searched drill, navigat, zoomToNode, expand, collapse in ag-charts-types; only the navigator, keyboard navigation and the organization series expander match), and the treemap-series docs page describes only click listeners and highlighting. |
| amCharts 5 | native | IHierarchySettings.selectedDataItem | dts-path (strong) | @amcharts/amcharts5/.internal/charts/hierarchy/Hierarchy.d.ts:189 hierarchy zoomable / drill |
| Google Charts | native | ~maxDepth | dts-grep (weak) | @types/google.visualization/index.d.ts:1148 TreeMap drill by click |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | ~drillDown | dts-grep (weak) | @antv/g2/lib/index.d.ts:156 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
