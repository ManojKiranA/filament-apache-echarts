<?php

namespace ManojKiran\FilamentApacheEcharts;

use Illuminate\Contracts\Support\Htmlable;
use Illuminate\Support\Str;
use InvalidArgumentException;

/**
 * Fluent description of a single ECharts chart.
 *
 * `option` is the plain ECharts option array (see https://echarts.apache.org/en/option.html).
 * Anything that must run as JavaScript (formatter functions) is not supported;
 * use ECharts string templates such as '{b}: {c}' instead.
 */
class EChart implements Htmlable
{
    /** @var array<string, mixed> */
    protected array $option = [];

    protected string $height = '20rem';

    protected string $renderer = 'canvas';

    protected ?string $theme = null;

    protected bool $loading = false;

    /** @var array<string, string> */
    protected array $events = [];

    /** @var array<string, string> */
    protected array $maps = [];

    final public function __construct(protected string $id) {}

    public static function make(?string $id = null): static
    {
        return new static($id ?? 'echart-'.Str::lower(Str::random(8)));
    }

    /**
     * @param  array<string, mixed>  $option
     */
    public function option(array $option): static
    {
        $this->option = $option;

        return $this;
    }

    public function height(string $height): static
    {
        $this->height = $height;

        return $this;
    }

    public function svg(bool $condition = true): static
    {
        $this->renderer = $condition ? 'svg' : 'canvas';

        return $this;
    }

    /**
     * Force the light or dark ECharts theme. Without it the chart follows Filament's dark mode.
     */
    public function theme(?string $theme): static
    {
        if ($theme !== null && ! in_array($theme, ['light', 'dark'], true)) {
            throw new InvalidArgumentException("The chart theme must be 'light', 'dark' or null, [{$theme}] given.");
        }

        $this->theme = $theme;

        return $this;
    }

    /**
     * Show a loading spinner until the chart receives new data (see UpdatesEcharts).
     */
    public function loading(bool $condition = true): static
    {
        $this->loading = $condition;

        return $this;
    }

    /**
     * Call a public method of the surrounding Livewire component when an ECharts event happens.
     *
     * The method receives one array: componentType, seriesType, seriesIndex, seriesName, dataIndex, name, value.
     * It runs on a request from the browser, so it must check what the user is allowed to do.
     */
    public function on(string $event, string $method): static
    {
        if ($event === '' || $method === '') {
            throw new InvalidArgumentException('An ECharts event and the Livewire method to call are both required.');
        }

        $this->events[$event] = $method;

        return $this;
    }

    /**
     * Load a GeoJSON map in the browser and register it under $name, for `map` series and the `geo` component.
     *
     * ECharts ships no map data. The URL must be reachable from the browser (same origin, or CORS enabled), and the
     * licence of the data is yours to check.
     */
    public function map(string $name, string $url): static
    {
        if ($name === '' || $url === '') {
            throw new InvalidArgumentException('A map needs a name and a GeoJSON URL.');
        }

        $this->maps[$name] = $url;

        return $this;
    }

    public function getId(): string
    {
        return $this->id;
    }

    /**
     * @return array{id: string, option: array<string, mixed>, height: string, renderer: string, theme: ?string, loading: bool, events: array<string, string>, maps: array<string, string>}
     */
    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'option' => $this->option,
            'height' => $this->height,
            'renderer' => $this->renderer,
            'theme' => $this->theme,
            'loading' => $this->loading,
            'events' => $this->events,
            'maps' => $this->maps,
        ];
    }

    public function toHtml(): string
    {
        return view('filament-apache-echarts::components.chart', $this->toArray())->render();
    }
}
