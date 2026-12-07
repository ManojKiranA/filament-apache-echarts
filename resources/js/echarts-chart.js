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

export default function echartsChart({
    id,
    option,
    renderer = 'canvas',
    theme = null,
    loading = false,
    events = {},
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

            this.chart = echarts.init(this.$refs.canvas, dark ? 'dark' : null, { renderer })

            this.chart.setOption({ backgroundColor: 'transparent', ...this.option })
            this.applyLoading()
            this.bindEvents()
            registry.set(id, this.chart)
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
                { backgroundColor: 'transparent', ...detail.option },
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
