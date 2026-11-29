# Cells that are still unknown

14 cells in the 20 other libraries, as of 2026-11-28. Each is status=unknown in matrix.json, with the author's claim (if any) in `assessed` and a note saying what was checked. 2 of them are conflicts: a "none" claim whose absence probe still matches something that a reader could not rule out.

To resolve one, read the note, check the release named in `libraries[].version`, then set the status with evidence in matrix.json and run `npm run matrix:verify -- --check` and `node catalog/scripts/matrix-derive.mjs`.

| Row | Library | Assessed | Kind | Probe hit | Note |
|---|---|---|---|---|---|
| type.tree | mermaid | none | conflict | mermaid/dist/config.type.d.ts:373 | Not decided: Mermaid 12.4.0 ships mindmap and treeView diagrams (config.type.d.ts), which are hierarchical, but this matrix scores Mermaid on chart-like diagrams only (README caveat). |
| type.3d | apexcharts | none | conflict | apexcharts/types/apexcharts.d.ts:3412 | Not decided: plotOptions.bar.isFunnel3d exists in apexcharts.d.ts 8.9.2 but what it draws was not checked. No other 3D option found. |
| data.typedarrays | chartjs | native | unverified | — | Not decided: no TypedArray identifier in the chart.js 4.6.2 types, and the data-structures docs page (fetched 2026-11-28) does not mention typed arrays. Whether the parser accepts them was not tested. |
| mark.pattern | g2 | native | unverified | — | Not decided: no pattern identifier in the @antv/g2 5.4.8 types or lib. Pattern fills would come from the @antv/g renderer, which was not verified. |
| axis.show | agcharts | — | unverified | — | Not decided: axis title, line, label and gridLine each have enabled, but no option hiding a whole axis was found in ag-charts-types 14.3.0 axisOptions.d.ts; the docs were not checked. |
| tooltip.touch | g2 | native | unverified | — | Not decided: touch appears only in a slider comment in @antv/g2 5.4.8. Pointer handling is in the @antv/g renderer and was not verified. |
| theme.presets | muix | native | unverified | — | Not decided: charts follow the MUI theme and ship named colour palettes, but no chart-specific named theme preset was found in the @mui/x-charts 9.18.1 types. Whether the MUI theme counts is a scoring call. |
| theme.auto.scheme | muix | partial | unverified | — | Not decided: default styles read (theme.vars \|\| theme) (RadarGrid.types.d.ts), which suggests MUI CSS theme variables work, but following prefers-color-scheme without a re-render was not verified in docs or by rendering. |
| a11y.patterns | g2 | native | unverified | — | Not decided: no pattern identifier in the @antv/g2 5.4.8 types or lib. Pattern fills would come from the @antv/g renderer, which was not verified. |
| render.pixelratio | g2 | native | unverified | — | Not decided: devicePixelRatio does not appear in @antv/g2 5.4.8. The canvas is created by @antv/g-canvas, which was not verified. |
| framework.mcp | vegalite | plugin | unverified | — | Not decided: the assessed mcp-vegalite-server is not on npm, an npm search for vega-lite mcp returned no MCP server, and three likely PyPI names returned 404 (2026-11-28). A GitHub-only community server may exist. |
| export.png | g2 | native | unverified | — | Not decided: no export method in @antv/g2 5.4.8 (toDataURL appears only inside the heatmap shape). A PNG can be read from the underlying canvas, which was not scored. |
| validate.agentdocs | plot | none | unverified | — | Not decided: observablehq.com/plot/llms.txt answered HTTP 429 on 2026-11-28, so the earlier none could not be confirmed. |
| meta.license.attrib | googlecharts | — | unverified | — | Not decided: the Charts terms page and FAQ (fetched 2026-11-28) state no attribution requirement, but the Google APIs Terms of Service they incorporate were not reviewed. |
