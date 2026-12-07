# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added
- `EChart` (fluent chart, usable in Blade), the `<x-filament-apache-echarts::chart>` component, the `EChartWidget`
  dashboard widget and the `UpdatesEcharts` concern for live updates from Livewire. Run `php artisan filament:assets`
  after installing.

### Changed
- `EChartWidget` is headed by overriding `getHeading()` instead of setting a `$heading` property (Filament methods, not
  properties).
- The chart id of an `EChartWidget` is the kebab-case class name (`SalesChart` is `sales-chart`), so
  `updateEchart()` and `window.FilamentApacheEcharts.get()` use that id.
