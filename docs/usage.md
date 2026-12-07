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
| `theme('light'\|'dark'\|null)` | Force a theme. Without it the chart follows Filament's dark mode. |
| `loading(bool $condition = true)` | Show a loading spinner until the chart receives new data. |
| `on(string $event, string $method)` | Call a Livewire method when an ECharts event happens. |
| `map(string $name, string $url)` | Load a GeoJSON map in the browser for `map` series and `geo`. |

One example option for every chart type is on the [examples page]({{ '/examples.html' | relative_url }}).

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

### Loading state

```php
EChart::make('sales')->loading()->option($option);   // starts with a spinner

$this->setEchartLoading('sales');                    // show it again, e.g. before a slow query
$this->updateEchart('sales', $newOption);            // new data hides it
$this->setEchartLoading('sales', false);             // or hide it yourself
```

## Chart events

`on()` sends an ECharts event to a **public method of the Livewire component the chart is in**:

```php
EChart::make('sales')->on('click', 'openDay')->option($option);

// in the Livewire component
public function openDay(array $point): void
{
    // $point: componentType, seriesType, seriesIndex, seriesName, dataIndex, name, value
}
```

Any [ECharts event name](https://echarts.apache.org/en/api.html#events) works (`click`, `dblclick`, `mouseover`,
`legendselectchanged`, `datazoom`, ...). Only the fields above are sent; the rest of the ECharts event is not
serialisable.

The method runs on a request from the browser, so treat the payload as user input: check what the user may see or do
before acting on it, and never trust `value` or `name` as an id. Outside a Livewire component the event is ignored. In
an `EChartWidget`, override `getChart()` to add `->on(...)`.

## JavaScript

`window.FilamentApacheEcharts.get('sales')` returns the ECharts instance (or `null`), for anything the PHP API does
not cover.

## Notes

- Options are serialised to JSON, so JavaScript functions are not supported. Use ECharts string templates such as
  `'{b}: {c}'`, or the named `Formatter` class (numbers, currency, dates and more): see
  [Maps and formatters]({{ '/maps-and-formatters.html' | relative_url }}).
- Charts switch to the ECharts dark theme with Filament's dark mode, and resize with their container.
