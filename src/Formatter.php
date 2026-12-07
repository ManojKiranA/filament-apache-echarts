<?php

namespace ManojKiran\FilamentApacheEcharts;

use InvalidArgumentException;

/**
 * Named value formatters for an ECharts option.
 *
 * Options are sent to the browser as JSON, so a JavaScript function cannot be part of one. Put one of these where
 * ECharts expects a formatter and the browser makes the function. Only the formatters below exist: no code is ever
 * sent or evaluated.
 *
 *     'yAxis' => ['axisLabel' => ['formatter' => Formatter::currency('USD', 0)]],
 *     'tooltip' => ['valueFormatter' => Formatter::compact()],
 *
 * They work where ECharts passes a single value: `axisLabel.formatter`, `label.formatter`, `tooltip.valueFormatter`
 * and a gauge's `detail.formatter`. For a tooltip that lists several series use `valueFormatter` rather than
 * `tooltip.formatter`. The locale defaults to the browser's.
 */
final class Formatter
{
    /**
     * 1234.5 as "1,235" (decimals 0) or "1,234.5" (decimals 1).
     *
     * @return array<string, mixed>
     */
    public static function number(int $decimals = 0, ?string $locale = null): array
    {
        return self::make('number', ['decimals' => self::decimals($decimals), 'locale' => $locale]);
    }

    /**
     * 25 as "25%". With $ratio, 0.25 as "25%".
     *
     * @return array<string, mixed>
     */
    public static function percent(int $decimals = 0, bool $ratio = false, ?string $locale = null): array
    {
        return self::make('percent', ['decimals' => self::decimals($decimals), 'ratio' => $ratio, 'locale' => $locale]);
    }

    /**
     * 1234.5 as "$1,234.50". $currency is an ISO 4217 code such as USD or INR.
     *
     * @return array<string, mixed>
     */
    public static function currency(string $currency, int $decimals = 2, ?string $locale = null): array
    {
        if (! preg_match('/^[A-Za-z]{3}$/', $currency)) {
            throw new InvalidArgumentException("The currency must be a three-letter ISO 4217 code, [{$currency}] given.");
        }

        return self::make('currency', ['currency' => strtoupper($currency), 'decimals' => self::decimals($decimals), 'locale' => $locale]);
    }

    /**
     * 1250000 as "1.3M".
     *
     * @return array<string, mixed>
     */
    public static function compact(int $decimals = 1, ?string $locale = null): array
    {
        return self::make('compact', ['decimals' => self::decimals($decimals), 'locale' => $locale]);
    }

    /**
     * 1536 as "1.5 KB" (units of 1024).
     *
     * @return array<string, mixed>
     */
    public static function bytes(int $decimals = 1): array
    {
        return self::make('bytes', ['decimals' => self::decimals($decimals)]);
    }

    /**
     * A timestamp in milliseconds, a date string or an ISO 8601 string as a date, with Intl's `short`, `medium`,
     * `long` or `full` styles.
     *
     * @return array<string, mixed>
     */
    public static function date(string $dateStyle = 'medium', ?string $timeStyle = null, ?string $timeZone = null, ?string $locale = null): array
    {
        $styles = ['short', 'medium', 'long', 'full'];

        foreach ([$dateStyle, $timeStyle] as $style) {
            if ($style !== null && ! in_array($style, $styles, true)) {
                throw new InvalidArgumentException('A date style must be one of: '.implode(', ', $styles).", [{$style}] given.");
            }
        }

        return self::make('date', ['dateStyle' => $dateStyle, 'timeStyle' => $timeStyle, 'timeZone' => $timeZone, 'locale' => $locale]);
    }

    /**
     * @param  array<string, mixed>  $options
     * @return array<string, mixed>
     */
    private static function make(string $name, array $options): array
    {
        return ['__formatter' => $name] + array_filter($options, fn ($value) => $value !== null);
    }

    private static function decimals(int $decimals): int
    {
        if ($decimals < 0 || $decimals > 20) {
            throw new InvalidArgumentException("The number of decimals must be between 0 and 20, [{$decimals}] given.");
        }

        return $decimals;
    }
}
