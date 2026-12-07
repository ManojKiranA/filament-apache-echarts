<?php

namespace ManojKiran\FilamentApacheEcharts\Concerns;

/**
 * Push a new option to a rendered chart without re-rendering the component.
 *
 * Use on any Livewire component (page, widget, schema host).
 */
trait UpdatesEcharts
{
    /**
     * @param  array<string, mixed>  $option
     */
    public function updateEchart(string $id, array $option, bool $replace = false): void
    {
        $this->dispatch('filament-echarts-update', id: $id, option: $option, replace: $replace);
    }

    /**
     * Show or hide the loading spinner of a chart. New data pushed with updateEchart() hides it.
     */
    public function setEchartLoading(string $id, bool $loading = true): void
    {
        $this->dispatch('filament-echarts-loading', id: $id, loading: $loading);
    }
}
