---
layout: page
title: Installation
permalink: /installation.html
---

The package is not on Packagist yet. Add the GitHub repository to your application's `composer.json`:

```json
{
    "repositories": [
        { "type": "vcs", "url": "https://github.com/ManojKiranA/filament-apache-echarts" }
    ]
}
```

Then require it and publish Filament's assets:

```bash
composer require manojkiran/filament-apache-echarts:@dev
php artisan filament:assets
```

The service provider is discovered automatically. For a local checkout use a `path` repository instead of `vcs`.

## Requirements

| | |
|---|---|
| PHP | 8.2 or newer |
| Filament | `^4.0` or `^5.0` |

## Customising the views

```bash
php artisan vendor:publish --tag=filament-apache-echarts-views
```

The views are copied to `resources/views/vendor/filament-apache-echarts`.
