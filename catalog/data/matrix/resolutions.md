# Rival cells changed by hand on 2026-11-28

519 cells in the 20 other libraries. Each was decided from the release in `libraries[].version` (types, shipped bundles, `plot-schema.json`), npm, or a docs page fetched on 2026-11-28. Pointer and version updates made by `matrix:verify --fix` are not listed here; those never change a status.

- still unknown: 13
- resolved: 428
- evidence replaced: 45
- note only: 14
- status changed: 19

"Was" is the cell before this pass: for an unknown cell, the author’s claim and why it was unknown (conflict: a none claim whose absence probe matched; unverified: no machine check passed). Evidence is a file:line in the installed package, a file alone, an npm package, a URL, or the absence probe with the number of hits and whether all of them were read.

| Feature | Library | Was | Now | Verification | Evidence | Note | Change |
|---|---|---|---|---|---|---|---|
| data.typedarrays | chartjs | unknown (native, unverified) | unknown | unverified | — | Not decided: no TypedArray identifier in the chart.js 4.6.2 types, and the data-structures docs page (fetched 2026-11-28) does not mention typed arrays. Whether the parser accepts them was not tested. | still unknown |
| data.sort | chartjs | unknown (none, conflict) | none | probe-review | probe /sort/, 6 hits, all | Hits are internal dataset-meta ordering. | resolved |
| data.graph | chartjs | unknown (none, conflict) | none | probe-review | probe /links/, 2 hits, all | Both hits are linkScales(). Graph charts come from the chartjs-chart-graph plugin, scored under the chart types. | resolved |
| scale.sqrt | chartjs | none (dts-absence) | none | probe-review | probe /sqrt/, 1 hits, all | The one hit is a comment in a math helper. | evidence replaced |
| scale.color.sequential | chartjs | unknown (none, conflict) | none | probe-review | probe /interpolat/, 6 hits, all | Hits are point and line interpolation helpers. | resolved |
| axis.ticks.minor | chartjs | unknown (native, unverified) | none | probe-review | probe /minor/, 1 hits, all | The one hit is a comment in the time scale. Tick options have major only; the assessed ticks.minor is not in 4.6.2. | resolved |
| legend.values | chartjs | unknown (none, conflict) | none | probe-review | probe /live/, 2 hits, all | Both hits are the word lives in a comment. | resolved |
| render.ssr | chartjs | unknown (partial, unverified) | plugin | npm | npm:chartjs-node-canvas | Community package that renders through node-canvas. Chart.js itself needs a canvas. | resolved |
| validate.runtime | chartjs | none (dts-absence) | none | probe-review | probe /validate/, 1 hits, all | The one hit is a plugin-cache invalidate() method. | evidence replaced |
| validate.codes | chartjs | none (dts-absence) | none | probe-review | probe /code/, 2 hits, all | Hits are a comment and a fill decoder. | evidence replaced |
| validate.agentdocs | chartjs | none (dts-absence) | none | dts-absence | probe: no match | No llms.txt at chartjs.org or chartjs.org/docs/latest (HTTP 404, fetched 2026-11-28). | note only |
| type.tree | recharts | unknown (none, conflict) | none | probe-review | probe /tree/, 7 hits, all | All hits are Treemap types. No node-link tree component. | resolved |
| type.map.points | recharts | unknown (none, conflict) | none | probe-review | probe /geo/, 7 hits, all | Hits are text and polar geometry helpers (substring geo). | resolved |
| type.map.tiles | recharts | none (dts-absence) | none | probe-review | probe /tile/, 1 hits, all | The one hit is a Treemap comment. | evidence replaced |
| type.3d | recharts | unknown (none, conflict) | none | probe-review | probe /3d/, 5 hits, all | Hits are the tooltip useTranslate3d CSS option. | resolved |
| data.url | recharts | unknown (none, conflict) | none | probe-review | probe /url/, 2 hits, all | Both hits build clip-path and fill url(#id) references. | resolved |
| data.transform | recharts | unknown (none, conflict) | none | probe-review | probe /transform/, 7 hits, all | Hits are CSS and SVG transform helpers. | resolved |
| data.sort | recharts | unknown (none, conflict) | partial | dts-path | recharts/types/chart/Sankey.d.ts:228 | Sankey node sorting only. Cartesian charts draw data in the order given. | resolved |
| mark.gradient | recharts | unknown (partial, unverified) | partial | dts-grep | recharts/types/fill/RechartsFill.d.ts:57 | fill accepts a RechartsFill whose definition component renders an SVG linearGradient (3.11). You write the gradient; there is no preset. | resolved |
| mark.pattern | recharts | unknown (partial, unverified) | partial | dts-grep | recharts/types/fill/RechartsFill.d.ts:57 | fill accepts a RechartsFill whose definition component renders an SVG pattern (3.11). You write the pattern; there is no preset. | resolved |
| scale.quantize | recharts | unknown (none, conflict) | native | dts-path | recharts/types/util/types.d.ts:143 | RechartsScaleType includes quantile, quantize and threshold. | resolved |
| scale.color.sequential | recharts | unknown (none, conflict) | none | probe-review | probe /interpolat/, 27 hits, sample | Hits are animation interpolators. The sequential entry in RechartsScaleType is an axis scale; there is no colour scale. Hits not read one by one. | resolved |
| interaction.select | recharts | unknown (none, conflict) | none | probe-review | probe /select/, 237 hits, sample | Hits are Redux state selectors. No selection state on points or series. Hits not read one by one. | resolved |
| interaction.zoom | recharts | none (dts-absence) | none | probe-review | probe /zoom/, 52 hits, sample | The hits are internal zoom state selectors under types/state. Nothing zoom-related is exported from index.d.ts in 3.11.2. Hits not read one by one. | evidence replaced |
| interaction.pan | recharts | unknown (none, conflict) | none | probe-review | probe /pan/, 82 hits, sample | Hits are substrings (colorPanel, Panorama, the Brush preview). No pan gesture. Hits not read one by one. | resolved |
| animation.reducedmotion | recharts | unknown (none, conflict) | native | dts-path | recharts/types/cartesian/Line.d.ts:170 | isAnimationActive: auto follows prefers-reduced-motion (doc comment in Line.d.ts). | resolved |
| layout.breakpoints | recharts | none (dts-absence) | none | probe-review | probe /rules/, 1 hits, all | The one hit is a comment in the theme types. | evidence replaced |
| layout.title | recharts | unknown (none, conflict) | none | probe-review | probe /title/, 5 hits, all | title on Surface and Sankey is the SVG accessible title, not visible title text. | resolved |
| theme.presets | recharts | unknown (none, conflict) | native | dts-path | recharts/types/theme/lightTheme.d.ts:40 | lightTheme, darkTheme, autoTheme and emptyTheme through RechartsThemeProvider (3.11). | resolved |
| theme.dark | recharts | manual (dts-mechanism) | native | dts-path | recharts/types/theme/darkTheme.d.ts:38 | darkTheme through RechartsThemeProvider (3.11). | status changed |
| theme.auto.scheme | recharts | unknown (partial, unverified) | native | dts-path | recharts/types/theme/autoTheme.d.ts:48 | autoTheme uses CSS light-dark() values and follows color-scheme with no re-render (3.11). | resolved |
| theme.tokens | recharts | partial (dts-grep) | partial | dts-grep | recharts/types/util/types.d.ts:1383 |  | evidence replaced |
| theme.background | recharts | unknown (none, conflict) | partial | dts-path | recharts/types/cartesian/CartesianGrid.d.ts:99 | The plot area through CartesianGrid fill. The built-in themes do not paint a chart background. Hits not read one by one. | resolved |
| a11y.auto.description | recharts | unknown (none, conflict) | none | probe-review | probe /aria.label/, 1 hits, all | The one hit is the list of SVG attribute names. | resolved |
| render.canvas | recharts | unknown (none, conflict) | none | probe-review | probe /canvas/, 1 hits, all | The one hit is a comment. SVG only. | resolved |
| spec.declarative.json | recharts | unknown (none, conflict) | none | probe-review | probe /json/, 1 hits, all | The one hit is a Redux devtools helper. Charts are JSX components. | resolved |
| spec.imperative | recharts | unknown (none, conflict) | none | probe-review | probe /new/, 4 hits, all | Hits are a comment and animateNewValues. React components only. | resolved |
| validate.runtime | recharts | unknown (none, conflict) | none | probe-review | probe /validate/, 8 hits, all | Hits are an internal list of valid tooltip event types. | resolved |
| validate.unknown.keys | recharts | unknown (none, conflict) | none | probe-review | probe /unknown/, 4 hits, all | Hits are helpers that read SVG props from an unknown value. | resolved |
| validate.agentdocs | recharts | none (dts-absence) | none | dts-absence | probe: no match | No llms.txt at recharts.github.io or recharts.org (HTTP 404, fetched 2026-11-28). | note only |
| data.url | echarts | unknown (none, conflict) | none | probe-review | probe /url/, 10 hits, all | Hits are image export methods (getDataURL, getSvgDataURL) and image URL helpers; nothing loads data. | resolved |
| annotation.editable | echarts | unknown (none, conflict) | partial | dts-grep | echarts/types/dist/echarts.d.ts:1274 | Elements of the graphic component can be made draggable. markLine and markPoint cannot, and there are no drawing tools. Hits not read one by one. | resolved |
| layout.aspect | echarts | unknown (none, conflict) | none | probe-review | probe /aspectRatio/, 6 hits, all | Hits are minAspectRatio and maxAspectRatio in media queries, which are scored as breakpoints; no aspect-ratio sizing. | resolved |
| render.hydrate | echarts | unknown (native, unverified) | native | dts-path | echarts/ssr/client/types/index.d.ts:17 | hydrate() from echarts/ssr/client adds interaction to a server-rendered SVG. | resolved |
| format.rtl | echarts | unknown (none, conflict) | none | probe-review | probe /rtl/, 5 hits, all | Hits are substrings (_startLoop, startLocator). | resolved |
| spec.jsonschema | echarts | unknown (none, conflict) | none | probe-review | probe /schema/, 15 hits, all | Hits are the internal SeriesDataSchema classes. No JSON Schema for the option object ships in the package. | resolved |
| spec.textdsl | echarts | unknown (none, conflict) | none | probe-review | probe /dsl/, 3 hits, all | Hits are a substring (axisExpandSlideTriggerArea). | resolved |
| validate.runtime | echarts | unknown (none, conflict) | none | probe-review | probe /validate/, 1 hits, all | The one hit is an internal task-range check. Development builds log warnings; there is no validation API. | resolved |
| validate.codes | echarts | unknown (none, conflict) | none | probe-review | probe /code/, 97 hits, sample | Hits are encode options and HTML encoding helpers. Hits not read one by one. | resolved |
| validate.unknown.keys | echarts | unknown (none, conflict) | none | probe-review | probe /unknown/, 8 hits, all | Hits are TypeScript unknown types and a comment about unknown data dimensions. | resolved |
| validate.agentdocs | echarts | none (dts-absence) | none | dts-absence | probe: no match | No llms.txt at echarts.apache.org (HTTP 404, fetched 2026-11-28). | note only |
| type.kpi | highcharts | unknown (none, conflict) | none | probe-review | probe /kpi/, 14 hits, sample | Hits are substrings (tickPixelInterval). Hits not read one by one. | resolved |
| type.table | highcharts | unknown (none, conflict) | none | probe-review | probe /\btable/, 8 hits, all | Hits are the data module's HTML table input and the export-data table view, which is scored as an accessible data table. No table series type. | resolved |
| animation.frames | highcharts | unknown (native, unverified) | none | probe-review | probe /frames/, 2 hits, all | Both hits are 3D frame options. The assessed Motion plugin is not in highcharts 13.1.1 and highcharts-motion is not on npm (checked 2026-11-28). | resolved |
| framework.reactnative | highcharts | unknown (plugin, unverified) | plugin | npm | npm:@highcharts/highcharts-react-native | Official wrapper, marked deprecated on npm ("no longer actively maintained"); last publish 2021-04. The assessed @highcharts/react-native does not exist. | resolved |
| export.svg | highcharts | unknown (native, unverified) | plugin | dts-grep | highcharts/highcharts.d.ts:549 | exporting module (type image/svg+xml, getSVG), scored like Highcharts PNG and PDF export. | resolved |
| spec.textdsl | highcharts | unknown (none, conflict) | none | probe-review | probe /dsl/, 14 hits, sample | Hits are substrings (PlotBandsLabelOptions). Hits not read one by one. | resolved |
| validate.unknown.keys | highcharts | unknown (none, conflict) | none | probe-review | probe /unknown/, 6 hits, all | Hits are the UnknownSeriesOptions types for custom series. | resolved |
| validate.agentdocs | highcharts | none (dts-absence) | none | dts-absence | probe: no match | No llms.txt at highcharts.com or api.highcharts.com (HTTP 404, fetched 2026-11-28). | note only |
| type.icicle | plotly | native (doc-cited) | native | dts-path | plot-schema.json#traces.icicle | The icicle trace is in the 4.3.1 plot-schema; the docs page cited before (plotly.com/javascript/icicle-charts/) now returns 404. | evidence replaced |
| data.transform | plotly | unknown (partial, unverified) | partial | dts-path | plot-schema.json#traces.histogram.attributes.histfunc | Only histogram binning and aggregation (histfunc, histnorm). The transforms attribute is no longer in the 4.3.1 schema. | resolved |
| mark.glow | plotly | unknown (none, conflict) | none | probe-review | probe /shadow/, 267 hits, sample | The shadow hits are font.shadow (a text shadow) repeated across traces. No shadow or glow on series marks. Hits not read one by one. | resolved |
| scale.sqrt | plotly | none (dts-absence) | none | probe-review | probe /sqrt/, 13 hits, sample | Hits are the sqrt error-bar type and a notch description, not a scale type. Hits not read one by one. | evidence replaced |
| scale.padding | plotly | unknown (none, conflict) | partial | dts-path | plot-schema.json#layout.layoutAttributes.yaxis.autorangeoptions.clipmax | autorangeoptions clipmin, clipmax and include clamp or extend the automatic range. No padding fraction. The padding hits are text and slider padding. Hits not read one by one. | resolved |
| tooltip.shared | plotly | unknown (native, unverified) | native | dts-path | plot-schema.json#layout.layoutAttributes.hovermode | hovermode x unified or y unified against closest. | resolved |
| tooltip.position | plotly | unknown (none, conflict) | none | probe-review | probe /position/, 16 hits, all | Hits are image, legend and colour-bar position attributes. Hover labels follow the point; no placement option. | resolved |
| layout.aspect | plotly | unknown (none, conflict) | none | probe-review | probe /aspectRatio/, 2 hits, all | Both hits are the 3D scene aspectratio. No chart-level aspect-ratio sizing. | resolved |
| a11y.role | plotly | none (dts-absence) | none | probe-review | probe /role/, 1010 hits, sample | Hits are the schema's own role metadata on every attribute. Hits not read one by one. | evidence replaced |
| framework.mcp | plotly | none (dts-absence) | none | dts-absence | probe: no match | Plotly's MCP server is for Plotly Cloud and the Dash docs (plotly.com/llms.txt, fetched 2026-11-28), not for plotly.js charts. | note only |
| extend.custom.mark | plotly | unknown (none, conflict) | none | dts-absence | probe: no match |  | resolved |
| validate.codes | plotly | unknown (none, conflict) | none | dts-absence | probe: no match |  | resolved |
| validate.agentdocs | plotly | none (dts-absence) | partial | doc-cited | https://plotly.com/llms.txt | A company-wide llms.txt that names plotly.js but says the plotly.js reference docs are HTML only (fetched 2026-11-28). | status changed |
| type.map.tiles | nivo | unknown (none, conflict) | none | probe-review | probe /tile/, 17 hits, sample | Hits are box-plot quantiles (substring tile). @nivo/geo draws GeoJSON features only. Hits not read one by one. | resolved |
| type.table | nivo | unknown (none, conflict) | none | probe-review | probe /\btable/, 7 hits, all | Hits are the tableau10 colour scheme and a theme key for tooltip tables. | resolved |
| data.columns | nivo | unknown (none, conflict) | none | probe-review | probe /columns/, 6 hits, all | Hits are grid column counts for waffle and calendar layouts. Data props take arrays of records. | resolved |
| data.url | nivo | unknown (none, conflict) | none | dts-absence | probe: no match |  | resolved |
| data.transform | nivo | unknown (none, conflict) | none | probe-review | probe /transform/, 17 hits, sample | Hits are CSS and SVG transform strings. Hits not read one by one. | resolved |
| data.sort | nivo | unknown (none, conflict) | partial | dts-path | @nivo/pie/dist/types/types.d.ts:56 | Pie sortByValue and node sorting on icicle, sunburst and treemap. No sort option on Bar. | resolved |
| scale.sqrt | nivo | unknown (none, conflict) | none | dts-absence | probe: no match |  | resolved |
| tooltip.position | nivo | unknown (none, conflict) | partial | dts-path | @nivo/tree/dist/types/types.d.ts:211 | Tree (fixed or cursor, with an anchor) and the voronoi Mesh layer only. Other charts follow the cursor with no option. Hits not read one by one. | resolved |
| annotation.label.position | nivo | unknown (none, conflict) | native | dts-path | @nivo/annotations/dist/types/types.d.ts:40 | noteX, noteY and noteTextOffset place an annotation's note. The labelPosition hits are bar and sankey data labels. | resolved |
| annotation.trendline | nivo | unknown (none, conflict) | none | probe-review | probe /average/, 2 hits, all | Hits are a bullet helper and a sample data set. | resolved |
| interaction.select | nivo | unknown (none, conflict) | none | probe-review | probe /select/, 4 hits, all | Hits are chord hover-state hooks (useChordSelection); nothing persists a selection. | resolved |
| interaction.zoom | nivo | unknown (none, conflict) | partial | dts-path | @nivo/circle-packing/dist/types/types.d.ts:60 | Zoom into a node on circle packing and icicle only. No axis zoom on cartesian charts. | resolved |
| interaction.pan | nivo | unknown (none, conflict) | none | probe-review | probe /pan/, 33 hits, sample | Hits are substrings (skipAngle, span). Hits not read one by one. | resolved |
| animation.reducedmotion | nivo | unknown (native, unverified) | none | dts-absence | probe: no match | No reduced-motion identifier in any @nivo/* 0.99.0 types or bundles; the animate prop is set by hand. | resolved |
| layout.breakpoints | nivo | unknown (none, conflict) | none | dts-absence | probe: no match |  | resolved |
| layout.title | nivo | unknown (none, conflict) | none | probe-review | probe /title/, 33 hits, sample | Hits are legend and axis titles. No chart title prop. Hits not read one by one. | resolved |
| layout.polar.coords | nivo | unknown (none, conflict) | none | probe-review | probe /coordinate/, 7 hits, all | Hits are geometry coordinates in calendar and geo types. | resolved |
| a11y.auto.description | nivo | unknown (none, conflict) | none | probe-review | probe /aria.label/, 25 hits, sample | Hits are ariaLabel props that the caller fills in; nothing generates a description. Hits not read one by one. | resolved |
| a11y.contrast | nivo | unknown (no claim, unverified) | none | dts-absence | probe: no match | Colour schemes are the d3 sets; none is labelled accessible or high-contrast. | resolved |
| framework.angular | nivo | unknown (none, conflict) | none | dts-absence | probe: no match |  | resolved |
| format.rtl | nivo | unknown (none, conflict) | none | probe-review | probe /rtl/, 10 hits, all | Hits are substrings (startLabel). | resolved |
| spec.jsonschema | nivo | unknown (none, conflict) | none | probe-review | probe /schema/, 24 hits, sample | Hits are Joi validation schemas inside @nivo/static, the server rendering API; no JSON Schema is published. Hits not read one by one. | resolved |
| spec.imperative | nivo | unknown (none, conflict) | none | probe-review | probe /new/, 19 hits, sample | Hits are substrings (lineWidth). React components only. Hits not read one by one. | resolved |
| spec.textdsl | nivo | unknown (none, conflict) | none | probe-review | probe /dsl/, 3 hits, all | Hits are substrings (NonMemoizedSlices). | resolved |
| validate.codes | nivo | unknown (none, conflict) | none | probe-review | probe /code/, 2 hits, all | Both hits are country-code sample data in @nivo/generators. | resolved |
| validate.unknown.keys | nivo | unknown (none, conflict) | none | probe-review | probe /unknown/, 1 hits, all | The one hit is the geo unknownColor option. | resolved |
| validate.agentdocs | nivo | none (dts-absence) | none | dts-absence | probe: no match | No llms.txt at nivo.rocks (HTTP 404, fetched 2026-11-28). | note only |
| type.heatmap | victory | unknown (none, conflict) | none | probe-review | probe /heat.?map/, 4 hits, all | Hits are the colour scale named heatmap. No heatmap component. | resolved |
| type.quadrant | victory | unknown (none, conflict) | none | probe-review | probe /quadrant/, 3 hits, all | Hits are singleQuadrantDomainPadding on the axis. | resolved |
| type.parallel | victory | unknown (none, conflict) | none | probe-review | probe /parallel/, 2 hits, all | Both hits are label orientation values. | resolved |
| data.url | victory | unknown (none, conflict) | none | dts-absence | probe: no match |  | resolved |
| data.transform | victory | unknown (none, conflict) | none | probe-review | probe /transform/, 7 hits, all | Hits are SVG transform props. | resolved |
| data.decimation | victory | unknown (no claim, unverified) | partial | dts-path | victory-zoom-container/dist/victory-zoom-container.d.cts:13 | Only inside VictoryZoomContainer (downsample caps the points drawn while zoomed). | resolved |
| data.hierarchy | victory | unknown (none, conflict) | none | probe-review | probe /children/, 78 hits, sample | Hits are React children helpers. Hits not read one by one. | resolved |
| scale.point | victory | unknown (none, conflict) | none | probe-review | probe /point/, 36 hits, sample | Hits are brush, voronoi and point primitives; the scale prop takes linear, time, log or sqrt. Hits not read one by one. | resolved |
| scale.zero | victory | unknown (none, conflict) | partial | dts-path | victory-core/dist/victory-util/common-props.d.cts:33 | By setting minDomain (or domain) to 0, as the other libraries' min-only cells are scored. The zero hits are internal helpers. | resolved |
| scale.color.sequential | victory | unknown (none, conflict) | none | probe-review | probe /interpolat/, 7 hits, all | Hits are the line interpolation prop. | resolved |
| scale.color.ordinal | victory | native (dts-path) | native | dts-path | victory-core/dist/victory-util/common-props.d.cts:58 | colorScale is on the same props (common-props.d.cts). | evidence replaced |
| axis.ticks.minor | victory | unknown (none, conflict) | none | probe-review | probe /minor/, 1 hits, all | The one hit is a box-plot whisker prop. | resolved |
| annotation.trendline | victory | unknown (none, conflict) | none | dts-absence | probe: no match |  | resolved |
| label.collision | victory | unknown (none, conflict) | none | probe-review | probe /overlap/, 5 hits, all | Hits are VictoryAxis fixLabelOverlap, which thins axis tick labels and is scored there. Data labels have no overlap handling. | resolved |
| layout.concat | victory | unknown (none, conflict) | none | probe-review | probe /concat/, 1 hits, all | The one hit is a method in the bundled Immutable.js types. | resolved |
| a11y.auto.description | victory | unknown (none, conflict) | none | probe-review | probe /aria.label/, 3 hits, all | Hits are aria-label props that the caller fills in. | resolved |
| render.canvas | victory | unknown (none, conflict) | partial | dts-path | victory-canvas/dist/canvas-group.d.cts:10 | victory-canvas primitives (CanvasGroup with CanvasBar, CanvasCurve, CanvasPoint) for bar, line and scatter only. SVG is the default. | resolved |
| format.rtl | victory | unknown (none, conflict) | none | probe-review | probe /rtl/, 1 hits, all | The one hit is a substring (convertLengthToPixels). | resolved |
| extend.escape | victory | unknown (none, conflict) | native | dts-path | victory-core/dist/victory-util/common-props.d.cts:9 | A custom dataComponent receives the scale and position props, scored like Nivo layers. The types show the prop only. | resolved |
| spec.declarative.json | victory | unknown (none, conflict) | none | dts-absence | probe: no match |  | resolved |
| spec.imperative | victory | unknown (none, conflict) | none | probe-review | probe /new/, 17 hits, sample | Hits are component constructor signatures. React components only. Hits not read one by one. | resolved |
| validate.codes | victory | unknown (none, conflict) | none | probe-review | probe /code/, 1 hits, all | The one hit is hashCode() in the bundled Immutable.js types. | resolved |
| validate.agentdocs | victory | none (dts-absence) | none | dts-absence | probe: no match | No llms.txt under the Victory docs path (HTTP 404, fetched 2026-11-28). nearform.com/llms.txt is a company file that only links to blog posts about Victory. | note only |
| type.map.tiles | visx | unknown (none, conflict) | none | probe-review | probe /tile/, 16 hits, sample | Hits are treemap tiling methods. Hits not read one by one. | resolved |
| type.vector | visx | unknown (none, conflict) | none | dts-absence | probe: no match |  | resolved |
| data.columns | visx | unknown (none, conflict) | none | probe-review | probe /columns/, 7 hits, all | Hits are GridColumns components. Shapes take an array with accessor functions. | resolved |
| data.url | visx | unknown (none, conflict) | none | probe-review | probe /url/, 1 hits, all | The one hit is a colour-string helper (colorHasUrl). | resolved |
| data.transform | visx | unknown (none, conflict) | none | probe-review | probe /transform/, 23 hits, sample | Hits are SVG transform props and label transform helpers. Hits not read one by one. | resolved |
| data.sort | visx | unknown (none, conflict) | partial | dts-path | @visx/sankey/lib/Sankey.d.ts:37 | Sankey node and link order only; Pie has pieSort. No category sort for bar shapes. | resolved |
| scale.reverse | visx | unknown (none, conflict) | native | dts-path | @visx/scale/lib/types/BaseScaleConfig.d.ts:87 | reverse on the scale config (applyReverse operator). | resolved |
| axis.ticks.minor | visx | unknown (none, conflict) | none | probe-review | probe /minor/, 2 hits, all | Both hits are Graticule minor-line options for maps. | resolved |
| interaction.events.range | visx | unknown (native, unverified) | native | dts-path | @visx/brush/lib/Brush.d.ts:19 | Brush onChange and onBrushEnd report the selected bounds. The assessed onTransform does not exist in 4.0.0. | resolved |
| layout.title | visx | unknown (none, conflict) | none | probe-review | probe /title/, 9 hits, sample | Hits are annotation Label title and subtitle. No chart title component. Hits not read one by one. | resolved |
| render.canvas | visx | unknown (none, conflict) | none | probe-review | probe /canvas/, 5 hits, all | Hits are comments in EditableAnnotation. SVG components only. | resolved |
| framework.angular | visx | unknown (none, conflict) | none | dts-absence | probe: no match |  | resolved |
| spec.imperative | visx | unknown (none, conflict) | none | probe-review | probe /new/, 1 hits, all | The one hit is a ResizeObserver constructor type. | resolved |
| validate.unknown.keys | visx | unknown (none, conflict) | none | probe-review | probe /unknown/, 5 hits, all | Hits are the scale unknown operator, which sets the output for undefined input. | resolved |
| validate.agentdocs | visx | none (dts-absence) | none | dts-absence | probe: no match | No llms.txt at visx.airbnb.tech (HTTP 404, fetched 2026-11-28). | note only |
| type.lollipop | apexcharts | unknown (manual, unverified) | manual | dts-mechanism | apexcharts/types/apexcharts.d.ts:501 | No lollipop type in chart.type. Drawable through a plugin draw hook. | resolved |
| type.gauge.linear | apexcharts | unknown (manual, unverified) | manual | dts-mechanism | apexcharts/types/apexcharts.d.ts:501 | chart.type has gauge (radial) and bar goals for bullet; no linear gauge type. Drawable through a plugin draw hook. | resolved |
| type.heatmap.calendar | apexcharts | unknown (manual, unverified) | manual | dts-mechanism | apexcharts/types/apexcharts.d.ts:501 | chart.type heatmap has no calendar layout option. Rows and columns must be arranged by hand or drawn in a plugin. | resolved |
| type.density | apexcharts | unknown (none, conflict) | partial | dts-path | apexcharts/types/apexcharts.d.ts:3557 | KDE is computed for violin and raincloud charts, and histogram has normalize: density. No standalone density curve type. | resolved |
| type.finance.volume | apexcharts | unknown (manual, unverified) | manual | dts-mechanism | apexcharts/types/apexcharts.d.ts:501 | No pane option; documented approach is two synced charts (chart.group). | resolved |
| type.quadrant | apexcharts | unknown (manual, unverified) | manual | dts-mechanism | apexcharts/types/apexcharts.d.ts:501 | No quadrant type in chart.type. Scatter plus annotations or a plugin draw hook. | resolved |
| type.map.points | apexcharts | unknown (none, conflict) | none | probe-review | probe /geo/, 6 hits, undefined | Hits are radial geometry internals (substring geo). No map type in chart.type. | resolved |
| type.map.tiles | apexcharts | unknown (none, conflict) | none | probe-review | probe /tile/, 2 hits, undefined | Hits are waffle and unit-chart tile options (tileColumns, hexagon tilemap), not map tiles. | resolved |
| type.3d | apexcharts | unknown (none, conflict) | unknown | conflict | — | Not decided: plotOptions.bar.isFunnel3d exists in apexcharts.d.ts 8.9.2 but what it draws was not checked. No other 3D option found. | still unknown |
| data.url | apexcharts | unknown (none, conflict) | none | probe-review | probe /url/, 3 hits, undefined | Hits are ApexPerspective.fromURL/toURL (chart state in a URL) and svgUrl(); none loads data. | resolved |
| data.csv | apexcharts | unknown (none, conflict) | none | probe-review | probe /\bcsv/, 1 hits, undefined | The one hit is the toolbar CSV export option (chart.toolbar.export.csv), which is export, not parsing. | resolved |
| data.transform | apexcharts | none (dts-absence) | none | probe-review | probe /transform/, 5 hits, all | Hits are comments about internal series transforms for waterfall, dumbbell and streamgraph. | evidence replaced |
| data.large | apexcharts | unknown (none, conflict) | native | dts-path | apexcharts/types/apexcharts.d.ts:2350 | renderer: auto switches to the canvas renderer above rendererThreshold (needs the renderer-canvas feature import); animations.largeDatasetThreshold also exists. | resolved |
| data.sort | apexcharts | unknown (none, conflict) | partial | dts-path | apexcharts/types/apexcharts.d.ts:4598 | Sibling order in partition charts only (none, value, name). No category sort for bar charts. | resolved |
| data.hierarchy | apexcharts | unknown (none, conflict) | native | dts-path | apexcharts/types/apexcharts.d.ts:2731 | Nested children for treemap, sunburst and icicle. | resolved |
| mark.zindex | apexcharts | unknown (none, conflict) | native | dts-path | apexcharts/types/apexcharts.d.ts:2772 |  | resolved |
| scale.sqrt | apexcharts | unknown (none, conflict) | none | probe-review | probe /sqrt/, 1 hits, undefined | The one hit is the histogram bin rule 'sqrt', not a scale type. | resolved |
| scale.point | apexcharts | unknown (none, conflict) | partial | dts-path | apexcharts/types/apexcharts.d.ts:5355 | Category axis with tickPlacement: on puts points on ticks; no separate point scale. Hits not read one by one. | resolved |
| scale.padding | apexcharts | unknown (none, conflict) | none | probe-review | probe /padding/, 13 hits, undefined | All 13 hits are label, legend, grid and title padding. No scale padding, clamp or grace option on ApexYAxis. | resolved |
| axis.ticks.minor | apexcharts | unknown (none, conflict) | none | probe-review | probe /minor/, 1 hits, undefined | The one hit is ticks.minor on the radial gauge (plotOptions), not an axis option. ApexXAxis and ApexYAxis have no minor ticks. | resolved |
| tooltip.touch | apexcharts | none (dts-absence) | none | probe-review | probe /touch/, 2 hits, all | Both hits are an internal isTouchDevice flag; there is no touch option for the tooltip. | evidence replaced |
| annotation.editable | apexcharts | unknown (none, conflict) | native | dts-path | apexcharts/types/apexcharts.d.ts:2977 | Draggable annotations; needs the ink feature import. | resolved |
| label.collision | apexcharts | unknown (none, conflict) | native | dts-path | apexcharts/types/apexcharts.d.ts:5082 |  | resolved |
| interaction.drilldown | apexcharts | unknown (manual, unverified) | native | dts-path | apexcharts/types/apexcharts.d.ts:1674 | Opt-in: import apexcharts/features/drilldown (not in the default bundle since 8.0). | resolved |
| interaction.keyboard | apexcharts | unknown (none, conflict) | native | dts-path | apexcharts/types/apexcharts.d.ts:2624 |  | resolved |
| animation.reducedmotion | apexcharts | unknown (none, conflict) | native | dts-path | apexcharts/types/apexcharts.d.ts:2607 |  | resolved |
| layout.aspect | apexcharts | unknown (none, conflict) | partial | dts-path | apexcharts/types/apexcharts.d.ts:1829 | Trellis panels only. A single chart has width and height, no ratio. | resolved |
| layout.facet | apexcharts | unknown (manual, unverified) | native | dts-path | apexcharts/types/apexcharts.d.ts:1698 |  | resolved |
| layout.polar.coords | apexcharts | unknown (none, conflict) | none | probe-review | probe /coordinate/, 1 hits, undefined | The one hit is a comment about annotation data coordinates. No coordinate-system option. | resolved |
| theme.css.vars | apexcharts | partial (dts-grep) | native | dts-grep | apexcharts/types/apexcharts.d.ts:355 | 8.9.2 reads --apx-* design tokens from the CSS cascade (refreshTokens re-reads them). Upgraded from partial in the 2026-11-28 sample audit; the earlier evidence was an unrelated className option. | status changed |
| a11y.datatable | apexcharts | unknown (none, conflict) | partial | dts-path | apexcharts/types/apexcharts.d.ts:5962 | A visible HTML table bound through the crossfilter API, not a per-chart accessible table. | resolved |
| a11y.keyboard | apexcharts | unknown (none, conflict) | native | dts-path | apexcharts/types/apexcharts.d.ts:2624 |  | resolved |
| a11y.contrast | apexcharts | unknown (none, conflict) | native | dts-path | apexcharts/types/apexcharts.d.ts:5763 | deuteranopia, protanopia, tritanopia and highContrast modes. | resolved |
| render.canvas | apexcharts | unknown (none, conflict) | native | dts-path | apexcharts/types/apexcharts.d.ts:2349 | Needs import apexcharts/features/renderer-canvas; SVG is the default. | resolved |
| render.hydrate | apexcharts | unknown (none, conflict) | native | dts-path | apexcharts/types/apexcharts.d.ts:672 | From the apexcharts/client or apexcharts/ssr entry. | resolved |
| framework.mcp | apexcharts | none (dts-absence) | plugin | npm | npm:apexcharts-mcp | Official MCP server (github.com/apexcharts/apexcharts-mcp), also hosted; listed in apexcharts.com/llms.txt (fetched 2026-11-28). | status changed |
| format.number | apexcharts | unknown (manual, unverified) | partial | dts-path | apexcharts/types/apexcharts.d.ts:5445 | Decimals only. Prefix, suffix, percent and currency go through formatter callbacks. | resolved |
| format.compact | apexcharts | unknown (manual, unverified) | manual | dts-mechanism | apexcharts/types/apexcharts.d.ts:5463 | Formatter callback; no built-in abbreviation option. | resolved |
| extend.plugins | apexcharts | unknown (none, conflict) | native | dts-path | apexcharts/types/apexcharts.d.ts:501 | Weave plugin platform (hooks afterParse, afterScales, draw, afterUpdate, destroy). | resolved |
| extend.custom.mark | apexcharts | unknown (none, conflict) | native | dts-path | apexcharts/types/apexcharts.d.ts:1113 | A plugin draws into its own layer on the draw hook. There is no custom series type registry. | resolved |
| extend.escape | apexcharts | unknown (none, conflict) | native | dts-path | apexcharts/types/apexcharts.d.ts:1114 | Plugin layer plus scales.x()/y() give drawing in data coordinates. | resolved |
| validate.codes | apexcharts | unknown (none, conflict) | none | probe-review | probe /code/, 3 hits, undefined | Hits are ApexPerspective encode/decode. No error-code identifiers in the types. | resolved |
| validate.agentdocs | apexcharts | none (dts-absence) | native | doc-cited | https://apexcharts.com/llms.txt | apexcharts.com publishes llms.txt (fetched 2026-11-28). | status changed |
| data.url | tremor | unknown (none, conflict) | none | probe-review | probe /url/, 2 hits, all | Both hits are the TextInput type "url". | resolved |
| data.time | tremor | unknown (none, unverified) | none | probe-review | @tremor/react/dist/index.d.ts:58 | index names a string field and the x axis is categorical; dates must be formatted before they are passed in. This row has no absence probe. | resolved |
| data.sort | tremor | unknown (none, conflict) | partial | dts-path | @tremor/react/dist/index.d.ts:634 | BarList only (ascending, descending, none). The chart components have no sort option. | resolved |
| data.hierarchy | tremor | unknown (none, conflict) | none | probe-review | probe /children/, 26 hits, sample | All hits are React children props. Hits not read one by one. | resolved |
| mark.pattern | tremor | unknown (none, conflict) | none | probe-review | probe /pattern/, 2 hits, all | Both hits are the TextInput pattern attribute. | resolved |
| mark.stroke.width | tremor | unknown (none, conflict) | partial | dts-path | @tremor/react/dist/index.d.ts:690 | ProgressCircle only. LineChart and AreaChart have no stroke width prop. | resolved |
| mark.opacity | tremor | unknown (none, conflict) | partial | dts-path | @tremor/react/dist/index.d.ts:146 | On or off for scatter bubbles only. | resolved |
| mark.point.visibility | tremor | unknown (no claim, unverified) | none | dts-absence | probe: no match | LineChartProps is curveType and connectNulls on top of BaseChartProps; no marker visibility prop. | resolved |
| mark.glow | tremor | unknown (none, conflict) | none | probe-review | probe /shadow/, 3 hits, all | Hits are a box-shadow style token and an icon variant. | resolved |
| scale.linear | tremor | unknown (none, conflict) | native | dts-path | @tremor/react/dist/index.d.ts:156 | The value axes are linear and not configurable beyond min, max and autoMinValue. The linear probe hits are the curveType literal. | resolved |
| scale.padding | tremor | unknown (none, conflict) | native | dts-path | @tremor/react/dist/index.d.ts:76 | BaseChartProps.padding (left, right) pads the x scale. | resolved |
| scale.multi | tremor | unknown (none, conflict) | none | probe-review | probe /secondary/, 2 hits, all | Both hits are the Button variant "secondary". | resolved |
| axis.position | tremor | unknown (none, conflict) | none | probe-review | probe /position/, 9 hits, all | All 9 hits are icon positions on Button and inputs. | resolved |
| axis.ticks.autoskip | tremor | unknown (no claim, unverified) | native | dts-path | @tremor/react/dist/index.d.ts:86 | tickGap, intervalType and startEndOnly thin the x-axis labels. | resolved |
| axis.ticks.wrap | tremor | unknown (none, conflict) | none | probe-review | probe /wrap/, 2 hits, all | Both hits are layout wrapper types. rotateLabelX rotates labels but nothing wraps or truncates them. | resolved |
| legend.position | tremor | unknown (no claim, unverified) | none | probe-review | probe /position/, 9 hits, all | BaseChartProps has showLegend and enableLegendSlider only. | resolved |
| legend.interactive | tremor | unknown (no claim, unverified) | none | probe-review | probe /onClick/, 6 hits, all | Clicking a legend item reports the category through onValueChange; it does not hide the series. | resolved |
| tooltip.position | tremor | unknown (none, conflict) | none | probe-review | probe /position/, 9 hits, all | All 9 hits are icon positions on Button and inputs. | resolved |
| label.position | tremor | unknown (none, conflict) | none | probe-review | probe /position/, 9 hits, all | All 9 hits are icon positions on Button and inputs. | resolved |
| label.format | tremor | unknown (none, conflict) | partial | dts-path | @tremor/react/dist/index.d.ts:60 | valueFormatter formats the donut centre label and BarList values. The cartesian charts draw no data labels. Hits not read one by one. | resolved |
| interaction.pan | tremor | unknown (none, conflict) | none | probe-review | probe /pan/, 21 hits, sample | Hits are TabPanel and DialogPanel (substring pan). Hits not read one by one. | resolved |
| layout.margin | tremor | unknown (none, conflict) | none | probe-review | probe /margin/, 1 hits, all | The one hit is an internal Button prop. | resolved |
| layout.title | tremor | unknown (none, conflict) | none | probe-review | probe /title/, 10 hits, all | Title and Subtitle are standalone text components, not chart options. Charts take xAxisLabel and yAxisLabel only. | resolved |
| theme.presets | tremor | unknown (none, conflict) | none | probe-review | probe /theme/, 1 hits, all | The one hit is an internal colour range. Styling is through Tailwind classes. | resolved |
| theme.background | tremor | unknown (none, conflict) | none | probe-review | probe /background/, 5 hits, all | Hits are internal colour-shade tokens; no background prop on the charts. | resolved |
| a11y.role | tremor | unknown (none, conflict) | none | probe-review | probe /role/, 2 hits, all | Both hits are the Dialog role prop. | resolved |
| render.svg | tremor | unknown (native, unverified) | native | dts-grep | @tremor/react/package.json:32 | Charts are drawn by Recharts (a dependency in package.json), which renders SVG. | resolved |
| render.canvas | tremor | unknown (none, conflict) | none | probe-review | probe /canvas/, 1 hits, all | The one hit is a colour-shade token (canvasBackground). | resolved |
| render.pixelratio | tremor | unknown (partial, unverified) | partial | dts-grep | @tremor/react/package.json:32 | SVG through Recharts scales with the display; no pixel-ratio option. | resolved |
| format.compact | tremor | unknown (manual, unverified) | manual | dts-mechanism | @tremor/react/dist/index.d.ts:60 | valueFormatter callback; no built-in abbreviation. | resolved |
| format.locale | tremor | unknown (manual, unverified) | manual | dts-mechanism | @tremor/react/dist/index.d.ts:60 | valueFormatter callback (for example with Intl.NumberFormat); no locale prop. | resolved |
| format.rtl | tremor | unknown (none, conflict) | none | probe-review | probe /rtl/, 1 hits, all | The one hit is a substring in the ChartLegend signature. | resolved |
| extend.custom.mark | tremor | unknown (none, conflict) | none | probe-review | probe /custom/, 12 hits, sample | Hits are customTooltip props; no custom series or shape prop. Hits not read one by one. | resolved |
| spec.textdsl | tremor | unknown (none, conflict) | none | probe-review | probe /dsl/, 7 hits, all | Hits are substrings (enableLegendSlider). | resolved |
| validate.agentdocs | tremor | none (dts-absence) | none | dts-absence | probe: no match | No llms.txt at npm.tremor.so or tremor.so (HTTP 404, fetched 2026-11-28). | note only |
| type.map.tiles | plot | unknown (none, conflict) | none | probe-review | probe /tile/, 3 hits, all | Hits are percentile and quantile (substring tile). | resolved |
| data.url | plot | unknown (none, conflict) | none | probe-review | probe /url/, 1 hits, all | The one hit is the image mark's URL channel. | resolved |
| scale.multi | plot | unknown (none, conflict) | none | probe-review | probe /secondary/, 8 hits, all | Hits describe the x2 and y2 position channels. A plot has one y scale. | resolved |
| axis.breaks | plot | unknown (none, conflict) | none | probe-review | probe /breaks/, 2 hits, all | Both hits are about line breaks in text marks. | resolved |
| layout.breakpoints | plot | unknown (none, conflict) | none | probe-review | probe /rules/, 3 hits, all | Hits are crosshair rule styles. | resolved |
| validate.unknown.keys | plot | unknown (none, conflict) | none | probe-review | probe /unknown/, 1 hits, all | The one hit is the scale unknown option. | resolved |
| validate.agentdocs | plot | none (dts-absence) | unknown | unverified | — | Not decided: observablehq.com/plot/llms.txt answered HTTP 429 on 2026-11-28, so the earlier none could not be confirmed. | status changed |
| type.tree | vegalite | none (dts-absence) | none | probe-review | probe /tree/, 1 hits, all | The one hit is a dataflow optimizer class. | evidence replaced |
| type.venn | vegalite | none (dts-absence) | none | probe-review | probe /venn/, 6 hits, all | Hits are a substring (parentGivenName). | evidence replaced |
| type.map.tiles | vegalite | none (dts-absence) | none | probe-review | probe /tile/, 6 hits, all | Hits are quantile transforms and scales (substring tile). | evidence replaced |
| type.table | vegalite | unknown (none, conflict) | none | probe-review | probe /\btable/, 2 hits, all | Both hits are documentation text about the scale type table. | resolved |
| data.columns | vegalite | unknown (none, conflict) | none | probe-review | probe /columns/, 30 hits, sample | Hits are facet and legend column counts. Inline data is an array of records. Hits not read one by one. | resolved |
| data.hierarchy | vegalite | none (dts-absence) | none | probe-review | probe /children/, 10 hits, all | Hits are the compiler's model and dataflow tree. No nested data input. | evidence replaced |
| data.graph | vegalite | none (dts-absence) | none | probe-review | probe /links/, 1 hits, all | The one hit is a dataflow consistency check. | evidence replaced |
| axis.ticks.minor | vegalite | none (dts-absence) | none | probe-review | probe /minor/, 4 hits, all | Hits are a compiler helper (substring) and the graticule extentMinor option. | evidence replaced |
| tooltip.custom | vegalite | unknown (none, conflict) | plugin | npm | npm:vega-tooltip | Custom HTML through a vega-tooltip handler (formatTooltip), which vega-embed installs. The spec itself only chooses tooltip content (encoding or data). | resolved |
| tooltip.position | vegalite | unknown (none, conflict) | plugin | npm | npm:vega-tooltip | vega-tooltip options: offsetX, offsetY, anchor (cursor or mark) and position (vega-tooltip 1.1.0 types read from unpkg on 2026-11-28). Nothing in the spec. | resolved |
| label.collision | vegalite | none (dts-absence) | none | probe-review | probe /overlap/, 5 hits, all | Hits are axis and legend labelOverlap, which thins guide labels and is scored there. Text marks have no overlap handling. | evidence replaced |
| label.pie | vegalite | none (dts-absence) | none | probe-review | probe /labelLine/, 3 hits, all | Hits are labelLineHeight on axes and headers. | evidence replaced |
| animation.enabled | vegalite | none (dts-absence) | none | probe-review | probe /animation/, 3 hits, all | Hits are messages and scale options for time-encoding animation, which is scored as frame animation. No on/off switch for transitions. | evidence replaced |
| animation.duration | vegalite | unknown (none, conflict) | partial | dts-path | vega-lite/build/scale.d.ts:287 | Duration of time-encoding animation only. No easing option. | resolved |
| animation.update | vegalite | none (dts-absence) | none | probe-review | probe /update/, 1 hits, all | The one hit is an encode block in the Vega output types. | evidence replaced |
| animation.reducedmotion | vegalite | none (dts-absence) | none | probe-review | probe /reduced/, 1 hits, all | The one hit is DEFAULT_REDUCED_OPACITY. | evidence replaced |
| animation.frames | vegalite | none (dts-absence) | native | dts-path | vega-lite/build/scale.d.ts:280 | The time encoding channel animates through a field's values; the scale sets framesPerSecond and animationDuration. | status changed |
| layout.breakpoints | vegalite | none (dts-absence) | none | probe-review | probe /rules/, 6 hits, all | Hits are internal axis and legend rule tables. | evidence replaced |
| a11y.auto.description | vegalite | none (dts-absence) | none | probe-review | probe /aria.label/, 1 hits, all | The one hit documents the description channel, which the author fills in. | evidence replaced |
| framework.mcp | vegalite | unknown (plugin, unverified) | unknown | unverified | — | Not decided: the assessed mcp-vegalite-server is not on npm, an npm search for vega-lite mcp returned no MCP server, and three likely PyPI names returned 404 (2026-11-28). A GitHub-only community server may exist. | still unknown |
| format.rtl | vegalite | unknown (none, conflict) | none | probe-review | probe /rtl/, 3 hits, all | Hits are substrings (supportLegend, partLayerMixins). | resolved |
| export.csv | vegalite | unknown (none, conflict) | none | probe-review | probe /csv/, 6 hits, all | Hits are input data formats (csv, tsv, dsv). | resolved |
| extend.custom.mark | vegalite | none (dts-absence) | none | probe-review | probe /custom/, 8 hits, all | Hits are custom sort and custom format types. No custom mark API. | evidence replaced |
| spec.imperative | vegalite | none (dts-absence) | none | probe-review | probe /new/, 7 hits, all | Hits are rename methods on the compiler model. | evidence replaced |
| validate.codes | vegalite | none (dts-absence) | none | probe-review | probe /code/, 29 hits, sample | Hits are encode blocks in the Vega output types. Hits not read one by one. | evidence replaced |
| validate.agentdocs | vegalite | none (dts-absence) | none | dts-absence | probe: no match | No llms.txt at vega.github.io/vega-lite or vega.github.io (HTTP 404, fetched 2026-11-28). | note only |
| type.area.stream | agcharts | unknown (manual, unverified) | none | dts-absence | probe: no match | No stream series type and no custom-draw hook in the types (formatters and itemStyler only), so the assessed manual has no mechanism. | resolved |
| type.dumbbell | agcharts | unknown (manual, unverified) | none | dts-absence | probe: no match | No dumbbell series type (range-bar is the nearest) and no custom-draw hook in the types (formatters and itemStyler only), so the assessed manual has no mechanism. | resolved |
| type.lollipop | agcharts | unknown (manual, unverified) | none | dts-absence | probe: no match | No lollipop series type and no custom-draw hook in the types (formatters and itemStyler only), so the assessed manual has no mechanism. | resolved |
| type.bump | agcharts | unknown (manual, unverified) | none | dts-absence | probe: no match | No bump series type and no custom-draw hook in the types (formatters and itemStyler only), so the assessed manual has no mechanism. | resolved |
| type.marimekko | agcharts | unknown (manual, unverified) | none | dts-absence | probe: no match | No marimekko or variable-width bar series and no custom-draw hook in the types (formatters and itemStyler only), so the assessed manual has no mechanism. | resolved |
| type.heatmap.calendar | agcharts | unknown (manual, unverified) | none | dts-absence | probe: no match | The heatmap series has no calendar layout and there is no custom-draw hook in the types (formatters and itemStyler only), so the assessed manual has no mechanism. | resolved |
| type.gantt | agcharts | unknown (manual, unverified) | none | dts-absence | probe: no match | No gantt series type (range-bar draws task bars without dependencies) and no custom-draw hook in the types (formatters and itemStyler only), so the assessed manual has no mechanism. | resolved |
| type.map.tiles | agcharts | unknown (none, conflict) | none | probe-review | probe /tile/, 12 hits, sample | Hits are treemap tiles and an internal cache key. Map series have shape and line backgrounds only. Hits not read one by one. | resolved |
| type.parallel | agcharts | unknown (none, conflict) | none | probe-review | probe /parallel/, 26 hits, sample | Hits are axis layout flags and the parallel-channel annotation. No parallel-coordinates series. Hits not read one by one. | resolved |
| type.vector | agcharts | unknown (none, conflict) | none | probe-review | probe /vector/, 6 hits, all | Hits are annotation scene helpers (getTranslatePointsVectors). | resolved |
| data.columns | agcharts | unknown (none, conflict) | none | probe-review | probe /columns/, 20 hits, sample | Hits are internal data-model columns. AgChartOptions.data is an array of row objects. Hits not read one by one. | resolved |
| data.url | agcharts | unknown (none, conflict) | none | probe-review | probe /url/, 8 hits, all | Hits are image data URLs and icon URLs; nothing loads data. | resolved |
| data.transform | agcharts | unknown (none, conflict) | none | probe-review | probe /transform/, 5 hits, all | Hits are internal data-processing types; no transform option in ag-charts-types. | resolved |
| data.sort | agcharts | unknown (none, conflict) | none | probe-review | probe /sort/, 32 hits, sample | Hits are internal sort-order tracking in the data model; no sort option in ag-charts-types. Hits not read one by one. | resolved |
| mark.line.cap | agcharts | unknown (none, conflict) | none | probe-review | probe /linecap/, 4 hits, all | Hits are internal scene nodes (measurer, line shape); no lineCap or lineJoin option in ag-charts-types. | resolved |
| scale.band | agcharts | native (dts-grep) | native | dts-grep | ag-charts-types/dist/types/src/chart/cartesianOptions.d.ts:244 |  | evidence replaced |
| scale.point | agcharts | partial (dts-grep) | partial | dts-grep | ag-charts-types/dist/types/src/chart/cartesianOptions.d.ts:244 |  | evidence replaced |
| axis.show | agcharts | unknown (no claim, unverified) | unknown | unverified | — | Not decided: axis title, line, label and gridLine each have enabled, but no option hiding a whole axis was found in ag-charts-types 14.3.0 axisOptions.d.ts; the docs were not checked. | still unknown |
| axis.title | agcharts | native (dts-grep) | native | dts-path | ag-charts-types/dist/types/src/chart/cartesianOptions.d.ts:33 |  | evidence replaced |
| axis.ticks.minor | agcharts | native (dts-grep) | none | dts-absence | probe: no match | The 14.2.0 grep hit was pickOutsideVisibleMinorAxis, which is unrelated; no minor identifier is left in the 14.3.0 types. | status changed |
| legend.values | agcharts | unknown (no claim, unverified) | none | probe-review | probe /live/, 3 hits, all | Hits are animation internals (lastLive). No legend value option in ag-charts-types. | resolved |
| annotation.trendline | agcharts | unknown (none, conflict) | none | probe-review | probe /average/, 2 hits, all | Hits are an internal aggregate helper and a band-size field. No trend or average line option. | resolved |
| label.total | agcharts | unknown (manual, unverified) | none | dts-absence | probe: no match | No stack-total label option and no custom-draw hook in the types (formatters and itemStyler only), so the assessed manual has no mechanism. | resolved |
| animation.reducedmotion | agcharts | unknown (native, unverified) | none | probe-review | probe /reduced/, 2 hits, all | prefers-reduced-motion does not appear in the ag-charts-community, ag-charts-enterprise or ag-charts-core 14.3.0 bundles. The two hits are data-model reducers. | resolved |
| animation.frames | agcharts | unknown (none, conflict) | none | probe-review | probe /frames/, 1 hits, all | The one hit is isSkippingFrames() on the internal animation manager. | resolved |
| layout.aspect | agcharts | unknown (none, conflict) | none | probe-review | probe /aspectRatio/, 6 hits, all | Hits are zoom keepAspectRatio and map and label geometry internals; no chart aspect-ratio option. | resolved |
| layout.breakpoints | agcharts | unknown (none, conflict) | none | probe-review | probe /rules/, 2 hits, all | Both hits are context-menu rule types. | resolved |
| layout.concat | agcharts | unknown (none, conflict) | none | probe-review | probe /concat/, 1 hits, all | The one hit is a comment about sorted concatenation in the data model. | resolved |
| theme.dark | agcharts | native (dts-grep) | native | dts-grep | ag-charts-types/dist/types/src/chart/themeOptions.d.ts:48 | Built-in dark themes (ag-default-dark and the other -dark names). | evidence replaced |
| a11y.description.long | agcharts | unknown (none, conflict) | none | dts-absence | probe: no match |  | resolved |
| render.svg | agcharts | unknown (none, conflict) | none | probe-review | probe /svg/, 9 hits, all | Canvas renderer. toSVG() and __toSVG() are on internal classes in ag-charts-community, not on the AgChartInstance API in ag-charts-types. | resolved |
| framework.svelte | agcharts | unknown (manual, unverified) | manual | dts-mechanism | ag-charts-types/dist/types/src/api/agCharts.d.ts:5 | No official Svelte package (React, Angular and Vue only). Call AgCharts.create() on mount. | resolved |
| framework.mcp | agcharts | none (dts-absence) | none | dts-absence | probe: no match | AG Grid documents an ag-mcp server for the data grid; the AG Charts llms.txt lists no MCP server (fetched 2026-11-28). | note only |
| format.rtl | agcharts | unknown (none, conflict) | none | probe-review | probe /rtl/, 67 hits, sample | Hits are substrings (chartLayout). Hits not read one by one. | resolved |
| export.svg | agcharts | unknown (none, conflict) | none | probe-review | probe /svg/, 9 hits, all | toSVG() and __toSVG() are on internal classes in ag-charts-community, not on the AgChartInstance API in ag-charts-types. | resolved |
| extend.custom.mark | agcharts | unknown (none, conflict) | none | probe-review | probe /custom/, 2 hits, all | Hits are an internal grouping function and a legend marker flag. No custom series API. | resolved |
| extend.escape | agcharts | unknown (none, conflict) | none | probe-review | probe /ctx/, 35 hits, sample | Hits are internal module contexts (ctx) in ag-charts-community; no drawing access on the public API. Hits not read one by one. | resolved |
| spec.textdsl | agcharts | unknown (none, conflict) | none | probe-review | probe /dsl/, 5 hits, all | Hits are substrings (prependsList, appendsList). | resolved |
| validate.codes | agcharts | unknown (none, conflict) | none | probe-review | probe /code/, 18 hits, sample | Hits are keyboard key codes. Hits not read one by one. | resolved |
| validate.unknown.keys | agcharts | native (dts-grep) | native | dts-grep | ag-charts-core/dist/types/src/options/validation.d.ts:90 | Options are validated and an unknown key warns "Unknown option" with suggestions (ag-charts-core 14.3.0 bundle). | evidence replaced |
| validate.agentdocs | agcharts | none (dts-absence) | native | doc-cited | https://www.ag-grid.com/charts/llms.txt | ag-grid.com publishes an AG Charts llms.txt (fetched 2026-11-28). | status changed |
| type.kpi | amcharts | unknown (none, conflict) | none | probe-review | probe /kpi/, 1 hits, all | The one hit is a substring (_markPixelsDirty). | resolved |
| type.density | amcharts | unknown (none, conflict) | none | probe-review | probe /density/, 1 hits, all | The one hit is the grain pattern density setting. | resolved |
| type.parallel | amcharts | unknown (none, conflict) | none | probe-review | probe /parallel/, 4 hits, all | Hits are the stock-chart parallel channel drawing tool. | resolved |
| type.table | amcharts | unknown (none, conflict) | none | probe-review | probe /\btable/, 8 hits, all | Hits are the bundled xlsx export types. | resolved |
| data.columns | amcharts | unknown (none, conflict) | none | probe-review | probe /columns/, 49 hits, sample | Hits are the bundled xlsx types and column series. Data is an array of row objects. Hits not read one by one. | resolved |
| data.sort | amcharts | unknown (native, unverified) | partial | dts-path | @amcharts/amcharts5/.internal/charts/flow/Chord.d.ts:54 | Chord and Sankey node order only. No sort setting on CategoryAxis or series; the assessed sortBy and sortAsc do not exist in 5.24.1. | resolved |
| scale.domain.partial | amcharts | native (dts-grep) | native | dts-path | @amcharts/amcharts5/.internal/charts/xy/axes/ValueAxis.d.ts:13 | min and max are separate ValueAxis settings. | evidence replaced |
| scale.zero | amcharts | partial (dts-grep) | partial | dts-path | @amcharts/amcharts5/.internal/charts/xy/axes/ValueAxis.d.ts:13 | By setting min to 0; no include-zero option. | evidence replaced |
| axis.breaks | amcharts | unknown (no claim, unverified) | native | dts-path | @amcharts/amcharts5/.internal/charts/xy/axes/GaplessDateAxis.d.ts:25 | GaplessDateAxis removes empty dates such as weekends, scored like the Lightweight Charts business-day scale. No break ranges on value axes. | resolved |
| a11y.auto.description | amcharts | unknown (none, conflict) | none | probe-review | probe /aria.label/, 1 hits, all | The one hit is a comment on Label; aria labels are templates the caller writes. | resolved |
| a11y.datatable | amcharts | none (dts-absence) | native | dts-path | @amcharts/amcharts5/.internal/core/render/SerialChart.d.ts:47 | A hidden data table for screen readers (since 5.24.0). | status changed |
| render.svg | amcharts | unknown (none, conflict) | none | probe-review | probe /svg/, 78 hits, sample | Canvas renderer. Hits are SVG path strings used as shapes and the SVG export format. Hits not read one by one. | resolved |
| render.webgl | amcharts | unknown (none, conflict) | none | probe-review | probe /webgl/, 1 hits, all | The one hit is an internal flag: MapRasterSeries reprojects raster images with WebGL2 where available. There is no WebGL renderer option. | resolved |
| render.ssr | amcharts | unknown (none, conflict) | none | probe-review | probe /ssr/, 4 hits, all | Hits are substrings (progressRectangle). | resolved |
| framework.mcp | amcharts | none (dts-absence) | plugin | doc-cited | https://www.amcharts.com/llms.txt | amCharts documents an official MCP server for the v5 docs and API (docs.amcharts.com/v5/ai/mcp), listed in llms.txt (fetched 2026-11-28). | status changed |
| format.rtl | amcharts | native (dts-grep) | native | dts-path | @amcharts/amcharts5/.internal/core/render/Label.d.ts:88 | Label direction and a root-level direction setting (Root.d.ts). The earlier pointer was the bundled xlsx types. | evidence replaced |
| export.svg | amcharts | unknown (no claim, unverified) | plugin | dts-grep | @amcharts/amcharts5/.internal/plugins/exporting/Exporting.d.ts:18 | ExportingFormats includes svg, in the bundled exporting plugin, scored like amCharts PNG and PDF export. | resolved |
| spec.textdsl | amcharts | unknown (none, conflict) | none | probe-review | probe /dsl/, 1 hits, all | The one hit is a substring (backgroundSlice). | resolved |
| validate.runtime | amcharts | unknown (none, conflict) | none | probe-review | probe /validate/, 12 hits, all | Hits are internal _invalidate methods. | resolved |
| validate.codes | amcharts | unknown (none, conflict) | none | probe-review | probe /code/, 16 hits, sample | Hits are encode and decode in the bundled xlsx types. Hits not read one by one. | resolved |
| validate.unknown.keys | amcharts | unknown (none, conflict) | none | probe-review | probe /unknown/, 4 hits, all | Hits are the flow-node unknown field. | resolved |
| validate.agentdocs | amcharts | none (dts-absence) | native | doc-cited | https://www.amcharts.com/llms.txt | amcharts.com publishes llms.txt and a Markdown docs index (fetched 2026-11-28). | status changed |
| type.line.step | googlecharts | unknown (none, conflict) | partial | dts-path | @types/google.visualization/index.d.ts:1006 | SteppedAreaChart with areaOpacity: 0 draws a step line. LineChart has no step option. | resolved |
| type.pie.semi | googlecharts | native (dts-path) | partial | dts-path | @types/google.visualization/index.d.ts:1065 | Start angle only: the pie can be rotated but not limited to a partial arc. A half pie needs an invisible slice. Downgraded from native in the 2026-11-28 sample audit, in line with Plotly's rotation-only cell. | status changed |
| type.gauge.linear | googlecharts | unknown (none, conflict) | none | probe-review | @types/google.visualization/index.d.ts:1751; probe /gauge/, 2 hits, undefined | Both hits are the radial Gauge chart. No linear gauge. | resolved |
| data.time | googlecharts | unknown (native, unverified) | native | dts-grep | @types/google.visualization/index.d.ts:143 | DataTable column types date, datetime and timeofday (type names are strings and are not in the types); axis options accept Date values. | resolved |
| data.timezone | googlecharts | unknown (none, conflict) | partial | dts-path | @types/google.visualization/index.d.ts:1593 | A GMT offset on the DateFormat formatter only. No named time zones. | resolved |
| mark.gradient | googlecharts | unknown (none, conflict) | partial | dts-path | @types/google.visualization/index.d.ts:1796 | Sankey links only. The other hits are annotation box gradients and a table colour format. | resolved |
| mark.pattern | googlecharts | unknown (none, conflict) | none | probe-review | probe /pattern/, 10 hits, undefined | All 10 hits are number and date format patterns, not fill patterns. | resolved |
| mark.glow | googlecharts | unknown (none, conflict) | partial | dts-path | @types/google.visualization/index.d.ts:1730 | Gantt bars only (shadowEnabled, shadowStyle, shadowOffset). | resolved |
| scale.point | googlecharts | unknown (none, conflict) | none | probe-review | probe /point/, 18 hits, undefined | Hits are pointSize, pointShape and annotation style. A discrete axis comes from the column type; there is no scale option. | resolved |
| scale.padding | googlecharts | unknown (none, conflict) | native | dts-path | @types/google.visualization/index.d.ts:547 | viewWindowMode pretty, maximized or explicit controls the space beyond the data extent. The padding hits themselves are Sankey options. | resolved |
| axis.position | googlecharts | unknown (none, conflict) | none | probe-review | probe /position/, 27 hits, undefined | Hits are legend, title and text positions. ChartAxis has no side option; a series can only move to a second axis (targetAxisIndex). | resolved |
| axis.offset | googlecharts | unknown (none, conflict) | native | dts-path | @types/google.visualization/index.d.ts:526 | The axis crossing value on a continuous axis. The one offset hit is a gantt shadow option. | resolved |
| legend.interactive | googlecharts | unknown (none, conflict) | none | probe-review | probe /onClick/, 1 hits, undefined | The one hit is GeoChartRegionClickEvent. No legend toggle. | resolved |
| annotation.style | googlecharts | unknown (none, conflict) | partial | dts-path | @types/google.visualization/index.d.ts:408 | Stem colour and length, text style and box style. No dash option for annotations; lineDashStyle is a series option. | resolved |
| label.position | googlecharts | unknown (none, conflict) | partial | dts-path | @types/google.visualization/index.d.ts:413 | Bar and column annotations inside or always outside; pie has pieSliceText. No general position option. | resolved |
| label.collision | googlecharts | unknown (none, conflict) | none | probe-review | probe /overlap/, 1 hits, undefined | The one hit is the timeline avoidOverlappingGridLines option. | resolved |
| interaction.pan | googlecharts | unknown (native, unverified) | native | dts-path | @types/google.visualization/index.d.ts:791 | explorer.actions includes dragToPan (action names are strings and are not in the types). | resolved |
| interaction.events.range | googlecharts | unknown (native, unverified) | partial | doc-cited | https://developers.google.com/chart/interactive/docs/gallery/controls | ChartRangeFilter fires statechange when the range changes (docs fetched 2026-11-28). The explorer pan and zoom has no range event. | resolved |
| interaction.sync | googlecharts | unknown (manual, unverified) | partial | dts-path | @types/google.visualization/index.d.ts:1354 | A Dashboard binds one control (for example ChartRangeFilter) to several charts, which shares the range. No shared cursor. | resolved |
| layout.responsive | googlecharts | unknown (manual, unverified) | manual | dts-mechanism | @types/google.visualization/index.d.ts:751 | No auto-resize option; call draw() again on a resize event. | resolved |
| layout.aspect | googlecharts | unknown (none, conflict) | none | probe-review | probe /aspectRatio/, 1 hits, undefined | The one hit is GeoChart keepAspectRatio for the map, not chart sizing. | resolved |
| layout.facet | googlecharts | unknown (manual, unverified) | manual | dts-mechanism | @types/google.visualization/index.d.ts:308 | No facet option; draw one chart per filtered DataView. | resolved |
| theme.dark | googlecharts | unknown (none, conflict) | none | probe-review | probe /dark/, 1 hits, undefined | The one hit is a gantt track colour. No dark theme option. | resolved |
| a11y.contrast | googlecharts | unknown (none, conflict) | none | probe-review | probe /highContrast/, 1 hits, undefined | The one hit is annotations.highContrast, which picks a contrasting annotation text colour; no accessible palette. | resolved |
| a11y.role | googlecharts | unknown (none, conflict) | none | probe-review | probe /role/, 3 hits, undefined | Hits are DataTable column roles, not ARIA roles. | resolved |
| render.svg | googlecharts | unknown (native, unverified) | native | doc-cited | https://developers.google.com/chart/interactive/docs | Docs: charts are rendered using HTML5/SVG (fetched 2026-11-28). | resolved |
| render.ssr | googlecharts | unknown (none, conflict) | none | probe-review | probe /ssr/, 1 hits, undefined | The one hit is a substring (datalessRegionColor). The loader runs only in a browser. | resolved |
| render.pixelratio | googlecharts | unknown (partial, unverified) | partial | doc-cited | https://developers.google.com/chart/interactive/docs | SVG output scales with the display (docs fetched 2026-11-28); no pixel-ratio option. | resolved |
| framework.svelte | googlecharts | unknown (manual, unverified) | manual | dts-mechanism | @types/google.visualization/index.d.ts:751 | No Svelte wrapper found on npm (svelte-google-charts does not exist, checked 2026-11-28). Call draw() on mount. | resolved |
| framework.webcomponent | googlecharts | none (dts-absence) | plugin | npm | npm:@google-web-components/google-chart | Official <google-chart> custom element from the GoogleWebComponents organisation. | status changed |
| format.rtl | googlecharts | unknown (none, conflict) | partial | dts-path | @types/google.visualization/index.d.ts:1185 | Table chart only. The rtl probe hits are substrings. | resolved |
| export.csv | googlecharts | unknown (none, conflict) | partial | dts-path | @types/google.visualization/index.d.ts:35 | Returns a CSV string from a DataTable; no download UI. | resolved |
| extend.hooks | googlecharts | unknown (native, unverified) | native | dts-grep | @types/google.visualization/index.d.ts:1470 | google.visualization.events.addListener for ready, error and select events (event names are strings and are not in the types). | resolved |
| validate.codes | googlecharts | unknown (none, conflict) | none | probe-review | probe /code/, 1 hits, undefined | The one hit is showColorCode. | resolved |
| validate.agentdocs | googlecharts | none (dts-absence) | none | dts-absence | probe: no match | No llms.txt at developers.google.com/chart (HTTP 404, fetched 2026-11-28). | note only |
| meta.license.permissive | googlecharts | unknown (no claim, unverified) | none | doc-cited | https://developers.google.com/chart/interactive/faq | FAQ: the terms of service do not allow downloading or self-hosting the code (fetched 2026-11-28). Not an open-source licence. | resolved |
| meta.license.paid | googlecharts | unknown (no claim, unverified) | none | doc-cited | https://developers.google.com/chart | Docs: Google chart tools are "completely free" (fetched 2026-11-28). No paid tier. | resolved |
| meta.license.attrib | googlecharts | unknown (no claim, unverified) | unknown | unverified | — | Not decided: the Charts terms page and FAQ (fetched 2026-11-28) state no attribution requirement, but the Google APIs Terms of Service they incorporate were not reviewed. | still unknown |
| type.pie.semi | uplot | unknown (none, conflict) | none | probe-review | probe /startAngle/, 2 hits, all | Both hits are arc path-builder callback types. No pie chart. | resolved |
| data.rows | uplot | unknown (none, conflict) | none | probe-review | probe /data/, 14 hits, all | All hits are AlignedData (column arrays) and related fields. Records must be pivoted first. | resolved |
| data.sort | uplot | unknown (none, conflict) | none | probe-review | probe /sort/, 3 hits, all | Hits are the Sorted hint that says whether a series' data is already ordered. | resolved |
| scale.point | uplot | unknown (none, conflict) | none | probe-review | probe /point/, 6 hits, all | Hits are point marker and cursor point options. | resolved |
| scale.padding | uplot | unknown (none, conflict) | native | dts-path | uplot/dist/uPlot.d.ts:248 | Range limit config has pad, soft and mode for space beyond the data extent. The padding hits themselves are plot padding. | resolved |
| axis.offset | uplot | unknown (none, conflict) | none | probe-review | probe /offset/, 1 hits, all | The one hit is a parameter of the ValToPos callback type. | resolved |
| tooltip.position | uplot | unknown (none, conflict) | none | probe-review | probe /position/, 4 hits, all | No built-in tooltip. Hits are cursor position comments and methods. | resolved |
| annotation.style | uplot | unknown (none, conflict) | none | probe-review | probe /dash/, 5 hits, all | No annotations. Hits are series and legend dash options. | resolved |
| label.position | uplot | unknown (none, conflict) | none | probe-review | probe /position/, 4 hits, all | No data labels. Hits are cursor position comments and methods. | resolved |
| label.format | uplot | unknown (none, conflict) | none | probe-review | probe /formatter/, 1 hits, all | No data labels. The one hit is the date formatter factory for axes. | resolved |
| animation.update | uplot | unknown (none, conflict) | none | probe-review | probe /update/, 1 hits, all | The one hit is a comment on a cursor hook. uPlot does not animate. | resolved |
| validate.agentdocs | uplot | none (dts-absence) | none | dts-absence | probe: no match | uPlot has no docs site; leeoniya.github.io/uPlot/llms.txt is (HTTP 404, fetched 2026-11-28). | note only |
| type.bar.horizontal | lightweight | unknown (none, conflict) | none | probe-review | probe /horizontal/, 3 hits, all | Hits are the crosshair horizontalPosition parameter and comments about the time scale. Bars are always vertical. | resolved |
| type.bar.percent | lightweight | unknown (none, conflict) | none | probe-review | probe /percent/, 6 hits, all | Hits are percentage price formatters and the percentage price-scale mode, which shows percent change. No stacking. | resolved |
| type.histogram | lightweight | unknown (none, conflict) | none | probe-review | probe /histogram/, 9 hits, all | HistogramSeries draws one bar per time point (used for volume). It does not bin values. | resolved |
| type.density | lightweight | unknown (none, conflict) | none | probe-review | probe /density/, 1 hits, all | The one hit is tickMarkDensity on the time scale. | resolved |
| type.map.points | lightweight | unknown (none, conflict) | none | probe-review | probe /geo/, 3 hits, all | Hits are substrings (RangeOnResize, RangeOnNewBar). | resolved |
| data.url | lightweight | unknown (none, conflict) | none | probe-review | probe /url/, 1 hits, all | The one hit is the image watermark URL. | resolved |
| scale.point | lightweight | unknown (none, conflict) | none | probe-review | probe /point/, 14 hits, sample | Hits are point marker options and Point types. The horizontal scale is time or a custom behaviour; no point scale. Hits not read one by one. | resolved |
| axis.title | lightweight | unknown (none, conflict) | none | probe-review | probe /title/, 4 hits, all | The title hits are price-line and series titles in doc comments. Price and time scales have no title option. | resolved |
| axis.ticks.wrap | lightweight | unknown (none, conflict) | none | probe-review | probe /wrap/, 2 hits, all | Both hits are primitive wrapper interfaces. | resolved |
| axis.offset | lightweight | unknown (none, conflict) | none | probe-review | probe /offset/, 2 hits, all | Both hits are the time-scale rightOffset margin. | resolved |
| legend.position | lightweight | unknown (none, conflict) | none | probe-review | probe /position/, 11 hits, all | No legend. Hits are marker positions and crosshair positions. | resolved |
| tooltip.position | lightweight | unknown (none, conflict) | none | probe-review | probe /position/, 11 hits, all | No built-in tooltip. Hits are marker positions and crosshair positions. | resolved |
| label.position | lightweight | unknown (none, conflict) | none | probe-review | probe /position/, 11 hits, all | Hits are series-marker positions (aboveBar, belowBar, inBar), which are scored as annotations, and crosshair positions. | resolved |
| label.format | lightweight | unknown (none, conflict) | none | probe-review | probe /formatter/, 18 hits, sample | Hits are price and time formatters for the scales and crosshair; there are no data labels. Hits not read one by one. | resolved |
| animation.enabled | lightweight | unknown (none, conflict) | partial | dts-path | lightweight-charts/dist/typings.d.ts:531 | Only the last-price marker animation can be switched (LastPriceAnimationMode). Series do not animate. | resolved |
| animation.duration | lightweight | unknown (none, conflict) | none | probe-review | probe /duration/, 3 hits, all | Hits are updateVisibilityDuration for up/down markers. | resolved |
| animation.update | lightweight | unknown (none, conflict) | none | probe-review | probe /update/, 19 hits, sample | Hits are update() methods and update markers; data updates are not animated. Hits not read one by one. | resolved |
| layout.margin | lightweight | unknown (none, conflict) | none | probe-review | probe /margin/, 6 hits, all | Hits are autoscale and price-scale margins, which pad the value range inside the pane, not the layout around it. | resolved |
| layout.title | lightweight | unknown (none, conflict) | none | probe-review | probe /title/, 4 hits, all | The title hits are price-line and series titles in doc comments. No chart title option. | resolved |
| layout.polar.coords | lightweight | unknown (none, conflict) | none | probe-review | probe /coordinate/, 13 hits, all | Hits are price and time coordinate conversion methods. | resolved |
| render.pixelratio | lightweight | unknown (native, unverified) | native | dts-grep | lightweight-charts/package.json:51 | The canvas is sized for the device pixel ratio by the fancy-canvas dependency. No option to set; the types do not mention it. | resolved |
| format.rtl | lightweight | unknown (none, conflict) | none | probe-review | probe /rtl/, 3 hits, all | Hits are substrings (vertLine, vertLines). | resolved |
| validate.agentdocs | lightweight | none (dts-absence) | native | doc-cited | https://tradingview.github.io/lightweight-charts/llms.txt | The docs site publishes llms.txt, with every page available as Markdown (fetched 2026-11-28). | status changed |
| type.pyramid | muix | unknown (none, conflict) | native (pro) | dts-path | @mui/x-charts-pro/FunnelChart/curves/curve.types.d.ts:43 | FunnelChart (Pro) with curve: pyramid or step-pyramid. No population pyramid. | resolved |
| type.tree | muix | unknown (none, conflict) | none | probe-review | probe /tree/, 2 hits, all | Both hits are the aria-haspopup literal "tree" in SVG prop types. | resolved |
| type.ohlc | muix | unknown (none, conflict) | none | probe-review | probe /ohlc/, 56 hits, sample | The hits are the ohlc series type behind CandlestickChart (Premium), which draws candles. No OHLC tick-bar mark. Hits not read one by one. | resolved |
| type.map.tiles | muix | unknown (none, conflict) | none | probe-review | probe /tile/, 2 hits, all | Both hits are the SVG stitchTiles attribute. | resolved |
| type.parallel | muix | unknown (none, conflict) | none | probe-review | probe /parallel/, 5 hits, all | Hits are geo projection parallels in the map utilities. | resolved |
| type.vector | muix | unknown (none, conflict) | none | probe-review | probe /vector/, 2 hits, all | Both hits are the SVG vectorEffect attribute. | resolved |
| type.table | muix | unknown (none, conflict) | none | probe-review | probe /\btable/, 8 hits, all | Hits are comments about tidy tables and the tooltip table classes; no table chart. | resolved |
| data.typedarrays | muix | unknown (none, conflict) | none | probe-review | probe /Float64Array/, 2 hits, all | Both hits are internal (packed scatter render data, Flatbush index); series data props take plain arrays. | resolved |
| data.url | muix | unknown (none, conflict) | none | probe-review | probe /url/, 1 hits, all | The one hit is a comment about a PNG data URL. | resolved |
| data.transform | muix | unknown (none, conflict) | none | probe-review | probe /transform/, 16 hits, sample | Hits are SVG transform attributes and label transform helpers. Hits not read one by one. | resolved |
| data.sort | muix | unknown (none, conflict) | partial (pro) | dts-path | @mui/x-charts-pro/SankeyChart/sankey.types.d.ts:89 | Sankey node and link order only (Pro). No category sort on bar charts; the tooltip sort option orders tooltip rows. | resolved |
| data.hierarchy | muix | unknown (none, conflict) | none | probe-review | probe /children/, 63 hits, sample | Hits are React children props. Hits not read one by one. | resolved |
| scale.padding | muix | unknown (none, conflict) | none | probe-review | probe /padding/, 22 hits, sample | Hits are Sankey node padding, legend and label padding. Axis config has domainLimit (nice or strict), which is scored under nice scales, and no padding or clamp option. Hits not read one by one. | resolved |
| legend.style | muix | unknown (native, unverified) | native | dts-path | @mui/x-charts/models/seriesType/common.d.ts:57 | labelMarkType sets the legend mark shape per series; fonts and spacing through sx and slotProps. markGap and itemGap were removed. | resolved |
| annotation.editable | muix | unknown (none, conflict) | none | probe-review | probe /draggable/, 1 hits, all | The one hit is a substring in the tooltip cell's styled-component props. | resolved |
| interaction.keyboard | muix | unknown (no claim, unverified) | native | dts-path | @mui/x-charts/internals/plugins/featurePlugins/useChartKeyboardNavigation/useChartKeyboardNavigation.types.d.ts:99 | Keyboard navigation is on unless disableKeyboardNavigation is set. | resolved |
| animation.duration | muix | unknown (none, conflict) | none | probe-review | probe /duration/, 5 hits, all | Hits are the React media event onDurationChange in SVG prop types; only skipAnimation exists. | resolved |
| layout.aspect | muix | unknown (none, conflict) | none | probe-review | probe /aspectRatio/, 2 hits, all | Both hits are the SVG preserveAspectRatio attribute. | resolved |
| layout.breakpoints | muix | unknown (none, conflict) | none | probe-review | probe /rules/, 2 hits, all | Both hits are comments in a typography helper. | resolved |
| layout.title | muix | unknown (none, conflict) | none | probe-review | probe /title/, 7 hits, all | title and desc on the chart surface are the SVG accessible name and description, not visible title text. The other hits are slot prop titles. | resolved |
| theme.presets | muix | unknown (native, unverified) | unknown | unverified | — | Not decided: charts follow the MUI theme and ship named colour palettes, but no chart-specific named theme preset was found in the @mui/x-charts 9.18.1 types. Whether the MUI theme counts is a scoring call. | still unknown |
| theme.auto.scheme | muix | unknown (partial, unverified) | unknown | unverified | — | Not decided: default styles read (theme.vars \|\| theme) (RadarGrid.types.d.ts), which suggests MUI CSS theme variables work, but following prefers-color-scheme without a re-render was not verified in docs or by rendering. | still unknown |
| a11y.auto.description | muix | unknown (none, conflict) | none | probe-review | probe /aria.label/, 3 hits, all | Hits are the aria-label attribute in SVG prop types; nothing generates a description. | resolved |
| render.canvas | muix | unknown (none, conflict) | partial (premium) | dts-path | @mui/x-charts-premium/ScatterChartPremium/ScatterChartPremium.d.ts:22 | A WebGL canvas for ScatterChartPremium and HeatmapPremium only. Everything else is SVG. | resolved |
| framework.angular | muix | unknown (none, conflict) | none | probe-review | probe /angular/, 4 hits, all | Hits are the word equirectangular in map utilities. React only. | resolved |
| framework.mcp | muix | none (dts-absence) | plugin | npm | npm:@mui/mcp | Official MUI MCP server, published from the mui/mui-x repository. | status changed |
| export.svg | muix | unknown (none, conflict) | none | probe-review | @mui/x-charts/locales/utils/imageMimeTypes.d.ts:2; probe /svg/, 32 hits, sample | exportAsImage (Pro) writes image/png, image/jpeg or image/webp; no SVG type. Hits not read one by one. | resolved |
| spec.imperative | muix | unknown (none, conflict) | none | probe-review | probe /new/, 3 hits, all | Hits are a typed-array constructor parameter and newProps in animation hooks. React components only. | resolved |
| spec.textdsl | muix | unknown (none, conflict) | none | probe-review | probe /dsl/, 3 hits, all | Hits are substrings (ChartsLegendSlots). | resolved |
| validate.codes | muix | unknown (none, conflict) | none | probe-review | probe /code/, 6 hits, all | Hits are SVG unicode attributes. | resolved |
| validate.unknown.keys | muix | unknown (none, conflict) | none | probe-review | probe /unknown/, 4 hits, all | Hits are the colour-map unknownColor option. | resolved |
| type.line.step | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:48; probe /step/, 42 hits, undefined | xychart plots are line or bar and LinePlotData has no curve or step field. The step hits are flowchart edge curve names and flow-animation steps. | resolved |
| type.line.smooth | mermaid | unknown (none, conflict) | none | dts-absence | probe: no match |  | resolved |
| type.area | mermaid | unknown (none, conflict) | none | dts-absence | probe: no match |  | resolved |
| type.area.stacked | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:48; probe /stack/, 6 hits, undefined | xychart plots are line or bar only; no area and no stack field. Hits are parser and layout internals of other diagrams. | resolved |
| type.area.percent | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:48; probe /percent/, 3 hits, undefined | xychart plots are line or bar only. plotReservedSpacePercent is layout spacing, not normalisation. | resolved |
| type.bar.stacked | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:39; probe /stack/, 6 hits, undefined | BarPlotData has type, title, fill and data only; no stack option. Hits are parser and layout internals of other diagrams. | resolved |
| type.bar.percent | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:39; probe /percent/, 3 hits, undefined | No stack or normalise option on bar plots. plotReservedSpacePercent is layout spacing. | resolved |
| type.lollipop | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:48; probe /lollipop/, 2 hits, undefined | Hits are the class-diagram lollipop interface marker, not a chart type. | resolved |
| type.bump | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:48; probe /bump/, 4 hits, undefined | Hits are sequence and C4 renderer position helpers (bumpVerticalPos). | resolved |
| type.slope | mermaid | unknown (none, conflict) | partial | dts-path | mermaid/dist/config.type.d.ts:361 | A two-category xychart line, scored like the other libraries' plain line charts. No slope chart type. | resolved |
| type.donut | mermaid | unknown (none, conflict) | native | dts-path | mermaid/dist/config.type.d.ts:1348 | Pie donutHole ratio, 0 to 0.9. | resolved |
| type.pie.semi | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/config.type.d.ts:1338; probe /startAngle/, 1 hits, undefined | PieDiagramConfig has no start or end angle. The one hit is a generic circle-point helper. | resolved |
| type.progress.ring | mermaid | none (dts-absence) | none | probe-review | probe /progress/, 1 hits, all | The one hit is a layout-router counter. | evidence replaced |
| type.chord | mermaid | unknown (none, conflict) | none | probe-review | probe /chord/, 1 hits, undefined | The one hit is gitGraph mainBranchOrder (substring match). No chord diagram directory in dist/diagrams. | resolved |
| type.tree | mermaid | unknown (none, conflict) | unknown | conflict | — | Not decided: Mermaid 12.4.0 ships mindmap and treeView diagrams (config.type.d.ts), which are hierarchical, but this matrix scores Mermaid on chart-like diagrams only (README caveat). | still unknown |
| type.histogram | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:48; probe /histogram/, 1 hits, undefined | The one hit is a layout-validation counter (pointsHistogram). xychart has no binning. | resolved |
| type.map.points | mermaid | unknown (none, conflict) | none | probe-review | probe /geo/, 10 hits, undefined | Hits are geometry helpers (substring geo). No map diagram in dist/diagrams. | resolved |
| type.parallel | mermaid | unknown (none, conflict) | none | probe-review | probe /parallel/, 1 hits, undefined | The one hit is gitGraph parallelCommits. | resolved |
| type.table | mermaid | none (dts-absence) | none | probe-review | probe /\btable/, 2 hits, all | Both hits are comments. | evidence replaced |
| data.rows | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/mermaidAPI.d.ts:82; probe /data/, 225 hits, undefined | Charts are written as diagram text; render(id, text) takes a string and there is no data option. Hits not read one by one. | resolved |
| data.url | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/mermaidAPI.d.ts:82; probe /url/, 18 hits, undefined | No data loading; render(id, text) takes diagram text. Hits are link helpers (getUrl, ticketBaseUrl). | resolved |
| data.transform | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/mermaidAPI.d.ts:82; probe /transform/, 6 hits, undefined | No data transforms. Hits are layout and label transform helpers. | resolved |
| data.streaming | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/mermaidAPI.d.ts:82; probe /append/, 4 hits, undefined | No append API; a chart is re-rendered from text. Hits are SVG append helpers. | resolved |
| data.sort | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:48; probe /sort/, 9 hits, undefined | No sort option on xychart or pie. Hits are layout node sorting. | resolved |
| mark.gradient | mermaid | unknown (none, conflict) | partial | dts-path | mermaid/dist/config.type.d.ts:2111 | Sankey links only (linkColor: gradient). No gradient fill on xychart bars or pie. | resolved |
| mark.pattern | mermaid | unknown (none, conflict) | none | probe-review | probe /pattern/, 7 hits, undefined | Hits are block-diagram edge patterns and text patterns, not fill patterns. | resolved |
| mark.stroke.dash | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:28; probe /dash/, 3 hits, undefined | LinePlotData has strokeFill and strokeWidth only. Hits are a use-case token and Wardley-map links. | resolved |
| mark.opacity | mermaid | unknown (none, conflict) | partial | dts-grep | mermaid/dist/diagrams/pie/pieTypes.d.ts:32 | Pie only, through the pieOpacity theme variable. No opacity option on xychart. | resolved |
| mark.point.shape | mermaid | none (dts-absence) | none | probe-review | probe /symbol/, 3 hits, all | Hits are use-case diagram symbol kinds, not chart markers. | evidence replaced |
| mark.glow | mermaid | unknown (none, conflict) | none | probe-review | probe /shadow/, 38 hits, undefined | Hits are C4 and node shadow styling for non-chart diagrams. Hits not read one by one. | resolved |
| scale.log | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:61; probe /\blog/, 15 hits, undefined | xychart axes are linear or band. Hits are logLevel and the logger. | resolved |
| scale.point | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:61; probe /point/, 181 hits, undefined | xychart axes are linear or band; no point scale. Hits are quadrant point styling and geometry points. Hits not read one by one. | resolved |
| scale.zero | mermaid | unknown (none, conflict) | partial | dts-grep | mermaid/dist/diagrams/xychart/xychartDb.d.ts:13 | Only by writing an explicit y-axis range (y-axis "title" 0 --> max), as the other libraries' min-only cells are scored. | resolved |
| scale.reverse | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:61; probe /reverse/, 20 hits, undefined | No reverse option on xychart axes. Hits are gitGraph commit types. | resolved |
| scale.padding | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/config.type.d.ts:1502; probe /padding/, 95 hits, undefined | XYChartAxisConfig has label and title padding only, which is layout spacing, not scale padding. Hits not read one by one. | resolved |
| scale.multi | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:98; probe /secondary/, 69 hits, undefined | XYChartData has one xAxis and one yAxis. Hits are secondary theme colours. Hits not read one by one. | resolved |
| scale.color.sequential | mermaid | unknown (none, conflict) | none | probe-review | probe /interpolat/, 12 hits, undefined | Hits are flowchart edge interpolate options. | resolved |
| axis.position | mermaid | unknown (none, conflict) | partial | dts-path | mermaid/dist/config.type.d.ts:1424 | Quadrant chart only (xAxisPosition, yAxisPosition); gantt has topAxis. No position option on xychart axes. | resolved |
| axis.ticks.values | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/config.type.d.ts:1502; probe /tickValues/, 3 hits, undefined | Hits are internal getTickValues() methods; no tick-values option in XYChartAxisConfig. | resolved |
| axis.ticks.format | mermaid | unknown (none, conflict) | partial | dts-path | mermaid/dist/config.type.d.ts:949 | Gantt time axis only (d3 time format). No tick format on xychart. | resolved |
| axis.ticks.rotate | mermaid | unknown (none, conflict) | native | dts-path | mermaid/dist/config.type.d.ts:1550 | Label rotation in degrees on xychart axes. | resolved |
| axis.ticks.wrap | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/config.type.d.ts:1502; probe /wrap/, 44 hits, undefined | No wrap or truncate option on xychart axis labels. Hits are text wrapping for flowchart, sequence and markdown labels. Hits not read one by one. | resolved |
| axis.grid | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/config.type.d.ts:1502; probe /grid/, 114 hits, undefined | No grid option on xychart. Hits are the grid layout config and gantt's fixed grid padding. Hits not read one by one. | resolved |
| axis.breaks | mermaid | unknown (none, conflict) | partial | dts-grep | mermaid/dist/diagrams/gantt/ganttDb.d.ts:19 | Gantt only: excludes weekends or dates removes days from the time axis. No break option on xychart. The breaks hits themselves are line-break helpers. | resolved |
| axis.offset | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/config.type.d.ts:1502; probe /offset/, 27 hits, undefined | No axis offset or crossing option. Hits are label and line offsets in other diagrams. | resolved |
| legend.show | mermaid | unknown (none, conflict) | native | dts-path | mermaid/dist/config.type.d.ts:1476 | xychart showLegend for named plots. | resolved |
| legend.position | mermaid | unknown (none, conflict) | partial | dts-path | mermaid/dist/config.type.d.ts:1353 | Pie only (top, bottom, left, right, center). The xychart legend has no position option. | resolved |
| tooltip.show | mermaid | unknown (none, conflict) | none | probe-review | probe /tooltip/, 12 hits, undefined | No hover tooltip with values on charts. Hits are click tooltips on flowchart, class and agentflow nodes. | resolved |
| tooltip.shared | mermaid | unknown (none, conflict) | none | probe-review | probe /shared/, 7 hits, undefined | No chart tooltip. Hits are router internals. | resolved |
| tooltip.fields | mermaid | unknown (none, conflict) | none | probe-review | probe /fields/, 5 hits, undefined | No chart tooltip. Hits are parser field interfaces. | resolved |
| tooltip.custom | mermaid | unknown (none, conflict) | none | probe-review | probe /content/, 15 hits, undefined | No chart tooltip. Hits are text content fields. | resolved |
| tooltip.position | mermaid | unknown (none, conflict) | none | probe-review | probe /position/, 57 hits, undefined | No chart tooltip. Hits are label, legend and axis positions. Hits not read one by one. | resolved |
| tooltip.touch | mermaid | none (dts-absence) | none | probe-review | probe /touch/, 4 hits, all | Hits are layout-router names (routeTouches). Charts have no tooltip. | evidence replaced |
| annotation.text | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:98; probe /annotation/, 16 hits, undefined | XYChartData has axes, title and plots only. Hits are class-diagram and Wardley-map annotations. | resolved |
| annotation.label.position | mermaid | unknown (none, conflict) | none | probe-review | probe /labelPosition/, 5 hits, undefined | No chart annotations. Hits are edge label helpers. | resolved |
| annotation.style | mermaid | unknown (none, conflict) | none | probe-review | probe /dash/, 3 hits, undefined | No chart annotations. Hits are a use-case token and Wardley-map links. | resolved |
| label.collision | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/config.type.d.ts:1444; probe /overlap/, 13 hits, undefined | showDataLabel has no overlap handling option. Hits are sequence and layout overlap helpers. | resolved |
| interaction.select | mermaid | unknown (none, conflict) | none | probe-review | probe /select/, 14 hits, undefined | No selection on charts. Hits are CSS class selectors. | resolved |
| interaction.pan | mermaid | unknown (none, conflict) | none | probe-review | probe /pan/, 61 hits, undefined | No pan. Hits are substrings (participants, tspan). Hits not read one by one. | resolved |
| interaction.sync | mermaid | unknown (none, conflict) | none | probe-review | probe /sync/, 2 hits, undefined | Hits are icon loader types (Async, Sync). | resolved |
| animation.enabled | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/config.type.d.ts:1444; probe /animation/, 12 hits, undefined | No animation option on xychart, pie or the other chart diagrams. Hits are flowchart edge animation. | resolved |
| animation.duration | mermaid | unknown (none, conflict) | none | probe-review | probe /duration/, 7 hits, undefined | Hits are flowchart stepDuration, gantt task durations and a profiler. | resolved |
| animation.update | mermaid | unknown (none, conflict) | none | probe-review | probe /update/, 48 hits, undefined | A chart is re-rendered from text; no transition. Hits are config and database update functions. Hits not read one by one. | resolved |
| animation.frames | mermaid | none (dts-absence) | none | probe-review | probe /frames/, 2 hits, all | Both hits are layout helpers (group frames). | evidence replaced |
| layout.aspect | mermaid | unknown (none, conflict) | none | probe-review | probe /aspectRatio/, 3 hits, undefined | Hits are image aspect ratios and a layout score. | resolved |
| layout.breakpoints | mermaid | unknown (none, conflict) | none | probe-review | probe /rules/, 3 hits, undefined | Hits are comments and railroad grammar rules. | resolved |
| layout.polar.coords | mermaid | unknown (none, conflict) | none | probe-review | probe /coordinate/, 23 hits, undefined | Hits are Wardley-map and layout coordinates. xychart chartOrientation only swaps the axes. | resolved |
| framework.react | mermaid | unknown (manual, unverified) | manual | dts-mechanism | mermaid/dist/mermaidAPI.d.ts:82 | No official wrapper (no @mermaid-js/react on npm, checked 2026-11-28). Call mermaid.render() in an effect. | resolved |
| framework.vue | mermaid | unknown (manual, unverified) | manual | dts-mechanism | mermaid/dist/mermaidAPI.d.ts:82 | No official wrapper (no @mermaid-js/vue on npm, checked 2026-11-28). Call mermaid.render() on mount. | resolved |
| framework.svelte | mermaid | unknown (manual, unverified) | manual | dts-mechanism | mermaid/dist/mermaidAPI.d.ts:82 | No official wrapper (no @mermaid-js/svelte on npm, checked 2026-11-28). Call mermaid.render() on mount. | resolved |
| framework.angular | mermaid | unknown (manual, unverified) | manual | dts-mechanism | mermaid/dist/mermaidAPI.d.ts:82 | No official wrapper (no @mermaid-js/angular on npm, checked 2026-11-28). Call mermaid.render() in a lifecycle hook. | resolved |
| framework.mcp | mermaid | unknown (plugin, unverified) | plugin | npm | npm:mermaid-mcp-server | Community package, not from the Mermaid team; @mermaid-js/mermaid-mcp-server does not exist on npm (checked 2026-11-28). | resolved |
| format.number | mermaid | unknown (none, conflict) | partial | dts-path | mermaid/dist/config.type.d.ts:2123 | Sankey values only (prefix, suffix). No number format on xychart or pie. | resolved |
| format.compact | mermaid | unknown (none, conflict) | none | probe-review | probe /compact/, 11 hits, undefined | Hits are gantt displayMode compact and compact layout modes, not number abbreviation. | resolved |
| format.rtl | mermaid | unknown (none, conflict) | none | probe-review | probe /rtl/, 34 hits, undefined | Hits are substrings (startLoc, startLine). Hits not read one by one. | resolved |
| format.units | mermaid | none (dts-absence) | none | probe-review | probe /bytes/, 11 hits, all | Hits are router memory counters (estimatedBytes). | evidence replaced |
| export.pdf | mermaid | none (dts-absence) | plugin | npm | npm:@mermaid-js/mermaid-cli | The official CLI (mmdc) writes PDF as well as PNG and SVG. Scored like Highcharts, whose PDF export is also outside the core. | status changed |
| extend.custom.mark | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:48; probe /custom/, 3 hits, undefined | No custom plot type for xychart. Hits are gitGraph and icon options. | resolved |
| extend.escape | mermaid | none (dts-absence) | none | probe-review | probe /ctx/, 6 hits, all | Hits are diagnostic context parameters. | evidence replaced |
| spec.declarative.json | mermaid | none (dts-absence) | none | probe-review | probe /json/, 22 hits, sample | Hits are JSON tokens of the use-case diagram grammar. Charts are written as text. Hits not read one by one. | evidence replaced |
| spec.imperative | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/mermaidAPI.d.ts:82; probe /new/, 18 hits, undefined | Text DSL only; the API renders a string. Hits are parser instances and substrings. | resolved |
| spec.update | mermaid | unknown (none, conflict) | none | probe-review | mermaid/dist/mermaidAPI.d.ts:82; probe /update/, 48 hits, undefined | No chart instance to update; calling render() again redraws from text. Hits are config and database setters. Hits not read one by one. | resolved |
| validate.repair | mermaid | unknown (none, conflict) | none | probe-review | probe /repair/, 2 hits, undefined | Hits are substrings (Pair). | resolved |
| validate.codes | mermaid | unknown (none, conflict) | none | probe-review | probe /code/, 11 hits, undefined | Hits are DiagramCode, hex-colour and SVG code helpers. Parse errors carry no documented codes. | resolved |
| validate.unknown.keys | mermaid | unknown (none, conflict) | none | probe-review | probe /unknown/, 2 hits, undefined | Hits are UnknownDiagramError (unknown diagram type) and a fallback icon; nothing reports unknown config keys. | resolved |
| validate.agentdocs | mermaid | none (dts-absence) | none | dts-absence | probe: no match | No llms.txt at mermaid.js.org (HTTP 404, fetched 2026-11-28). | note only |
| type.map.tiles | g2 | unknown (none, conflict) | none | probe-review | probe /tile/, 10 hits, all | Hits are the quantile scale (substring tile). | resolved |
| data.columns | g2 | unknown (none, conflict) | none | probe-review | probe /columns/, 4 hits, all | Hits are an internal helper and a comment. Data is an array of records. | resolved |
| data.timezone | g2 | unknown (native, unverified) | partial | dts-grep | @antv/scale/lib/types.d.ts:151 | A utc flag on the time scale, declared in the @antv/scale dependency. No named time zones. | resolved |
| mark.pattern | g2 | unknown (native, unverified) | unknown | unverified | — | Not decided: no pattern identifier in the @antv/g2 5.4.8 types or lib. Pattern fills would come from the @antv/g renderer, which was not verified. | still unknown |
| scale.symlog | g2 | unknown (native, unverified) | none | dts-absence | probe: no match | No symlog identifier in the @antv/g2 5.4.8 types or lib; the assessed native had no match. | resolved |
| axis.ticks.autoskip | g2 | unknown (native, unverified) | native | dts-grep | @antv/g2/lib/component/axis.js:162 | Axis style options labelAutoHide and labelAutoRotate, read in lib/component/axis.js (not declared in the types). | resolved |
| axis.ticks.wrap | g2 | unknown (native, unverified) | native | dts-grep | @antv/g2/lib/component/axis.js:162 | Axis style options labelAutoEllipsis and labelAutoWrap, read in lib/component/axis.js (not declared in the types). | resolved |
| tooltip.touch | g2 | unknown (native, unverified) | unknown | unverified | — | Not decided: touch appears only in a slider comment in @antv/g2 5.4.8. Pointer handling is in the @antv/g renderer and was not verified. | still unknown |
| a11y.patterns | g2 | unknown (native, unverified) | unknown | unverified | — | Not decided: no pattern identifier in the @antv/g2 5.4.8 types or lib. Pattern fills would come from the @antv/g renderer, which was not verified. | still unknown |
| render.pixelratio | g2 | unknown (native, unverified) | unknown | unverified | — | Not decided: devicePixelRatio does not appear in @antv/g2 5.4.8. The canvas is created by @antv/g-canvas, which was not verified. | still unknown |
| framework.react | g2 | manual (dts-mechanism) | plugin | npm | npm:@ant-design/plots | Ant Design Charts React components, which depend on @antv/g2 (checked on npm 2026-11-28). | status changed |
| format.locale | g2 | unknown (native, unverified) | none | dts-absence | probe: no match | No locale identifier in the @antv/g2 5.4.8 types; lib uses only localeCompare for sorting. The assessed native had no match. | resolved |
| export.png | g2 | unknown (native, unverified) | unknown | unverified | — | Not decided: no export method in @antv/g2 5.4.8 (toDataURL appears only inside the heatmap shape). A PNG can be read from the underlying canvas, which was not scored. | still unknown |
| export.csv | g2 | unknown (none, conflict) | none | probe-review | probe /csv/, 2 hits, all | Both hits are the fetch data format (json or csv), which is input, not export. | resolved |
| spec.textdsl | g2 | unknown (none, conflict) | none | probe-review | probe /dsl/, 2 hits, all | Hits are a venn layout helper (substring). | resolved |
| validate.codes | g2 | unknown (none, conflict) | none | probe-review | probe /code/, 68 hits, sample | Hits are encode specs. Hits not read one by one. | resolved |
| validate.unknown.keys | g2 | unknown (none, conflict) | none | probe-review | probe /unknown/, 4 hits, all | Hits are the unknown value option of scales and data transforms. | resolved |
| validate.agentdocs | g2 | none (dts-absence) | native | doc-cited | https://g2.antv.antgroup.com/llms.txt | g2.antv.antgroup.com publishes llms.txt, in Chinese (fetched 2026-11-28). | status changed |

# Pass 2, 2026-12-03: name-matched source pointers

Every name-matched (`dts-grep`) pointer in the 20 other libraries was graded and then read against the installed release: 1328 pointers in 1327 cells. The per-pointer log, with the old and new pointer for each, is `pointer-review-2026-12-03.tsv`.

| | Count |
|---|---|
| Pointers checked | 1328 |
| Failed the structure check before the pass (file-only 336, internal file 161, re-export 74, mention 56, comment 42, import line 40, not a type file 34, private 4) | 747 |
| Declared the name before the pass (not yet read for meaning) | 581 |
| Kept: the cited line shows the feature | 220 |
| Replaced by a path resolved with the TypeScript checker (now `dts-path`) | 980 |
| Replaced by another declaring line (still `dts-grep`) | 33 |
| Replaced by a page on the library's own docs site (now `doc-cited`) | 61 |
| Dropped to no-source | 0 |
| No line or page shows it: pointer removed | 34 |
| Cells set to unknown as a result | 32 |
| Cells whose verification rose from `dts-grep` (weak) to `dts-path` (strong) | 831 |
| Type paths that resolve but only support the claim indirectly: `dts-indirect` (weak) | 29 |
| `dts-grep` cells, before → after | 1161 → 208 |
| File-only name-matched pointers, before → after | 336 → 0 |
| Unknown rival cells, before → after | 14 → 46 |

By library:

| Library | Pointers | Kept | Type path | Line | Docs page | Unknown |
|---|---|---|---|---|---|---|
| Chart.js | 66 | 20 | 45 | 0 | 1 | 0 |
| Recharts | 16 | 0 | 13 | 0 | 0 | 3 |
| Apache ECharts | 36 | 2 | 33 | 0 | 1 | 0 |
| Highcharts | 46 | 1 | 43 | 0 | 1 | 1 |
| Plotly.js | 21 | 8 | 10 | 2 | 1 | 0 |
| Nivo | 50 | 0 | 47 | 2 | 0 | 1 |
| Victory | 17 | 1 | 14 | 1 | 1 | 0 |
| visx | 36 | 3 | 33 | 0 | 0 | 0 |
| ApexCharts | 18 | 8 | 9 | 0 | 0 | 1 |
| Tremor (npm) | 9 | 3 | 1 | 0 | 5 | 0 |
| Observable Plot | 147 | 45 | 99 | 0 | 0 | 3 |
| Vega-Lite | 121 | 5 | 95 | 17 | 0 | 4 |
| AG Charts | 118 | 10 | 92 | 2 | 5 | 9 |
| amCharts 5 | 141 | 0 | 139 | 0 | 0 | 2 |
| Google Charts | 83 | 29 | 48 | 0 | 5 | 1 |
| uPlot | 33 | 7 | 25 | 0 | 1 | 0 |
| TradingView Lightweight Charts | 80 | 22 | 54 | 0 | 3 | 1 |
| MUI X Charts | 80 | 0 | 72 | 0 | 4 | 4 |
| Mermaid (chart-ish diagrams only) | 34 | 13 | 17 | 0 | 2 | 2 |
| AntV G2 | 176 | 43 | 91 | 9 | 31 | 2 |

## Status changes in pass 2

Made by hand, each from a declaration or a docs page read on 2026-12-03:

| Feature | Library | Was | Now | Source | Note |
|---|---|---|---|---|---|
| interaction.click | mermaid | native | partial | mermaid/dist/diagrams/gantt/ganttDb.d.ts:34 | Gantt tasks only, among the chart-like diagrams: a click directive calls a function (setClickEvent) or opens a link (setLink). Pie, xychart, sankey, quadrant, timeline, venn and journey have no click handling. Flowchart, class and agentflow diagrams also have it, but they are not charts. Was recorded as native with a pointer into a theme file. |
| type.pie.semi | agcharts | native | partial | ag-charts-types/dist/types/src/series/polar/pieOptions.d.ts:75 | Rotation only: pie and donut series declare no start, end or sweep angle (those exist only on the angle axes), so a pie can be rotated but not limited to a partial arc. Scored like Google Charts and Plotly. Was native on sectorSpacing, which does not show it. |
| data.timezone | lightweight | native | none | https://tradingview.github.io/lightweight-charts/docs/time-zones | The library's own Time zones page says it does not natively support time zones; timestamps have to be shifted before they are passed in (fetched 2026-12-03). Was native on a name match. |
| axis.ticks.wrap | muix | native | partial | https://mui.com/x/react-charts/axis/ | The axis docs show only line breaks inserted by the axis valueFormatter; no wrap or truncate option is declared. Scored like Chart.js. Was native on tickLabelStyle (reviewer's read of the page, 2026-12-03). |
| theme.background | muix | native | manual | https://mui.com/x/react-charts/styling/ | Styling docs, "Drawing area background": add your own SVG rect before the plots, which is only possible when composing a chart with ChartsContainer (fetched 2026-12-03). Was native on a name match. |

## Cells set to unknown in pass 2 (32)

The cell's only source was a name match, and neither the types of the recorded release nor the library's docs show the feature. The earlier status is kept in `assessed`.

| Feature | Library | Was | What was checked |
|---|---|---|---|
| type.network | agcharts | native | Not decided: no line in the 14.3.0 types; the docs could not be checked for it (pointer review, 2026-12-03). There is no network series type in 14.3.0; networkOptions.d.ts only declares AgNetworkSeriesTreeLayout, a tree layout mixed into the organization series. Searched network, force, graph, nodes, links in ag-charts-types and read the AgStandaloneSeriesOptions union (organization, pyramid, treemap, sunburst, sankey, chord). No docs page was found for a network series. |
| type.regression | agcharts | native | Not decided: no line in the 14.3.0 types; the docs could not be checked for it (pointer review, 2026-12-03). No trend or regression line option exists in the public types; the only hits are the user-drawn 'line' annotation and fibonacci-retracement-trend-based. Searched trend, regression, bestFit, trendline in ag-charts-types; no docs page for it was found. |
| type.finance.indicators | agcharts | native | Not decided: no line in the 14.3.0 types and no docs page shows this (pointer review, 2026-12-03). No technical indicator option (SMA, EMA, MACD, RSI, Bollinger, moving average, indicator) is declared in ag-charts-types, and the financial-charts-configuration docs page does not mention any; the financial toolbar offers chart type selection and drawing annotations only. |
| mark.glow | recharts | partial | Not decided: no line in the 3.11.2 types; the docs could not be checked for it (pointer review, 2026-12-03). No filter/shadow/glow declaration in recharts/types (searched filter, shadow, glow, feGauss outside state/); Line.filter resolves only to the generic SVG attribute in @types/react. recharts.github.io api index and guide pages (customize, patterns, theming list) have no filter or drop-shadow text. |
| mark.zindex | agcharts | partial | Not decided: no line in the 14.3.0 types; the docs could not be checked for it (pointer review, 2026-12-03). No zIndex or draw-order option in the public types (searched zIndex, z-index, order, front, layer, bringToFront in ag-charts-types). The only related member is AgMultiSeriesHighlightOptions.bringToFront (series/seriesOptions.d.ts:14), which only raises a series while highlighted. Docs not searched beyond the legend and accessibility pages. |
| axis.title.position | agcharts | native | Not decided: no line in the 14.3.0 types and no docs page shows this (pointer review, 2026-12-03). Nothing in the types positions or aligns the title along the axis: AgAxisCaptionOptions has spacing (gap from the axis), AgCartesianAxisCaptionOptions.orientation rotates it, and AgCartesianAxisCrossAt.titlePlacement only chooses crossing point vs edge. Read chart/axisOptions.d.ts and chart/cartesianOptions.d.ts in full; no title align/position/anchor member. |
| axis.crosshair.label | g2 | native | Not decided: no line in the 5.4.8 types and no docs page shows this (pointer review, 2026-12-03). Searched crosshairs, crosshairsX, label in spec/interaction.d.ts (TooltipInteraction) and the docs tooltip page: crosshair lines are documented but no axis value label following the cursor. |
| axis.offset | nivo | native | Not decided: no line in the 0.99.0 types and no docs page shows this (pointer review, 2026-12-03). Searched offset\|tickPadding\|position in @nivo/axes types (AxisProps, Axis component), @nivo/line props and the nivo.rocks axes guide: only legendOffset (title offset) and tickPadding (tick label gap) exist; axis position is fixed by axisTop/Right/Bottom/Left and nothing offsets the axis or makes it cross at zero |
| axis.offset | amcharts | partial | Not decided: no line in the 5.24.1 types and no docs page shows this (pointer review, 2026-12-03). No axis-crossing or axis-offset option found: grepped offset, cross, zero, crossAt, axisAtZero in charts/xy/axes/*.d.ts (only tooltipIntervalOffset, syncZeros, treatZeroAs; renderers have opposite and inside) and read the docs page charts/xy-chart/axes (Axis position section covers opposite only). |
| axis.offset | g2 | native | Not decided: no line in the 5.4.8 types and no docs page shows this (pointer review, 2026-12-03). Searched offset, position, cross, zero in spec/component.d.ts (AxisComponent) and the docs axis page: only title/label offsets and side position, nothing for crossing at zero or offsetting the axis. |
| tooltip.position | googlecharts | native | Not decided: no line in the 0.0.75 types and no docs page shows this (pointer review, 2026-12-03). No tooltip placement or follow-cursor option exists. Searched index.d.ts for position, follow, anchor (only legend, axis-title and text positions) and ChartTooltip members (isHtml, showColorCode, textStyle, trigger, ignoreBounds); read the linechart and customizing_tooltip_content doc pages, which say tooltips are always attached to the mark; the cited line was ChartCrosshair.trigger |
| tooltip.touch | recharts | native | Not decided: no line in the 3.11.2 types; the docs could not be checked for it (pointer review, 2026-12-03). Searched touch in recharts/types (outside state/): only user event handlers (onTouchStart/Move/End), TouchPointer types and a throttledEvents default comment listing touchmove; Tooltip.trigger is 'hover' |
| tooltip.touch | muix | native | Not decided: no line in the 9.18.1 types and no docs page shows this (pointer review, 2026-12-03). Searched touch\|pointer\|tap in @mui/x-charts and -pro .d.ts and the tooltip docs page: only the non-exported MousePosition.pointerType ('mouse' |
| label.collision | plot | native | Not decided: no line in the 0.6.19 types; the docs could not be checked for it (pointer review, 2026-12-03). no label collision option in 0.6.19: dodgeX/dodgeY position dots by radius and textOverflow clips one label; searched dodge, occlusion, overlap, textOverflow in src/**/*.d.ts; docs site not readable (bot checkpoint) |
| interaction.click | vegalite | native | Not decided: no line in the 6.5.0 types and no docs page shows this (pointer review, 2026-12-03). The click callback is the Vega View API (addEventListener), which is not in the vega-lite package: no match for addEventListener in build/*.d.ts or the schema, and the Vega-Lite docs pages usage/embed.html, docs/parameter.html and ecosystem.html do not show it. Vega-Lite itself only declares click-driven selections (PointSelectionConfig.on). |
| interaction.drilldown | agcharts | native | Not decided: no line in the 14.3.0 types and no docs page shows this (pointer review, 2026-12-03). No drilldown option or event is declared for treemap or sunburst (searched drill, navigat, zoomToNode, expand, collapse in ag-charts-types; only the navigator, keyboard navigation and the organization series expander match), and the treemap-series docs page describes only click listeners and highlighting. |
| interaction.events.range | vegalite | native | Not decided: no line in the 6.5.0 types and no docs page shows this (pointer review, 2026-12-03). The range-change callback is the Vega View API (addSignalListener), which is not in the vega-lite package: no match for addSignalListener in build/*.d.ts or the schema, and the Vega-Lite docs pages usage/embed.html, docs/parameter.html and ecosystem.html do not show it. |
| interaction.legend.hover | muix | native | Not decided: no line in the 9.18.1 types and no docs page shows this (pointer review, 2026-12-03). Searched highlight\|hover\|onMouseEnter in @mui/x-charts/ChartsLegend/*.d.ts and the legend and highlighting docs pages: the legend declares onItemClick and toggleVisibilityOnClick only; nothing links legend hover to series highlight |
| animation.reducedmotion | highcharts | native | Not decided: no line in the 13.1.1 types and no docs page shows this (pointer review, 2026-12-03). Nothing in the 13.1.1 package reads prefers-reduced-motion: no match for reduced-motion, prefers- or matchMedia in highcharts.d.ts, modules/*.d.ts, highcharts.src.js, es-modules or css, and the accessibility docs pages do not mention it. |
| theme.presets | vegalite | native | Not decided: no line in the 6.5.0 types and no docs page shows this (pointer review, 2026-12-03). Named themes come from the separate vega-themes package, not Vega-Lite. The word theme does not occur in build/*.d.ts, build/spec/*.d.ts or the schema; docs/config.html and ecosystem.html do not mention vega-themes. |
| theme.presets | lightweight | native | Not decided: no line in the 5.3.0 types and no docs page shows this (pointer review, 2026-12-03). No named theme presets exist: a case-insensitive search of typings.d.ts for theme, preset and dark has no hits, and the docs landing page mentions none; only layout.background / textColor colours can be set by hand. |
| a11y.alt | agcharts | native | Not decided: no line in the 14.3.0 types and no docs page shows this (pointer review, 2026-12-03). No accessible-name or alt-text option for the chart in the public types (searched accessib, aria, alt, description, screen reader; only ImageSegment.alt for inline label images and ToolbarButton ariaLabel), and the accessibility docs page names no such option. |
| a11y.description.long | vegalite | native | Not decided: no line in the 6.5.0 types and no docs page shows this (pointer review, 2026-12-03). Nothing in Vega-Lite links a long description through aria-describedby; the description properties in the schema only set aria-label. No match for describedby in build/*.d.ts, build/spec/*.d.ts or the schema, nor in docs/config.html and docs/mark.html. |
| a11y.contrast | muix | native | Not decided: no line in the 9.18.1 types and no docs page shows this (pointer review, 2026-12-03). Searched contrast\|blind\|accessib in @mui/x-charts/colorPalettes/*.d.ts and the styling and accessibility docs pages: palettes such as mangoFusionPalette are exported but none is declared or documented as high-contrast or colour-blind safe |
| a11y.role | apexcharts | native | Not decided: no line in the 8.9.2 types and no docs page shows this (pointer review, 2026-12-03). Searched role, aria in apexcharts/types/apexcharts.d.ts: only ApexChart.accessibility (enabled, description, announcements, keyboard) and aria-live/aria-label locale strings; apexcharts.com/docs/accessibility documents tabindex, ARIA description and live-region announcements but no role attribute. ApexChart.accessibility is the closest declaration if the maintainer accepts it. |
| a11y.role | plot | native | Not decided: no line in the 0.6.19 types; the docs could not be checked for it (pointer review, 2026-12-03). searched role and aria in src/**/*.d.ts (only ariaLabel, ariaDescription, ariaHidden options) and the word role in dist/plot.umd.js (0 matches); nothing declares or sets an ARIA role; docs site not readable (bot checkpoint) |
| a11y.role | agcharts | native | Not decided: no line in the 14.3.0 types and no docs page shows this (pointer review, 2026-12-03). No ARIA role declaration in the public types (searched role, aria in ag-charts-types), and the accessibility docs page names no roles or ARIA attributes beyond keyboard.tabIndex on the chart canvas. |
| a11y.role | muix | native | Not decided: no line in the 9.18.1 types and no docs page shows this (pointer review, 2026-12-03). Searched \brole\b and aria across all @mui/x-charts and -pro .d.ts (excluding useAxisTicksProps and locales) and the accessibility docs page: the only role member is on pro toolbar base slot props; no chart-level role option or documented role, only title/desc props |
| render.pixelratio | plot | partial | Not decided: no line in the 0.6.19 types; the docs could not be checked for it (pointer review, 2026-12-03). no pixel-ratio option or type exists: searched devicePixelRatio, pixelRatio, svg in src/**/*.d.ts (only RasterOptions.pixelSize, unrelated); the bundle reads window.devicePixelRatio once, internally, for a half-pixel crisp-edge offset; output is SVG (see render.svg); docs site not readable (bot checkpoint) |
| render.pixelratio | mermaid | partial | Not decided: no line in the 12.4.0 types; the docs could not be checked for it (pointer review, 2026-12-03). No devicePixelRatio or resolution option in config.type.d.ts, mermaid.d.ts or mermaidAPI.d.ts (searched pixelRatio, devicePixel, dpr, resolution, scale; documentation not checked); output is SVG only (RenderResult.svg), which does not itself show DPR handling. |
| format.rtl | recharts | native | Not decided: no line in the 3.11.2 types; the docs could not be checked for it (pointer review, 2026-12-03). Searched rtl, direction in recharts/types: only Text.d.ts comments saying textAnchor/verticalAnchor do not affect RTL, and Tooltip.reverseDirection (overflow flipping). recharts.github.io api and guide pages have no rtl or right-to-left text. XAxis.reversed mirrors an axis but is not declared as RTL support. |
| extend.plugins | amcharts | native | Not decided: no line in the 5.24.1 types and no docs page shows this (pointer review, 2026-12-03). amCharts ships plugin modules (exporting, sliceGrouper, colorPicker, json) but no plugin registration or lifecycle-hook API. Grepped plugin and register in .internal/**/*.d.ts: only class doc comments, stock registerClass (serialization class map), map registerProjection and the Root registry; docs concepts/plugins answers 404. |

## Status questions raised and not acted on (16)

The reviewers were told not to change a status. Where one thought a status was wrong and the pointer still showed something, the question is recorded here and the status is unchanged. Each needs a person to decide.

| Feature | Library | Status | Question |
|---|---|---|---|
| a11y.auto.description | agcharts | native | Page says the chart generates announcements for screen readers for the focused item, but describes no generated summary of the data, so native may be generous. |
| format.locale | agcharts | native | AgLocaleOptions only carries UI text (localeText, getLocaleText), not number or date separators or month names, so native looks generous. |
| data.csv | amcharts | plugin | CSVParser is exported from the core index.d.ts (am5.CSVParser), not from a plugin module. |
| layout.breakpoints | chartjs | native | The cell's own note says only an onResize callback exists; there are no declarative breakpoint rules, which reads as partial or manual rather than native. |
| type.arc-diagram | g2 | manual | The registry declares a built-in 'data.arc' layout transform (index.d.ts), which is the arc diagram layout, so this may be more than manual. |
| type.venn | g2 | manual | The registry declares a built-in 'data.venn' transform (index.d.ts) and DataTransformTypes includes 'venn', so venn layout is built in rather than only reachable through register(). |
| theme.dark | lightweight | native | There is no dark theme or auto light/dark option; a dark look is made by setting layout.background and textColor by hand. |
| axis.bands | muix | native | Only reference lines are declared (no band or area component); the cell note itself says bands need custom composition, so native looks overstated. |
| label.pie | muix | native | arcLabel draws labels inside the arcs only (the cell note says so); no outside labels or leader lines are declared, so native looks overstated. |
| interaction.legend.hover | nivo | native | Legends only declare an onMouseEnter callback and hover effects on the legend item itself; highlighting the series has to be wired by the developer, so native looks overstated. |
| tooltip.custom | plot | native | the tip mark renders SVG text only; arbitrary markup needs a custom render function, which is the escape hatch (manual) |
| layout.legend.space | plot | native | the axisX/axisY doc comments say default axis margins are not affected by tick labels, and the legend is a separate element, so nothing auto-fits |
| mark.gradient | recharts | partial | The note says there is no preset, but 3.11 exports built-in `gradients` (fadeDown etc.) used through linearGradient(), which may make this native. |
| mark.pattern | recharts | partial | The note says there is no preset, but 3.11 exports built-in `patterns` (diagonal, dots etc.) used through pattern(), which may make this native. |
| theme.tokens | recharts | partial | 3.11 ships RechartsTheme (typography, palette, label, axis tokens) with RechartsThemeProvider and light/dark/auto themes, so this looks native rather than partial. |
| legend.scroll | vegalite | native | Vega-Lite legends do not paginate or scroll; symbolLimit truncates the entries and columns only wraps them. |

# Pass 3, 2026-12-07: escape-hatch pointers and loosely related type paths

An outside sample of 20 pass-2 pointers found 4 that did not show the feature: an escape hatch cited for a framework row and a tooltip row, and two type paths that resolve but are not the feature. This pass went through those two classes. The per-cell log is `pointer-review-2026-12-07.tsv`.

## Escape-hatch (`dts-mechanism`) pointers from pass 2

The question for each: is this escape hatch how you would build the feature? A custom mark registered for a lollipop, yes. A custom series cited for React, no.

| Library | Pointers | Kept | Re-pointed | No-source | Unknown |
|---|---|---|---|---|---|
| TradingView Lightweight Charts | 13 | 3 | 10 | 0 | 0 |
| Observable Plot | 42 | 24 | 18 | 0 | 0 |
| AntV G2 | 32 | 23 | 9 | 0 | 0 |
| **Total** | **87** | **50** | **37** | **0** | **0** |

A re-pointed cell keeps its status (manual) and now cites the API you would actually use: the function you call on mount for a framework row, the formatter callback for a number-format row, the built-in mark a recipe is made of. Because that API supports the claim without naming the feature, the cell is `dts-indirect` (weak) with a note, not `dts-mechanism`.

The same rows in the other libraries had the same fault (a drawing hook cited for a framework, a number format or a palette), so 34 more cells were re-pointed the same way: uPlot 6, Chart.js 3, ECharts 2, Nivo 1, Victory 4, MUI X 1, Recharts 5, visx 4, Plotly 2, amCharts 4, Vega-Lite 2.

## Type paths that resolve but do not name the feature

Starting from every path that three or more features share within one library (73 paths, 294 cells), and the two-feature paths added in pass 2 (61 paths): 44 cells were downgraded from `dts-path` (strong) to `dts-indirect` (weak) with a note, and 6 were re-pointed to the member that does show the feature. The largest group is a chart component cited for server rendering, hydration, SVG export or updates in the React libraries: true of any React component, but not something the types name.

## Status changes in pass 3

| Feature | Library | Was | Now | Note |
|---|---|---|---|---|
| data.timezone | echarts | native | partial | UTC or local only: no named or explicit time zone option in the types. Scored like Nivo, G2 and Google Charts; was native. |
| data.timezone | visx | native | partial | UTC or local only: no named or explicit time zone option in the types. Scored like Nivo, G2 and Google Charts; was native. |
| data.timezone | apexcharts | native | partial | UTC or local only: no named or explicit time zone option in the types. Scored like Nivo, G2 and Google Charts; was native. |
| data.timezone | plot | native | partial | utc vs time scales. UTC or local only: no named or explicit time zone option in the types. Scored like Nivo, G2 and Google Charts; was native. |
| data.timezone | vegalite | native | partial | timeUnit utc*, scale type utc. UTC or local only: no named or explicit time zone option in the types. Scored like Nivo, G2 and Google Charts; was native. |
| data.timezone | agcharts | native | partial | UTC or local only: no named or explicit time zone option in the types. Scored like Nivo, G2 and Google Charts; was native. |
| interaction.keyboard | victory | native | partial | Elements can be given a tabIndex so Tab reaches them; there is no keyboard navigation between data points. Was native. |
| interaction.keyboard | nivo | native | partial | isFocusable / role props on some charts. isFocusable makes points reachable by Tab on some charts; no keyboard handlers or arrow-key navigation are declared. Was native. |
| a11y.keyboard | nivo | native | partial | isFocusable makes points reachable by Tab on some charts; no arrow-key traversal is declared. Was native. |
| interaction.keyboard | echarts | native | unknown | Not decided: was native on aria.enabled, which describes the chart for screen readers and says nothing about keyboard focus; no keyboard option is declared in echarts 6.1.0 types. The docs were not checked. |

Row rules used. Time zone handling: native needs a named or explicit time zone option; a UTC switch alone is partial. Keyboard navigation: native needs keyboard navigation between data points; elements that can merely be made focusable are partial. amCharts stays native on both keyboard rows and now cites `focusableGroup`, whose doc comment describes arrow-key movement within a group.

## Not reviewed in pass 3

- 368 cells are still `dts-mechanism`. 50 were reviewed and kept here. The rest, in the 17 libraries outside this pass's scope, were only checked on the framework, number-format and palette rows; an annotation, tooltip or chart-type row citing that library's escape hatch was not re-read.
- Type paths used by one feature only were not re-read. The checker proves the member exists; whether a single-use path is the feature rests on the pass-2 review and its samples.
