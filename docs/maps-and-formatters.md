---
layout: page
title: Maps and formatters
permalink: /maps-and-formatters.html
---

## Formatters

Options are sent to the browser as JSON, so a JavaScript `formatter` function cannot be part of one. Use the
`Formatter` class instead: it names a formatter, and the browser makes the function. **Only the formatters below
exist; no code from the server is ever evaluated.**

```php
use ManojKiran\FilamentApacheEcharts\Formatter;

[
    'yAxis' => ['type' => 'value', 'axisLabel' => ['formatter' => Formatter::currency('USD', 0)]],
    'tooltip' => ['trigger' => 'axis', 'valueFormatter' => Formatter::compact()],
    'series' => [[
        'type' => 'bar',
        'data' => [1250000, 980000],
        'label' => ['show' => true, 'formatter' => Formatter::compact()],
    ]],
]
```

| Method | Example input | Output |
|---|---|---|
| `Formatter::number(1)` | `1234.56` | `1,234.6` |
| `Formatter::percent(1)` | `25` | `25.0%` |
| `Formatter::percent(0, ratio: true)` | `0.25` | `25%` |
| `Formatter::currency('USD', 2)` | `1250000` | `$1,250,000.00` |
| `Formatter::compact()` | `1250000` | `1.3M` |
| `Formatter::bytes()` | `1536` | `1.5 KB` |
| `Formatter::date('medium', timeZone: 'UTC')` | `1700000000000` | `Nov 14, 2023` |

Numbers, percentages, currencies and dates use the browser's `Intl` support, so they follow the visitor's language.
Pass a locale (for example `'en-IN'`) as the last argument to fix it. `date()` accepts a timestamp in milliseconds or
a date string.

Where they work: anywhere ECharts passes a **single value**: `axisLabel.formatter`, a series' `label.formatter`,
`tooltip.valueFormatter` and a gauge's `detail.formatter`. For a tooltip that lists several series use
`valueFormatter`, not `tooltip.formatter`. ECharts string templates (`'{b}: {c}'`) still work everywhere.

An unknown formatter name is ignored and a warning is written to the browser console.

## Maps

ECharts ships no map data, so a `map` series or the `geo` component needs a GeoJSON file. Give the chart a name and
a URL; the **browser** downloads it once, registers it and then draws the chart.

```php
use ManojKiran\FilamentApacheEcharts\EChart;

EChart::make('regions')
    ->map('regions', asset('maps/regions.json'))
    ->option([
        'tooltip' => [],
        'visualMap' => ['min' => 0, 'max' => 10, 'calculable' => true],
        'series' => [[
            'type' => 'map',
            'map' => 'regions',
            'data' => [['name' => 'North', 'value' => 5], ['name' => 'South', 'value' => 9]],
        ]],
    ]);
```

- The `name` in `map('regions', ...)` is the one used by `'map' => 'regions'` (or `geo.map`). A region's `name` in
  `data` must match `properties.name` in the GeoJSON.
- The URL must be reachable from the browser: the same site, or a server that allows it with CORS. Put the file in
  `public/` or serve it from a route.
- While it loads the chart shows a spinner. If the download fails, the chart still draws what it can and an error
  naming the map and the URL is written to the browser console.
- The same works in the Blade component: `<x-filament-apache-echarts::chart id="regions" :option="$option" :maps="['regions' => asset('maps/regions.json')]" />`.
- **Map data has its own licence.** Check the terms of the data you use (for example Natural Earth is public domain;
  many other sources are not) and any border or naming rules that apply to your audience.
