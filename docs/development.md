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
| Tests (Pest and Testbench) | `composer test` |
| Code style (Pint, Laravel preset) | `composer lint` |
| Build the JavaScript bundle | `npm run build` |
| Rebuild on change | `npm run dev` |

## Continuous integration

The `Tests` workflow runs on every pull request and on pushes to `main` and `develop`: Pint, the Pest suite on PHP 8.4
and 8.5, and a check that the committed bundle in `resources/dist` matches a fresh `npm run build`. The test tooling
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
