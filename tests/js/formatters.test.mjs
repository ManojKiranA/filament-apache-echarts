import assert from 'node:assert/strict'
import { test } from 'node:test'

import { formatters, resolveFormatters } from '../../resources/js/formatters.js'

const make = (name, options = {}) => resolveFormatters({ __formatter: name, ...options })

test('number', () => {
    assert.equal(make('number', { decimals: 1, locale: 'en-US' })(1234.56), '1,234.6')
    assert.equal(make('number', { locale: 'en-US' })({ value: 1234.56 }), '1,235')
})

test('percent, with and without a ratio', () => {
    assert.equal(make('percent', { decimals: 1, locale: 'en-US' })(25), '25.0%')
    assert.equal(make('percent', { ratio: true, locale: 'en-US' })(0.25), '25%')
})

test('currency', () => {
    assert.equal(make('currency', { currency: 'USD', locale: 'en-US' })(1250000), '$1,250,000.00')
    assert.equal(make('currency', { currency: 'USD', decimals: 0, locale: 'en-US' })(1250000), '$1,250,000')
})

test('compact', () => {
    assert.equal(make('compact', { locale: 'en-US' })(1250000), '1.3M')
})

test('bytes', () => {
    const bytes = make('bytes')

    assert.equal(bytes(512), '512 B')
    assert.equal(bytes(1536), '1.5 KB')
    assert.equal(bytes(5 * 1024 ** 3), '5.0 GB')
})

test('date accepts a timestamp, a numeric string and an ISO string', () => {
    const date = make('date', { timeZone: 'UTC', locale: 'en-US' })

    assert.equal(date(1700000000000), 'Nov 14, 2023')
    assert.equal(date('1700000000000'), 'Nov 14, 2023')
    assert.equal(date('2023-11-14T10:00:00Z'), 'Nov 14, 2023')
    assert.equal(date('not a date'), 'not a date')
})

test('a series value that is an array uses its last item (a number) or first (a date)', () => {
    assert.equal(make('number', { locale: 'en-US' })({ value: [1, 2, 1500] }), '1,500')
    assert.equal(make('date', { timeZone: 'UTC', locale: 'en-US' })({ value: [1700000000000, 5] }), 'Nov 14, 2023')
})

test('resolveFormatters replaces nested markers and leaves the rest alone', () => {
    const original = {
        yAxis: { axisLabel: { formatter: { __formatter: 'compact', locale: 'en-US' } } },
        series: [{ label: { formatter: '{b}: {c}' }, data: [1, 2, null] }],
    }
    const copy = JSON.parse(JSON.stringify(original))
    const resolved = resolveFormatters(original)

    assert.equal(typeof resolved.yAxis.axisLabel.formatter, 'function')
    assert.equal(resolved.yAxis.axisLabel.formatter(1250000), '1.3M')
    assert.deepEqual(resolved.series, original.series)
    assert.deepEqual(original, copy, 'the original option is not changed')
})

test('an unknown formatter name is dropped with a warning, and nothing is evaluated', (t) => {
    const warn = t.mock.method(console, 'warn', () => {})

    assert.equal(resolveFormatters({ __formatter: 'constructor' }), undefined)
    assert.equal(resolveFormatters({ __formatter: 'evil', code: 'alert(1)' }), undefined)
    assert.equal(warn.mock.callCount(), 2)
})

test('only the documented formatters exist', () => {
    assert.deepEqual(Object.keys(formatters).sort(), ['bytes', 'compact', 'currency', 'date', 'number', 'percent'])
})
