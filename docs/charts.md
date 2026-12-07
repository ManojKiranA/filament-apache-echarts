---
layout: page
title: Supported charts
permalink: /charts.html
---

The bundled build is kept small, so only these are included.

**Charts:** line, bar, pie, scatter, effectScatter, radar, gauge, funnel, heatmap, treemap, sunburst, sankey,
candlestick, boxplot, graph, tree, chord, lines, map, parallel, pictorialBar and themeRiver.

**Components:** aria, axisPointer, brush, calendar, dataZoom, dataset, geo, graphic, grid, legend, markArea, markLine,
markPoint, matrix, parallel, polar, radar, singleAxis, timeline, title, toolbox, tooltip, transform and visualMap.

**Features:** label layout and universal transition.

**Renderers:** canvas and SVG.

## Not included

| ECharts feature | Why |
|---|---|
| `custom` series | They are written as JavaScript render functions, which cannot be sent as JSON. |
| ECharts-GL (3D charts) | A separate package. |
| `thumbnail` component | Not needed by the supported charts. |

`map` and `geo` are bundled, but ECharts ships no map data: load a GeoJSON file with `EChart::map()` (see
[Maps and formatters](maps-and-formatters.html)). The bundle is about 1.05 MB (361 KB gzipped).

## Adding more

1. Edit `resources/js/echarts-chart.js`: import the chart or component from `echarts/charts` or `echarts/components`
   and add it to `echarts.use([...])`.
2. Run `npm run build`. This rewrites `resources/dist/components/echarts-chart.js`, which is committed.
3. In your application run `php artisan filament:assets`.
