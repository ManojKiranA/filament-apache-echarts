<?php

use Filament\Support\Facades\FilamentAsset;
use ManojKiran\FilamentApacheEcharts\FilamentApacheEchartsServiceProvider;

it('registers the views and the anonymous chart component', function () {
    expect(view()->exists('filament-apache-echarts::components.chart'))->toBeTrue()
        ->and(view()->exists('filament-apache-echarts::widgets.echart-widget'))->toBeTrue();
});

it('registers the built Alpine component, and the file exists', function () {
    $path = dirname(__DIR__, 2).'/resources/dist/components/echarts-chart.js';

    expect(FilamentAsset::getAlpineComponentSrc(
        FilamentApacheEchartsServiceProvider::ASSET,
        FilamentApacheEchartsServiceProvider::PACKAGE,
    ))->toContain('apache-echarts')
        ->and(file_exists($path))->toBeTrue();
});
