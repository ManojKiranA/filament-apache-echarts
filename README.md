# Filament Apache ECharts

[Apache ECharts](https://echarts.apache.org) charts for **Filament 4 and 5**, built on Alpine. Pass a plain ECharts option array and get a responsive, dark-mode-aware chart that can be updated live from Livewire.

| Where | Class |
|---|---|
| Anywhere in Blade | `EChart::make('id')->option([...])` (is `Htmlable`) or `<x-filament-apache-echarts::chart id="..." :option="$option" />` |
| Dashboard widget | `Widgets\EChartWidget` (implement `getOption()`) |
| Live updates | `Concerns\UpdatesEcharts` (`updateEchart($id, $option)`) |

Requires PHP 8.2+, Filament `^4.0 || ^5.0`.

## Install

While the package is in testing, add it as a path (or VCS) repository, then:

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

In the browser, `window.FilamentApacheEcharts.get('sales')` returns the ECharts instance.

## Notes

- Options are serialised to JSON, so JavaScript formatter functions are not supported. Use ECharts string templates (`'{b}: {c}'`).
- The bundled build includes line, bar, pie, scatter, radar, gauge, funnel, heatmap, treemap, sunburst, sankey, candlestick, boxplot and graph charts, with canvas and SVG renderers. Edit `resources/js/echarts-chart.js` to add more, then run `npm run build`.
- Charts switch to the ECharts dark theme with Filament's dark mode.

## License

MIT. ECharts itself is Apache-2.0.
