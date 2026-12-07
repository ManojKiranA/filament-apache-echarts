# Filament Apache ECharts

[![Tests](https://github.com/ManojKiranA/filament-apache-echarts/actions/workflows/tests.yml/badge.svg)](https://github.com/ManojKiranA/filament-apache-echarts/actions/workflows/tests.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Docs](https://img.shields.io/badge/docs-GitHub%20Pages-blue.svg)](https://manojkirana.github.io/filament-apache-echarts/)
![PHP 8.2+](https://img.shields.io/badge/php-8.2%2B-777bb4.svg)
![Filament 4 | 5](https://img.shields.io/badge/filament-4%20%7C%205-f59e0b.svg)

[Apache ECharts](https://echarts.apache.org) charts for **Filament 4 and 5**, built on Alpine. Pass a plain ECharts
option array and get a responsive, dark-mode-aware chart that can be updated live from Livewire.

**Documentation: <https://manojkirana.github.io/filament-apache-echarts/>**

| Where | Class |
|---|---|
| Anywhere in Blade | `EChart::make('id')->option([...])` (is `Htmlable`) or `<x-filament-apache-echarts::chart id="..." :option="$option" />` |
| Dashboard widget | `Widgets\EChartWidget` (implement `getOption()`) |
| Live updates | `Concerns\UpdatesEcharts` (`updateEchart($id, $option)`) |

Requires PHP 8.2+, Filament `^4.0 || ^5.0`.

## Install

The package is not on Packagist yet. Add the GitHub repository to your application's `composer.json`
(or a `path` repository for a local checkout):

```json
{
    "repositories": [
        { "type": "vcs", "url": "https://github.com/ManojKiranA/filament-apache-echarts" }
    ]
}
```

```bash
composer require manojkiran/filament-apache-echarts:@dev
php artisan filament:assets
```

## Usage

```php
use ManojKiran\FilamentApacheEcharts\EChart;

EChart::make('sales')->height('24rem')->option([
    'tooltip' => ['trigger' => 'axis'],
    'xAxis' => ['type' => 'category', 'data' => ['Mon', 'Tue', 'Wed']],
    'yAxis' => ['type' => 'value'],
    'series' => [['type' => 'bar', 'data' => [12, 20, 15]]],
]);
```

Widget:

```php
use ManojKiran\FilamentApacheEcharts\Widgets\EChartWidget;

class SalesChart extends EChartWidget
{
    public function getHeading(): ?string
    {
        return 'Sales';
    }

    protected function getOption(): array
    {
        return [/* ECharts option */];
    }
}
```

Live updates from any Livewire component:

```php
use ManojKiran\FilamentApacheEcharts\Concerns\UpdatesEcharts;

$this->updateEchart('sales', $newOption);           // merge into the chart
$this->updateEchart('sales', $newOption, replace: true);
```

Theme, loading state and click events:

```php
EChart::make('sales')->theme('dark')->loading()->on('click', 'openDay')->option($option);
```

An example option for every chart type is in the [examples](https://manojkirana.github.io/filament-apache-echarts/examples.html).

In the browser, `window.FilamentApacheEcharts.get('sales')` returns the ECharts instance. More in the
[documentation](https://manojkirana.github.io/filament-apache-echarts/).

## Notes

- Options are serialised to JSON, so JavaScript functions are not supported. Use ECharts string templates (`'{b}: {c}'`) or the named `Formatter` class (`Formatter::currency('USD')`, `compact()`, `date()`, ...).
- Maps: `EChart::make('x')->map('name', $geoJsonUrl)` loads a GeoJSON file in the browser. ECharts ships no map data, and the data's own licence is yours to check.
- The bundled build includes line, bar, pie, scatter, effectScatter, radar, gauge, funnel, heatmap, treemap, sunburst, sankey, candlestick, boxplot, graph, tree, chord, lines, map, parallel, pictorialBar and themeRiver charts, with canvas and SVG renderers. Not included: `custom` (needs JavaScript functions) and ECharts-GL. Edit `resources/js/echarts-chart.js` to add more, then run `npm run build`.
- Charts switch to the ECharts dark theme with Filament's dark mode.

## Development

```bash
composer install && npm install
composer test      # Pest + Testbench
composer lint      # Pint
npm run build      # rebuild resources/dist
```

## Credits and attribution

- Charts are drawn by [Apache ECharts](https://echarts.apache.org) (Apache-2.0, © The Apache Software Foundation)
  and its rendering library [ZRender](https://github.com/ecomfe/zrender) (BSD-3-Clause, © Baidu Inc.), both bundled
  in `resources/dist`. Licence texts and notices: [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
- Built for [Filament](https://filamentphp.com), [Livewire](https://livewire.laravel.com) and
  [Alpine.js](https://alpinejs.dev).
- Created and maintained by [Manoj Kiran](https://github.com/ManojKiranA).

This is an independent package. It is not affiliated with, endorsed by or sponsored by The Apache Software
Foundation or the Filament project. "Apache", "Apache ECharts" and "ECharts" are trademarks of The Apache Software
Foundation.

## License

The package is released under the [MIT License](LICENSE), © 2026 Manoj Kiran. The bundled ECharts, ZRender and tslib
keep their own licences (Apache-2.0, BSD-3-Clause, 0BSD); see [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
