<?php

namespace ManojKiran\FilamentApacheEcharts\Widgets;

use Filament\Widgets\Widget;
use Illuminate\Support\Str;
use ManojKiran\FilamentApacheEcharts\Concerns\UpdatesEcharts;
use ManojKiran\FilamentApacheEcharts\EChart;

/**
 * Dashboard widget that renders one ECharts chart.
 *
 * Extend it and implement getOption(). Call refreshChart() after the data changes.
 */
abstract class EChartWidget extends Widget
{
    use UpdatesEcharts;

    protected string $view = 'filament-apache-echarts::widgets.echart-widget';

    protected string $height = '20rem';

    /**
     * @return array<string, mixed>
     */
    abstract protected function getOption(): array;

    public function getHeading(): ?string
    {
        return null;
    }

    public function getChartId(): string
    {
        return Str::kebab(class_basename(static::class));
    }

    public function getChart(): EChart
    {
        return EChart::make($this->getChartId())
            ->option($this->getOption())
            ->height($this->height);
    }

    public function refreshChart(): void
    {
        $this->updateEchart($this->getChartId(), $this->getOption());
    }
}
