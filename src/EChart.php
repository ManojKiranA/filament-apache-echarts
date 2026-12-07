<?php

namespace ManojKiran\FilamentApacheEcharts;

use Illuminate\Contracts\Support\Htmlable;
use Illuminate\Support\Str;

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

    final public function __construct(protected string $id) {}

    public static function make(?string $id = null): static
    {
        return new static($id ?? 'echart-' . Str::lower(Str::random(8)));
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

    public function getId(): string
    {
        return $this->id;
    }

    /**
     * @return array{id: string, option: array<string, mixed>, height: string, renderer: string}
     */
    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'option' => $this->option,
            'height' => $this->height,
            'renderer' => $this->renderer,
        ];
    }

    public function toHtml(): string
    {
        return view('filament-apache-echarts::components.chart', $this->toArray())->render();
    }
}
