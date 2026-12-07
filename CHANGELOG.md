# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added
- `EChart` (fluent chart, usable in Blade), the `<x-filament-apache-echarts::chart>` component, the `EChartWidget`
  dashboard widget and the `UpdatesEcharts` concern for live updates from Livewire. Run `php artisan filament:assets`
  after installing.

- Documentation site for GitHub Pages in `docs/`, published by the `Docs` workflow. In the repository's Settings >
  Pages, set the source to "GitHub Actions".
- `THIRD-PARTY-NOTICES.md` with the Apache ECharts, ZRender and tslib notices and licence texts, which the bundled
  JavaScript requires; the README credits them and states that the package is not affiliated with them.
- Author, homepage and support links in `composer.json`.

- More chart types: effectScatter, tree, chord, lines, parallel, pictorialBar and themeRiver, and the components they
  and ECharts options use: axisPointer, brush, graphic, markArea, matrix, parallel, singleAxis and timeline. Run
  `php artisan filament:assets` after updating. The bundle grows from about 0.9 MB to 1.0 MB (355 KB gzipped).

- `EChart::theme('light'|'dark'|null)` to force a theme, `EChart::loading()` and `setEchartLoading($id, $bool)` for a
  loading spinner, and `EChart::on($event, $method)` to call a Livewire method from a chart event (for example a
  click). The Blade component takes the matching `theme`, `loading` and `events` attributes. Run
  `php artisan filament:assets` after updating.
- A documentation page with an example option for every bundled chart type.
- Map support: the `map` series and `geo` component are bundled, and `EChart::map($name, $url)` (or the `maps`
  attribute of the Blade component) loads a GeoJSON file in the browser. ECharts ships no map data; check the licence
  of the data you use.
- `Formatter` (`number`, `percent`, `currency`, `compact`, `bytes`, `date`): named formatters for axis labels, series
  labels and `tooltip.valueFormatter`, since a JavaScript function cannot be sent in an option. Only these names are
  recognised; no code is evaluated. Run `php artisan filament:assets` after updating.

### Changed
- `EChartWidget` is headed by overriding `getHeading()` instead of setting a `$heading` property (Filament methods, not
  properties).
- The chart id of an `EChartWidget` is the kebab-case class name (`SalesChart` is `sales-chart`), so
  `updateEchart()` and `window.FilamentApacheEcharts.get()` use that id.
