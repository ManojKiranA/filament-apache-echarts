<?php

use ManojKiran\FilamentApacheEcharts\EChart;

it('describes a chart as an array', function () {
    $option = ['series' => [['type' => 'bar', 'data' => [1, 2]]]];

    expect(EChart::make('sales')->option($option)->height('24rem')->toArray())->toBe([
        'id' => 'sales',
        'option' => $option,
        'height' => '24rem',
        'renderer' => 'canvas',
        'theme' => null,
        'loading' => false,
        'events' => [],
        'maps' => [],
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

it('forces a theme, and refuses an unknown one', function () {
    expect(EChart::make('a')->theme('dark')->toArray()['theme'])->toBe('dark')
        ->and(EChart::make('a')->theme('dark')->theme(null)->toArray()['theme'])->toBeNull();

    EChart::make('a')->theme('blue');
})->throws(InvalidArgumentException::class, 'must be');

it('can start in the loading state', function () {
    expect(EChart::make('a')->loading()->toArray()['loading'])->toBeTrue()
        ->and(EChart::make('a')->loading()->loading(false)->toArray()['loading'])->toBeFalse();
});

it('maps chart events to Livewire methods', function () {
    $chart = EChart::make('a')->on('click', 'openRecord')->on('legendselectchanged', 'legendChanged');

    expect($chart->toArray()['events'])->toBe([
        'click' => 'openRecord',
        'legendselectchanged' => 'legendChanged',
    ]);
});

it('refuses an empty event or method', function () {
    EChart::make('a')->on('click', '');
})->throws(InvalidArgumentException::class);

it('passes theme, loading and events to the rendered component', function () {
    $html = EChart::make('a')->theme('dark')->loading()->on('click', 'openRecord')->toHtml();

    expect($html)
        ->toContain("theme: 'dark'", 'loading: true', 'openRecord')
        ->toContain('filament-echarts-loading.window');
});

it('registers maps to load in the browser', function () {
    $chart = EChart::make('a')->map('world', 'https://example.com/world.json');

    expect($chart->toArray()['maps'])->toBe(['world' => 'https://example.com/world.json'])
        ->and($chart->toHtml())->toContain('maps:', 'world.json');
});

it('refuses a map without a name or URL', function () {
    EChart::make('a')->map('world', '');
})->throws(InvalidArgumentException::class);
