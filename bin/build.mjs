import { build, context } from 'esbuild'

const options = {
    entryPoints: ['resources/js/echarts-chart.js'],
    outfile: 'resources/dist/components/echarts-chart.js',
    bundle: true,
    format: 'esm',
    minify: true,
    target: ['es2020'],
    // Licence texts are shipped in THIRD-PARTY-NOTICES.md, so the bundle does not repeat them.
    legalComments: 'none',
    banner: { js: '/* Apache ECharts (Apache-2.0), ZRender (BSD-3-Clause) and tslib (0BSD) bundled for manojkiran/filament-apache-echarts. Licences: THIRD-PARTY-NOTICES.md */' },
}

if (process.argv.includes('--watch')) {
    const ctx = await context(options)
    await ctx.watch()
    console.log('Watching resources/js ...')
} else {
    await build(options)
    console.log('Built resources/dist/components/echarts-chart.js')
}
