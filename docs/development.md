---
layout: page
title: Development
permalink: /development.html
---

```bash
composer install
npm install
```

| Task | Command |
|---|---|
| PHP tests (Pest and Testbench) | `composer test` |
| JavaScript tests (Node 22 or newer) | `npm test` |
| Code style (Pint, Laravel preset) | `composer lint` |
| Build the JavaScript bundle | `npm run build` |
| Rebuild on change | `npm run dev` |

## Continuous integration

The `Tests` workflow runs on every pull request and on pushes to `main` and `develop`: Pint, the Pest suite on PHP 8.4
and 8.5, the JavaScript tests, and a check that the committed bundle in `resources/dist` matches a fresh
`npm run build`.

The JavaScript tests render one chart of every bundled type with ECharts' server-side SVG renderer, check that the
list of charts in `docs/charts.md` matches what is bundled, and test the formatters. The Pest suite also checks that
every PHP example in `docs/examples.md` is valid. So adding a chart type means adding it to the bundle, to
`docs/charts.md`, to `docs/examples.md` and to `tests/js/charts.test.mjs`, and the checks fail until all four agree. The test tooling
(Pest 5, Testbench 11) needs PHP 8.4 or newer and runs against Filament 5; the package itself still supports PHP 8.2+
and Filament 4.

## Branches and commits

- `main` is what is released. Work is merged into `develop`; each change has its own `feature/`, `fix/`, `docs/`,
  `test/` or `chore/` branch cut from `develop`.
- A release is a pull request from `develop` into `main`.
- Add a line to `CHANGELOG.md` for any change a user can notice.

## The built bundle

`resources/dist/components/echarts-chart.js` is committed, because the package loads it from there. Rebuild it after
changing `resources/js/echarts-chart.js`, and update the version table in `THIRD-PARTY-NOTICES.md` if the bundled
libraries changed.

## This documentation

The site is Jekyll with the `minima` theme, in `docs/`. It is published by the `Docs` workflow
(`.github/workflows/docs.yml`); in the repository's Settings > Pages the source must be "GitHub Actions". To preview it
locally (Ruby and Bundler needed):

```bash
cd docs
bundle install
bundle exec jekyll serve
```
