import * as echarts from 'echarts/core'
import {
    BarChart,
    BoxplotChart,
    CandlestickChart,
    ChordChart,
    EffectScatterChart,
    FunnelChart,
    GaugeChart,
    GraphChart,
    HeatmapChart,
    LineChart,
    LinesChart,
    MapChart,
    ParallelChart,
    PictorialBarChart,
    PieChart,
    RadarChart,
    SankeyChart,
    ScatterChart,
    SunburstChart,
    ThemeRiverChart,
    TreeChart,
    TreemapChart,
} from 'echarts/charts'
import {
    AriaComponent,
    AxisPointerComponent,
    BrushComponent,
    CalendarComponent,
    DataZoomComponent,
    DatasetComponent,
    GeoComponent,
    GraphicComponent,
    GridComponent,
    LegendComponent,
    MarkAreaComponent,
    MarkLineComponent,
    MarkPointComponent,
    MatrixComponent,
    ParallelComponent,
    PolarComponent,
    RadarComponent,
    SingleAxisComponent,
    TimelineComponent,
    TitleComponent,
    ToolboxComponent,
    TooltipComponent,
    TransformComponent,
    VisualMapComponent,
} from 'echarts/components'
import { LabelLayout, UniversalTransition } from 'echarts/features'
import { CanvasRenderer, SVGRenderer } from 'echarts/renderers'

echarts.use([
    BarChart,
    BoxplotChart,
    CandlestickChart,
    ChordChart,
    EffectScatterChart,
    FunnelChart,
    GaugeChart,
    GraphChart,
    HeatmapChart,
    LineChart,
    LinesChart,
    MapChart,
    ParallelChart,
    PictorialBarChart,
    PieChart,
    RadarChart,
    SankeyChart,
    ScatterChart,
    SunburstChart,
    ThemeRiverChart,
    TreeChart,
    TreemapChart,
    AriaComponent,
    AxisPointerComponent,
    BrushComponent,
    CalendarComponent,
    DataZoomComponent,
    DatasetComponent,
    GeoComponent,
    GraphicComponent,
    GridComponent,
    LegendComponent,
    MarkAreaComponent,
    MarkLineComponent,
    MarkPointComponent,
    MatrixComponent,
    ParallelComponent,
    PolarComponent,
    RadarComponent,
    SingleAxisComponent,
    TimelineComponent,
    TitleComponent,
    ToolboxComponent,
    TooltipComponent,
    TransformComponent,
    VisualMapComponent,
    LabelLayout,
    UniversalTransition,
    CanvasRenderer,
    SVGRenderer,
])

const registry = new Map()

window.FilamentApacheEcharts = {
    get: (id) => registry.get(id) ?? null,
}

const isDarkMode = () => document.documentElement.classList.contains('dark')

// The fields of an ECharts event that are sent to Livewire. The rest is not serialisable.
const eventPayload = (params) => ({
    componentType: params.componentType ?? null,
    seriesType: params.seriesType ?? null,
    seriesIndex: params.seriesIndex ?? null,
    seriesName: params.seriesName ?? null,
    dataIndex: params.dataIndex ?? null,
    name: params.name ?? null,
    value: params.value ?? null,
})

// Named formatters. PHP cannot send functions, so an option carries `{ __formatter: 'name', ...options }`
// (see the Formatter class) and the function is made here. Only the names below exist: nothing from the server is
// ever evaluated as code.
const toNumber = (input) => {
    const value = input !== null && typeof input === 'object' && !Array.isArray(input) ? input.value : input
    const last = Array.isArray(value) ? value[value.length - 1] : value

    return Number(last)
}

const formatters = {
    number: ({ decimals = 0, locale }) => {
        const format = new Intl.NumberFormat(locale ?? undefined, {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
        })

        return (input) => format.format(toNumber(input))
    },

    percent: ({ decimals = 0, ratio = false, locale }) => {
        const format = new Intl.NumberFormat(locale ?? undefined, {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
        })

        // ratio: 0.25 is 25%; otherwise 25 is 25%.
        return (input) => `${format.format(ratio ? toNumber(input) * 100 : toNumber(input))}%`
    },

    currency: ({ currency, decimals = 2, locale }) => {
        const format = new Intl.NumberFormat(locale ?? undefined, {
            style: 'currency',
            currency,
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
        })

        return (input) => format.format(toNumber(input))
    },

    compact: ({ decimals = 1, locale }) => {
        const format = new Intl.NumberFormat(locale ?? undefined, {
            notation: 'compact',
            maximumFractionDigits: decimals,
        })

        return (input) => format.format(toNumber(input))
    },

    bytes: ({ decimals = 1 }) => {
        const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB']

        return (input) => {
            let value = toNumber(input)
            let unit = 0

            while (Math.abs(value) >= 1024 && unit < units.length - 1) {
                value /= 1024
                unit++
            }

            return `${value.toFixed(unit === 0 ? 0 : decimals)} ${units[unit]}`
        }
    },

    date: ({ dateStyle = 'medium', timeStyle = null, timeZone = null, locale }) => {
        const format = new Intl.DateTimeFormat(locale ?? undefined, {
            dateStyle,
            ...(timeStyle ? { timeStyle } : {}),
            ...(timeZone ? { timeZone } : {}),
        })

        return (input) => {
            const value = input !== null && typeof input === 'object' && !Array.isArray(input) ? input.value : input
            const raw = Array.isArray(value) ? value[0] : value
            const date = new Date(typeof raw === 'string' && /^\d+$/.test(raw) ? Number(raw) : raw)

            return Number.isNaN(date.getTime()) ? String(raw) : format.format(date)
        }
    },
}

// Replace every `{ __formatter: 'name', ... }` in an option by the function it names.
const resolveFormatters = (node) => {
    if (Array.isArray(node)) {
        return node.map(resolveFormatters)
    }

    if (node === null || typeof node !== 'object') {
        return node
    }

    if (typeof node.__formatter === 'string') {
        const { __formatter: name, ...options } = node

        if (!Object.prototype.hasOwnProperty.call(formatters, name)) {
            console.warn(`[filament-apache-echarts] Unknown formatter "${name}".`)

            return undefined
        }

        return formatters[name](options)
    }

    return Object.fromEntries(Object.entries(node).map(([key, value]) => [key, resolveFormatters(value)]))
}

// Maps are fetched by the browser, once for each name and URL, and registered with ECharts.
const mapRequests = new Map()

const loadMap = (name, url) => {
    const key = `${name}\n${url}`

    if (!mapRequests.has(key)) {
        mapRequests.set(
            key,
            fetch(url)
                .then((response) => {
                    if (!response.ok) {
                        throw new Error(`HTTP ${response.status}`)
                    }

                    return response.json()
                })
                .then((geoJson) => echarts.registerMap(name, geoJson))
                .catch((error) => {
                    mapRequests.delete(key)

                    throw new Error(`Could not load the map "${name}" from ${url}: ${error.message}`)
                }),
        )
    }

    return mapRequests.get(key)
}

const mapsLoaded = new Set()

export default function echartsChart({
    id,
    option,
    renderer = 'canvas',
    theme = null,
    loading = false,
    events = {},
    maps = {},
}) {
    return {
        chart: null,
        resizeObserver: null,
        themeObserver: null,
        option,
        loading,

        init() {
            this.mount()

            this.resizeObserver = new ResizeObserver(() => this.chart?.resize())
            this.resizeObserver.observe(this.$refs.canvas)

            // A fixed theme does not follow Filament's dark mode.
            if (theme === null) {
                this.themeObserver = new MutationObserver(() => this.mount())
                this.themeObserver.observe(document.documentElement, {
                    attributes: true,
                    attributeFilter: ['class'],
                })
            }
        },

        mount() {
            this.chart?.dispose()

            const dark = theme === 'dark' || (theme === null && isDarkMode())
            const chart = echarts.init(this.$refs.canvas, dark ? 'dark' : null, { renderer })

            this.chart = chart
            this.bindEvents()
            registry.set(id, chart)

            const pending = Object.entries(maps)
                .filter(([name, url]) => !mapsLoaded.has(`${name}\n${url}`))
                .map(([name, url]) => loadMap(name, url).then(() => mapsLoaded.add(`${name}\n${url}`)))

            if (pending.length === 0) {
                this.render()

                return
            }

            // The chart cannot draw a map series before its map is registered.
            chart.showLoading('default', { text: '', maskColor: 'transparent' })

            Promise.all(pending)
                .then(() => {
                    if (this.chart === chart) {
                        this.render()
                    }
                })
                .catch((error) => {
                    console.error(`[filament-apache-echarts] ${error.message}`)

                    // Draw what can be drawn; only the series that need the missing map stay empty.
                    if (this.chart === chart) {
                        this.render()
                    }
                })
        },

        render() {
            this.chart.setOption({ backgroundColor: 'transparent', ...resolveFormatters(this.option) })
            this.applyLoading()
        },

        bindEvents() {
            Object.entries(events).forEach(([eventName, method]) => {
                this.chart.on(eventName, (params) => {
                    // Outside a Livewire component there is nothing to call.
                    this.$wire?.$call(method, eventPayload(params))
                })
            })
        },

        applyLoading() {
            if (this.loading) {
                this.chart?.showLoading('default', {
                    text: '',
                    maskColor: 'transparent',
                    color: isDarkMode() ? '#a1a1aa' : '#71717a',
                })
            } else {
                this.chart?.hideLoading()
            }
        },

        setLoading(detail) {
            if (detail.id !== id) {
                return
            }

            this.loading = detail.loading
            this.applyLoading()
        },

        update(detail) {
            if (detail.id !== id) {
                return
            }

            this.option = detail.option
            this.chart?.setOption(
                { backgroundColor: 'transparent', ...resolveFormatters(detail.option) },
                { notMerge: detail.replace ?? false },
            )

            // New data has arrived, so a loading spinner is no longer wanted.
            this.loading = false
            this.applyLoading()
        },

        destroy() {
            this.resizeObserver?.disconnect()
            this.themeObserver?.disconnect()
            this.chart?.dispose()
            registry.delete(id)
        },
    }
}
