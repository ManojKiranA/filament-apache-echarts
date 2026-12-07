<?php

use ManojKiran\FilamentApacheEcharts\EChart;

it('describes a chart as an array', function () {
    $option = ['series' => [['type' => 'bar', 'data' => [1, 2]]]];

    expect(EChart::make('sales')->option($option)->height('24rem')->toArray())->toBe([
        'id' => 'sales',
        'option' => $option,
        'height' => '24rem',
        'renderer' => 'canvas',
    ]);
});

it('makes a unique id when none is given', function () {
    $first = EChart::make()->getId();

    expect($first)->toStartWith('echart-')
        ->and(EChart::make()->getId())->not->toBe($first);
});

it('switches the renderer to svg and back', function () {
    expect(EChart::make('a')->svg()->toArray()['renderer'])->toBe('svg')
        ->and(EChart::make('a')->svg()->svg(false)->toArray()['renderer'])->toBe('canvas');
});

it('renders the chart component', function () {
    $html = EChart::make('sales')->option(['title' => ['text' => 'Sales']])->toHtml();

    expect($html)
        ->toContain('data-echart-id="sales"')
        ->toContain('echartsChart(')
        ->toContain('filament-echarts-update.window')
        ->toContain('height: 20rem');
});
