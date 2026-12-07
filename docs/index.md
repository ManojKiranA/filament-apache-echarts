---
layout: home
title: Filament Apache ECharts
---

[Apache ECharts](https://echarts.apache.org) charts for **Filament 4 and 5**, built on Alpine and Livewire. Pass a plain
ECharts option array and get a responsive, dark-mode-aware chart that can be updated live from Livewire.

- **Anywhere in Blade:** `EChart::make('id')->option([...])` or the `<x-filament-apache-echarts::chart>` component.
- **Dashboard widget:** extend `EChartWidget` and implement `getOption()`.
- **Live updates:** `updateEchart($id, $option)` from any Livewire component.
- **Dark mode:** charts follow Filament's dark mode.

Requires PHP 8.2+ and Filament `^4.0 || ^5.0`.

## Start here

1. [Installation]({{ '/installation.html' | relative_url }})
2. [Usage]({{ '/usage.html' | relative_url }}): charts, widgets, live updates, the JavaScript hook
3. [Chart examples]({{ '/examples.html' | relative_url }}): an option for every chart type
4. [Maps and formatters]({{ '/maps-and-formatters.html' | relative_url }}): GeoJSON maps and `Formatter`
5. [Supported charts]({{ '/charts.html' | relative_url }}) and how to add more
6. [Development]({{ '/development.html' | relative_url }}): build, test, contribute
7. [Licensing and attribution]({{ '/licensing.html' | relative_url }})

Source and issues: [github.com/ManojKiranA/filament-apache-echarts](https://github.com/ManojKiranA/filament-apache-echarts).

*This is an independent package. It is not affiliated with or endorsed by The Apache Software Foundation or the
Filament project.*
