---
layout: page
title: Chart examples
permalink: /examples.html
---

One working option array for each bundled chart type. Pass any of them to `EChart::make('id')->option(...)` or return
it from `getOption()` in an `EChartWidget`. Every example is a plain PHP array, so values can come from your queries.
The full list of options for each type is in the
[ECharts option reference](https://echarts.apache.org/en/option.html).

Examples that use the `$days` variable assume:

```php
$days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
```

## Cartesian charts

### Bar

```php
[
    'tooltip' => ['trigger' => 'axis'],
    'xAxis' => ['type' => 'category', 'data' => $days],
    'yAxis' => ['type' => 'value'],
    'series' => [['type' => 'bar', 'data' => [12, 20, 15, 8, 18]]],
]
```

### Line

```php
[
    'tooltip' => ['trigger' => 'axis'],
    'xAxis' => ['type' => 'category', 'data' => $days],
    'yAxis' => ['type' => 'value'],
    'series' => [['type' => 'line', 'smooth' => true, 'areaStyle' => [], 'data' => [12, 20, 15, 8, 18]]],
]
```

### Scatter

```php
[
    'xAxis' => ['type' => 'value'],
    'yAxis' => ['type' => 'value'],
    'series' => [['type' => 'scatter', 'data' => [[10, 8.0], [8.1, 6.9], [13, 7.6], [9, 8.8], [11, 8.3]]]],
]
```

### Effect scatter

Scatter points with a ripple animation, for highlighting.

```php
[
    'xAxis' => ['type' => 'value'],
    'yAxis' => ['type' => 'value'],
    'series' => [['type' => 'effectScatter', 'rippleEffect' => ['scale' => 4], 'data' => [[10, 8.0], [13, 7.6]]]],
]
```

### Pictorial bar

Bars drawn with a symbol instead of a rectangle.

```php
[
    'xAxis' => ['type' => 'category', 'data' => $days],
    'yAxis' => ['type' => 'value'],
    'series' => [[
        'type' => 'pictorialBar',
        'symbol' => 'roundRect',
        'symbolRepeat' => true,
        'symbolSize' => [20, 8],
        'data' => [6, 9, 4, 7, 5],
    ]],
]
```

### Candlestick

Each item is `[open, close, lowest, highest]`.

```php
[
    'xAxis' => ['type' => 'category', 'data' => $days],
    'yAxis' => ['type' => 'value', 'scale' => true],
    'series' => [[
        'type' => 'candlestick',
        'data' => [[20, 34, 10, 38], [40, 35, 30, 50], [31, 38, 33, 44], [38, 15, 5, 42], [15, 25, 10, 30]],
    ]],
]
```

### Boxplot

Each item is `[min, Q1, median, Q3, max]`.

```php
[
    'xAxis' => ['type' => 'category', 'data' => ['A', 'B', 'C']],
    'yAxis' => ['type' => 'value'],
    'series' => [['type' => 'boxplot', 'data' => [[1, 2, 3, 4, 5], [2, 3, 4, 5, 6], [1, 3, 4, 6, 7]]]],
]
```

### Heatmap

```php
[
    'tooltip' => [],
    'xAxis' => ['type' => 'category', 'data' => ['Mon', 'Tue', 'Wed']],
    'yAxis' => ['type' => 'category', 'data' => ['Morning', 'Evening']],
    'visualMap' => ['min' => 0, 'max' => 10, 'calculable' => true, 'orient' => 'horizontal', 'left' => 'center'],
    'series' => [['type' => 'heatmap', 'label' => ['show' => true], 'data' => [[0, 0, 5], [1, 0, 7], [2, 0, 3], [0, 1, 9], [1, 1, 1], [2, 1, 6]]]],
]
```

### Lines

Lines between coordinates. Here on a cartesian grid; with the `geo` component it would draw routes on a map, which is
not bundled.

```php
[
    'xAxis' => ['type' => 'value', 'min' => 0, 'max' => 10],
    'yAxis' => ['type' => 'value', 'min' => 0, 'max' => 10],
    'series' => [[
        'type' => 'lines',
        'coordinateSystem' => 'cartesian2d',
        'effect' => ['show' => true, 'symbolSize' => 4],
        'data' => [['coords' => [[1, 1], [8, 6]]], ['coords' => [[2, 8], [9, 2]]]],
    ]],
]
```

## Proportions

### Pie

```php
[
    'tooltip' => ['trigger' => 'item'],
    'legend' => ['bottom' => 0],
    'series' => [[
        'type' => 'pie',
        'radius' => ['40%', '65%'],
        'data' => [['name' => 'Search', 'value' => 1048], ['name' => 'Direct', 'value' => 735], ['name' => 'Email', 'value' => 580]],
    ]],
]
```

### Funnel

```php
[
    'tooltip' => ['trigger' => 'item', 'formatter' => '{b}: {c}%'],
    'series' => [[
        'type' => 'funnel',
        'data' => [['name' => 'Visit', 'value' => 100], ['name' => 'Sign up', 'value' => 60], ['name' => 'Buy', 'value' => 20]],
    ]],
]
```

### Gauge

```php
[
    'series' => [['type' => 'gauge', 'progress' => ['show' => true], 'detail' => ['formatter' => '{value}%'], 'data' => [['value' => 72, 'name' => 'Score']]]],
]
```

### Radar

```php
[
    'radar' => ['indicator' => [['name' => 'Speed', 'max' => 10], ['name' => 'Power', 'max' => 10], ['name' => 'Skill', 'max' => 10]]],
    'series' => [['type' => 'radar', 'data' => [['name' => 'Team A', 'value' => [6, 8, 7]]]]],
]
```

## Hierarchies and flows

### Treemap

```php
[
    'series' => [[
        'type' => 'treemap',
        'data' => [
            ['name' => 'Sales', 'value' => 50, 'children' => [['name' => 'North', 'value' => 30], ['name' => 'South', 'value' => 20]]],
            ['name' => 'Support', 'value' => 25],
        ],
    ]],
]
```

### Sunburst

```php
[
    'series' => [[
        'type' => 'sunburst',
        'radius' => [0, '90%'],
        'data' => [
            ['name' => 'Sales', 'value' => 5, 'children' => [['name' => 'North', 'value' => 3], ['name' => 'South', 'value' => 2]]],
            ['name' => 'Support', 'value' => 3],
        ],
    ]],
]
```

### Tree

```php
[
    'series' => [[
        'type' => 'tree',
        'data' => [['name' => 'CEO', 'children' => [['name' => 'Sales'], ['name' => 'Tech', 'children' => [['name' => 'Backend'], ['name' => 'Frontend']]]]]],
        'orient' => 'LR',
    ]],
]
```

### Sankey

```php
[
    'series' => [[
        'type' => 'sankey',
        'data' => [['name' => 'Visits'], ['name' => 'Sign ups'], ['name' => 'Paid']],
        'links' => [['source' => 'Visits', 'target' => 'Sign ups', 'value' => 40], ['source' => 'Sign ups', 'target' => 'Paid', 'value' => 12]],
    ]],
]
```

### Graph

```php
[
    'series' => [[
        'type' => 'graph',
        'layout' => 'force',
        'roam' => true,
        'label' => ['show' => true],
        'data' => [['name' => 'A'], ['name' => 'B'], ['name' => 'C']],
        'links' => [['source' => 'A', 'target' => 'B'], ['source' => 'B', 'target' => 'C']],
        'force' => ['repulsion' => 200],
    ]],
]
```

### Chord

Flows between a group of nodes.

```php
[
    'series' => [[
        'type' => 'chord',
        'data' => [['name' => 'A'], ['name' => 'B'], ['name' => 'C']],
        'links' => [['source' => 'A', 'target' => 'B', 'value' => 3], ['source' => 'B', 'target' => 'C', 'value' => 2]],
    ]],
]
```

## Multi-dimensional and time

### Parallel

```php
[
    'parallelAxis' => [['dim' => 0, 'name' => 'Price'], ['dim' => 1, 'name' => 'Rating'], ['dim' => 2, 'name' => 'Stock']],
    'series' => [['type' => 'parallel', 'lineStyle' => ['width' => 2], 'data' => [[12, 4.1, 30], [20, 3.5, 8], [9, 4.8, 55]]]],
]
```

### Theme river

Values over time, stacked as a flowing river. Each item is `[date, value, name]`.

```php
[
    'singleAxis' => ['type' => 'time'],
    'tooltip' => ['trigger' => 'axis'],
    'series' => [[
        'type' => 'themeRiver',
        'data' => [
            ['2024-01-01', 5, 'North'], ['2024-01-02', 6, 'North'], ['2024-01-03', 4, 'North'],
            ['2024-01-01', 3, 'South'], ['2024-01-02', 4, 'South'], ['2024-01-03', 6, 'South'],
        ],
    ]],
]
```

## Not available

The map series needs a GeoJSON file: see [Maps and formatters](maps-and-formatters.html). The `custom` series type
and ECharts-GL are not bundled; see [Supported charts](charts.html#not-included).
