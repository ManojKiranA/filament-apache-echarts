import * as echarts from 'echarts/core'
import {
    BarChart,
    BoxplotChart,
    CandlestickChart,
    FunnelChart,
    GaugeChart,
    GraphChart,
    HeatmapChart,
    LineChart,
    PieChart,
    RadarChart,
    SankeyChart,
    ScatterChart,
    SunburstChart,
    TreemapChart,
} from 'echarts/charts'
import {
    AriaComponent,
    CalendarComponent,
    DataZoomComponent,
    DatasetComponent,
    GridComponent,
    LegendComponent,
    MarkLineComponent,
    MarkPointComponent,
    PolarComponent,
    RadarComponent,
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
    FunnelChart,
    GaugeChart,
    GraphChart,
    HeatmapChart,
    LineChart,
    PieChart,
    RadarChart,
    SankeyChart,
    ScatterChart,
    SunburstChart,
    TreemapChart,
    AriaComponent,
    CalendarComponent,
    DataZoomComponent,
    DatasetComponent,
    GridComponent,
    LegendComponent,
    MarkLineComponent,
    MarkPointComponent,
    PolarComponent,
    RadarComponent,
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

export default function echartsChart({ id, option, renderer = 'canvas' }) {
    return {
        chart: null,
        resizeObserver: null,
        themeObserver: null,
        option,

        init() {
            this.mount()

            this.resizeObserver = new ResizeObserver(() => this.chart?.resize())
            this.resizeObserver.observe(this.$refs.canvas)

            this.themeObserver = new MutationObserver(() => this.mount())
            this.themeObserver.observe(document.documentElement, {
                attributes: true,
                attributeFilter: ['class'],
            })
        },

        mount() {
            this.chart?.dispose()

            this.chart = echarts.init(
                this.$refs.canvas,
                isDarkMode() ? 'dark' : null,
                { renderer },
            )

            this.chart.setOption({ backgroundColor: 'transparent', ...this.option })
            registry.set(id, this.chart)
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
        },

        destroy() {
            this.resizeObserver?.disconnect()
            this.themeObserver?.disconnect()
            this.chart?.dispose()
            registry.delete(id)
        },
    }
}
