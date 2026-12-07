<?php

namespace ManojKiran\FilamentApacheEcharts;

use Filament\Support\Assets\AlpineComponent;
use Filament\Support\Facades\FilamentAsset;
use Illuminate\Support\Facades\Blade;
use Illuminate\Support\ServiceProvider;

class FilamentApacheEchartsServiceProvider extends ServiceProvider
{
    public const PACKAGE = 'manojkiran/filament-apache-echarts';

    public const ASSET = 'apache-echarts';

    public function boot(): void
    {
        $this->loadViewsFrom(__DIR__ . '/../resources/views', 'filament-apache-echarts');

        Blade::anonymousComponentPath(__DIR__ . '/../resources/views/components', 'filament-apache-echarts');

        FilamentAsset::register([
            AlpineComponent::make(self::ASSET, __DIR__ . '/../resources/dist/components/echarts-chart.js'),
        ], self::PACKAGE);

        $this->publishes([
            __DIR__ . '/../resources/views' => resource_path('views/vendor/filament-apache-echarts'),
        ], 'filament-apache-echarts-views');
    }
}
