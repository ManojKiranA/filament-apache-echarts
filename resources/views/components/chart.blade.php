@props([
    'id',
    'option',
    'height' => '20rem',
    'renderer' => 'canvas',
    'theme' => null,
    'loading' => false,
    'events' => [],
    'maps' => [],
])

@php
    use Filament\Support\Facades\FilamentAsset;
    use ManojKiran\FilamentApacheEcharts\FilamentApacheEchartsServiceProvider;
@endphp

<div
    wire:ignore
    x-load
    x-load-src="{{ FilamentAsset::getAlpineComponentSrc(FilamentApacheEchartsServiceProvider::ASSET, FilamentApacheEchartsServiceProvider::PACKAGE) }}"
    x-data="echartsChart({ id: @js($id), option: @js($option), renderer: @js($renderer), theme: @js($theme), loading: @js($loading), events: @js($events), maps: @js($maps) })"
    x-on:filament-echarts-update.window="update($event.detail)"
    x-on:filament-echarts-loading.window="setLoading($event.detail)"
    data-echart-id="{{ $id }}"
    {{ $attributes->class('w-full') }}
>
    <div x-ref="canvas" style="height: {{ $height }}"></div>
</div>
