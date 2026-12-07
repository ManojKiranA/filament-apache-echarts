<?php

/**
 * Every PHP example in docs/examples.md must be valid, evaluate to an option array, and survive json_encode, which
 * is how it reaches the browser. (docs/charts.md is checked against the bundle by `npm test`.)
 */
function docsExamples(): array
{
    $lines = explode("\n", str_replace("\r", '', file_get_contents(dirname(__DIR__, 2).'/docs/examples.md')));
    $examples = [];
    $title = null;
    $block = null;

    foreach ($lines as $line) {
        if ($block === null && str_starts_with($line, '### ')) {
            $title = substr($line, 4);
        } elseif ($line === '```php') {
            $block = [];
        } elseif ($line === '```' && $block !== null) {
            if ($title !== null && str_starts_with($block[0] ?? '', '[')) {
                $examples[$title] = [implode("\n", $block)];
            }

            $block = null;
            $title = null;
        } elseif ($block !== null) {
            $block[] = $line;
        }
    }

    return $examples;
}

it('has an example for every documented chart type', function () {
    expect(array_keys(docsExamples()))->toHaveCount(21);
});

it('has an example that is a valid option', function (string $code) {
    $days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    $option = eval('return '.$code.';');

    expect($option)->toBeArray()->not->toBeEmpty()
        ->and(json_encode($option, JSON_THROW_ON_ERROR))->toBeString();
})->with(fn () => docsExamples());
