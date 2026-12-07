<?php

use ManojKiran\FilamentApacheEcharts\Formatter;

it('describes a formatter by name, leaving out unset options', function () {
    expect(Formatter::number(1))->toBe(['__formatter' => 'number', 'decimals' => 1])
        ->and(Formatter::percent(0, true, 'en'))->toBe(['__formatter' => 'percent', 'decimals' => 0, 'ratio' => true, 'locale' => 'en'])
        ->and(Formatter::compact())->toBe(['__formatter' => 'compact', 'decimals' => 1])
        ->and(Formatter::bytes(2))->toBe(['__formatter' => 'bytes', 'decimals' => 2])
        ->and(Formatter::date('long', 'short', 'UTC'))->toBe(['__formatter' => 'date', 'dateStyle' => 'long', 'timeStyle' => 'short', 'timeZone' => 'UTC']);
});

it('upper-cases the currency code', function () {
    expect(Formatter::currency('inr', 0))->toBe(['__formatter' => 'currency', 'currency' => 'INR', 'decimals' => 0]);
});

it('survives json encoding unchanged, as it does when sent to the browser', function () {
    $option = ['yAxis' => ['axisLabel' => ['formatter' => Formatter::currency('USD')]]];

    expect(json_decode(json_encode($option), true))->toBe($option);
});

it('refuses bad input', function (callable $call) {
    $call();
})->with([
    'currency code' => [fn () => Formatter::currency('dollars')],
    'negative decimals' => [fn () => Formatter::number(-1)],
    'too many decimals' => [fn () => Formatter::bytes(21)],
    'date style' => [fn () => Formatter::date('tiny')],
])->throws(InvalidArgumentException::class);
