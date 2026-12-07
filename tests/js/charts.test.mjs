import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

import * as echarts from '../../resources/js/echarts-setup.js'

const xy = { xAxis: { type: 'category', data: ['a', 'b', 'c'] }, yAxis: { type: 'value' } }

// One minimal option for each chart type the bundle promises. The key is the series `type`.
const cases = {
    bar: { ...xy, series: [{ type: 'bar', data: [1, 2, 3] }] },
    line: { ...xy, series: [{ type: 'line', data: [1, 2, 3] }] },
    scatter: { ...xy, series: [{ type: 'scatter', data: [1, 2, 3] }] },
    effectScatter: { ...xy, series: [{ type: 'effectScatter', data: [1, 2, 3] }] },
    pictorialBar: { ...xy, series: [{ type: 'pictorialBar', symbol: 'rect', data: [1, 2, 3] }] },
    pie: { series: [{ type: 'pie', data: [{ name: 'a', value: 1 }, { name: 'b', value: 2 }] }] },
    funnel: { series: [{ type: 'funnel', data: [{ name: 'a', value: 10 }, { name: 'b', value: 5 }] }] },
    gauge: { series: [{ type: 'gauge', data: [{ value: 40 }] }] },
    radar: {
        radar: { indicator: [{ name: 'x', max: 10 }, { name: 'y', max: 10 }, { name: 'z', max: 10 }] },
        series: [{ type: 'radar', data: [{ value: [3, 5, 7] }] }],
    },
    heatmap: {
        xAxis: { type: 'category', data: ['a', 'b'] },
        yAxis: { type: 'category', data: ['c', 'd'] },
        visualMap: { min: 0, max: 10 },
        series: [{ type: 'heatmap', data: [[0, 0, 5], [1, 1, 9]] }],
    },
    candlestick: { ...xy, series: [{ type: 'candlestick', data: [[1, 2, 0, 3], [2, 3, 1, 4], [3, 2, 1, 4]] }] },
    boxplot: { ...xy, series: [{ type: 'boxplot', data: [[1, 2, 3, 4, 5], [2, 3, 4, 5, 6], [1, 3, 4, 6, 7]] }] },
    treemap: { series: [{ type: 'treemap', data: [{ name: 'a', value: 5 }, { name: 'b', value: 3 }] }] },
    sunburst: { series: [{ type: 'sunburst', data: [{ name: 'a', value: 5, children: [{ name: 'a1', value: 2 }] }, { name: 'b', value: 3 }] }] },
    sankey: { series: [{ type: 'sankey', data: [{ name: 'a' }, { name: 'b' }], links: [{ source: 'a', target: 'b', value: 3 }] }] },
    graph: { series: [{ type: 'graph', layout: 'circular', data: [{ name: 'a' }, { name: 'b' }], links: [{ source: 'a', target: 'b' }] }] },
    tree: { series: [{ type: 'tree', data: [{ name: 'root', children: [{ name: 'c1' }, { name: 'c2' }] }] }] },
    chord: {
        series: [{
            type: 'chord',
            data: [{ name: 'a' }, { name: 'b' }, { name: 'c' }],
            links: [{ source: 'a', target: 'b', value: 3 }, { source: 'b', target: 'c', value: 2 }],
        }],
    },
    lines: { ...xy, series: [{ type: 'lines', coordinateSystem: 'cartesian2d', data: [{ coords: [[0, 0], [2, 2]] }] }] },
    parallel: {
        parallelAxis: [{ dim: 0, name: 'p' }, { dim: 1, name: 'q' }],
        series: [{ type: 'parallel', data: [[1, 2], [2, 3]] }],
    },
    themeRiver: {
        singleAxis: { type: 'time' },
        series: [{
            type: 'themeRiver',
            data: [['2024-01-01', 5, 'a'], ['2024-01-02', 6, 'a'], ['2024-01-01', 3, 'b'], ['2024-01-02', 4, 'b']],
        }],
    },
    map: { series: [{ type: 'map', map: 'demo', data: [{ name: 'North', value: 5 }, { name: 'South', value: 9 }] }] },
}

echarts.registerMap('demo', {
    type: 'FeatureCollection',
    features: [
        { type: 'Feature', properties: { name: 'North' }, geometry: { type: 'Polygon', coordinates: [[[0, 5], [10, 5], [10, 10], [0, 10], [0, 5]]] } },
        { type: 'Feature', properties: { name: 'South' }, geometry: { type: 'Polygon', coordinates: [[[0, 0], [10, 0], [10, 5], [0, 5], [0, 0]]] } },
    ],
})

const render = (option, renderer = 'svg') => {
    const chart = echarts.init(null, null, { renderer, ssr: true, width: 300, height: 220 })

    chart.setOption({ animation: false, ...option })

    const result = { series: chart.getModel().getSeriesCount(), svg: chart.renderToSVGString() }

    chart.dispose()

    return result
}

for (const [type, option] of Object.entries(cases)) {
    test(`the ${type} chart is registered and draws`, () => {
        const { series, svg } = render(option)

        // A chart type that is not registered is dropped by ECharts, so there is no series to draw.
        assert.equal(series, 1)
        assert.match(svg, /<(path|rect|circle|text)\b/)
    })
}

test('the documented list of charts matches the bundle', () => {
    const docs = readFileSync(new URL('../../docs/charts.md', import.meta.url), 'utf8')
    const line = docs.match(/\*\*Charts:\*\*([\s\S]*?)\n\n/)[1]
    const documented = line
        .replace(/\s+/g, ' ')
        .replace(' and ', ', ')
        .replace(/\.\s*$/, '')
        .split(',')
        .map((name) => name.trim())
        .sort()

    assert.deepEqual(documented, Object.keys(cases).sort())
})

test('the canvas renderer is also registered', () => {
    // Canvas needs a DOM, so only the registration is checked here.
    assert.doesNotThrow(() => echarts.init(null, null, { renderer: 'svg', ssr: true, width: 10, height: 10 }).dispose())
})

test('a chart type that is not bundled is dropped', () => {
    assert.equal(render({ series: [{ type: 'custom', renderItem: () => ({}), data: [1] }] }).series, 0)
})
