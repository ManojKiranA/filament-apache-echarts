---
layout: page
title: Usage
permalink: /usage.html
---

## A chart anywhere in Blade

`EChart` implements `Htmlable`, so it can be echoed directly.

```php
use ManojKiran\FilamentApacheEcharts\EChart;

EChart::make('sales')->height('24rem')->option([
    'tooltip' => ['trigger' => 'axis'],
    'xAxis' => ['type' => 'category', 'data' => ['Mon', 'Tue', 'Wed']],
    'yAxis' => ['type' => 'value'],
    'series' => [['type' => 'bar', 'data' => [12, 20, 15]]],
]);
```

| Method | What it does |
|---|---|
| `EChart::make(?string $id)` | Creates a chart. Without an id a unique `echart-xxxxxxxx` id is made. |
| `option(array $option)` | The plain ECharts option array. |
| `height(string $height)` | Any CSS height. Default `20rem`. |
| `svg(bool $condition = true)` | Use the SVG renderer instead of canvas. |

Or use the Blade component:

```blade
<x-filament-apache-echarts::chart id="sales" :option="$option" height="24rem" />
```

## A dashboard widget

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

Register it on a panel like any widget. The chart id is the kebab-case class name (`SalesChart` is `sales-chart`).
Set `protected string $height = '30rem';` to change the height. Call `$this->refreshChart()` after the data changes.

## Live updates

Use the `UpdatesEcharts` concern on any Livewire component (page, widget, schema host):

```php
use ManojKiran\FilamentApacheEcharts\Concerns\UpdatesEcharts;

$this->updateEchart('sales', $newOption);                  // merged into the chart
$this->updateEchart('sales', $newOption, replace: true);   // replaces the option
```

It dispatches the browser event `filament-echarts-update` with the chart id, the option and the `replace` flag.

## JavaScript

`window.FilamentApacheEcharts.get('sales')` returns the ECharts instance (or `null`), for anything the PHP API does
not cover.

## Notes

- Options are serialised to JSON, so JavaScript formatter functions are not supported. Use ECharts string templates
  such as `'{b}: {c}'`.
- Charts switch to the ECharts dark theme with Filament's dark mode, and resize with their container.
