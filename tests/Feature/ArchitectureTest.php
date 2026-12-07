<?php

use Filament\Widgets\Widget;
use Symfony\Component\Finder\Finder;

arch('the package source uses strict namespaces')
    ->expect('ManojKiran\FilamentApacheEcharts')
    ->toOnlyBeUsedIn('ManojKiran\FilamentApacheEcharts')
    ->ignoring('ManojKiran\FilamentApacheEcharts\Tests');

arch('concerns are traits')
    ->expect('ManojKiran\FilamentApacheEcharts\Concerns')
    ->toBeTraits();

arch('widgets extend the Filament widget')
    ->expect('ManojKiran\FilamentApacheEcharts\Widgets')
    ->toExtend(Widget::class);

it('has a namespace that matches the folder of every class', function () {
    $wrong = collect((new Finder)->files()->in(dirname(__DIR__, 2).'/src')->name('*.php'))
        ->filter(function ($file) {
            preg_match('/^namespace\s+([^;]+);/m', $file->getContents(), $m);
            $folder = trim(str_replace('/', '\\', $file->getRelativePath()), '\\');

            return ($m[1] ?? null) !== 'ManojKiran\\FilamentApacheEcharts'.($folder === '' ? '' : '\\'.$folder);
        })
        ->map(fn ($file) => $file->getRelativePathname())->values()->all();

    expect($wrong)->toBe([]);
});

it('uses Filament methods, not static properties', function () {
    $properties = ['navigationIcon', 'navigationGroup', 'navigationLabel', 'navigationSort', 'modelLabel',
        'pluralModelLabel', 'slug', 'title', 'heading', 'icon', 'sort'];

    $found = collect((new Finder)->files()->in(dirname(__DIR__, 2).'/src')->name('*.php'))
        ->flatMap(function ($file) use ($properties) {
            preg_match_all('/^\s*(?:public|protected) (?:static )?[^=;(]*\$(\w+)/m', $file->getContents(), $matches);

            return collect($matches[1])->intersect($properties)->map(fn ($name) => $file->getRelativePathname().' $'.$name);
        })->values()->all();

    expect($found)->toBe([]);
});
