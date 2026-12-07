import { init, registerMap } from './echarts-setup.js'
import { resolveFormatters } from './formatters.js'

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
                .then((geoJson) => registerMap(name, geoJson))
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
            const chart = init(this.$refs.canvas, dark ? 'dark' : null, { renderer })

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
