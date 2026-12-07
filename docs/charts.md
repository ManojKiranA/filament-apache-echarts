---
layout: page
title: Supported charts
permalink: /charts.html
---

The bundled build is kept small, so only these are included.

**Charts:** line, bar, pie, scatter, radar, gauge, funnel, heatmap, treemap, sunburst, sankey, candlestick, boxplot
and graph.

**Components:** aria, calendar, dataZoom, dataset, grid, legend, markLine, markPoint, polar, radar, title, toolbox,
tooltip, transform and visualMap.

**Features:** label layout and universal transition.

**Renderers:** canvas and SVG.

## Adding more

1. Edit `resources/js/echarts-chart.js`: import the chart or component from `echarts/charts` or `echarts/components`
   and add it to `echarts.use([...])`.
2. Run `npm run build`. This rewrites `resources/dist/components/echarts-chart.js`, which is committed.
3. In your application run `php artisan filament:assets`.
