<?php

use ManojKiran\FilamentApacheEcharts\Concerns\UpdatesEcharts;
use ManojKiran\FilamentApacheEcharts\Widgets\EChartWidget;

class SalesChartTestWidget extends EChartWidget
{
    protected string $height = '30rem';

    protected function getOption(): array
    {
        return ['series' => [['type' => 'line', 'data' => [3, 4]]]];
    }
}

it('has no heading unless the method is overridden', function () {
    expect((new SalesChartTestWidget)->getHeading())->toBeNull();
});

it('builds its chart from the class name and option', function () {
    $chart = (new SalesChartTestWidget)->getChart();

    expect($chart->getId())->toBe('sales-chart-test-widget')
        ->and($chart->toArray()['height'])->toBe('30rem')
        ->and($chart->toArray()['option'])->toBe(['series' => [['type' => 'line', 'data' => [3, 4]]]]);
});

it('dispatches the update event with the chart id and option', function () {
    $host = new class
    {
        use UpdatesEcharts;

        /** @var array<int, array{0: string, 1: array<string, mixed>}> */
        public array $dispatched = [];

        public function dispatch(string $event, mixed ...$params): void
        {
            $this->dispatched[] = [$event, $params];
        }
    };

    $host->updateEchart('sales', ['a' => 1]);
    $host->updateEchart('sales', ['b' => 2], replace: true);

    expect($host->dispatched)->toBe([
        ['filament-echarts-update', ['id' => 'sales', 'option' => ['a' => 1], 'replace' => false]],
        ['filament-echarts-update', ['id' => 'sales', 'option' => ['b' => 2], 'replace' => true]],
    ]);
});

it('dispatches the loading event', function () {
    $host = new class
    {
        use UpdatesEcharts;

        /** @var array<int, array{0: string, 1: array<string, mixed>}> */
        public array $dispatched = [];

        public function dispatch(string $event, mixed ...$params): void
        {
            $this->dispatched[] = [$event, $params];
        }
    };

    $host->setEchartLoading('sales');
    $host->setEchartLoading('sales', false);

    expect($host->dispatched)->toBe([
        ['filament-echarts-loading', ['id' => 'sales', 'loading' => true]],
        ['filament-echarts-loading', ['id' => 'sales', 'loading' => false]],
    ]);
});

it('refreshes the chart with its current option', function () {
    $widget = new class extends EChartWidget
    {
        /** @var array<int, array{0: string, 1: array<string, mixed>}> */
        public array $dispatched = [];

        protected function getOption(): array
        {
            return ['x' => 1];
        }

        public function dispatch($event, ...$params)
        {
            $this->dispatched[] = [$event, $params];
        }
    };

    $widget->refreshChart();

    expect($widget->dispatched)->toBe([
        ['filament-echarts-update', ['id' => $widget->getChartId(), 'option' => ['x' => 1], 'replace' => false]],
    ]);
});
