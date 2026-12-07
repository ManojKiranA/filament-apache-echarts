import { build, context } from 'esbuild'

const options = {
    entryPoints: ['resources/js/echarts-chart.js'],
    outfile: 'resources/dist/components/echarts-chart.js',
    bundle: true,
    format: 'esm',
    minify: true,
    target: ['es2020'],
    legalComments: 'none',
    banner: { js: '/* Apache ECharts (Apache-2.0) bundled for manojkiran/filament-apache-echarts */' },
}

if (process.argv.includes('--watch')) {
    const ctx = await context(options)
    await ctx.watch()
    console.log('Watching resources/js ...')
} else {
    await build(options)
    console.log('Built resources/dist/components/echarts-chart.js')
}
