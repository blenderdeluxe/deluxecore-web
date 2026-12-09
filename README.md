# DeluxeCore — website

Product site for **DeluxeCore**, an independent, in-development physically based
path tracer for Blender. Static HTML, CSS and a few lines of JavaScript. No
frameworks, no build step, no tracking, no third-party scripts.

Live: https://blenderdeluxe.github.io/deluxecore-web/

## What is in here

```
index.html            overview: status, recent changes, gallery, features, download
changelog.html        full release history with the versioning scheme
assets/css/style.css  styles
assets/js/main.js     mobile menu + gallery lightbox
assets/fonts/         Inter Variable (self-hosted, one file, no external request)
assets/img/gallery/   test renders produced by DeluxeCore itself
assets/img/og/        social preview image (1200x630)
assets/img/logo.svg   mark
robots.txt            crawl rules + sitemap reference
sitemap.xml           pages + image sitemap
```

## Editing the copy

The pages are standalone HTML; the styles are plain CSS custom properties at the
top of `style.css`. To add a render, drop the file in `assets/img/gallery/`,
copy a `<figure class="shot">` block and add the entry to `sitemap.xml`.

## Version numbers on the site

One source of truth per number, and they must match the engine repository:

- **Engine build** (`1.9`) — the last numbered release, i.e. the last commit
  whose message starts with `vX.Y`.
- **Development build** (`dev-YYYY.MM.DD`) — commit date of `master` for the
  snapshot currently deployed.
- **Blender add-on** (`1.7.1`) — `bl_info["version"]` in
  `tools/blendtrace_addon.py`.
- **Scene format** (`BTRI 17`) — the identifier accepted by
  `src/vulkan_render.cpp`.

When the engine gains a numbered release, update the four places that repeat it:
the header badge (`.build`), the hero chip, the facts strip, and the footer line
in both pages, plus `softwareVersion` in the JSON-LD.

The changelog is written by hand from `git log` of the engine repository; it is
not generated at build time. Each entry must describe what the commit actually
did, and the "known issues" note of the newest build must not claim a feature
that was reverted.

## SEO notes

- One `<h1>`, sectioned `<h2>`s, semantic landmarks and descriptive `alt` text.
- JSON-LD graph: `SoftwareApplication`, `WebSite`, `Organization`, `ImageGallery`,
  `FAQPage` and `BreadcrumbList`.
- Open Graph and Twitter cards with a 1200x630 image.
- `robots.txt`, `sitemap.xml` with an image extension, canonical URL.
- Fonts are self-hosted, so there is no request to a third-party CDN.

## Engine repository

Source, Blender add-on and validation scenes:
https://github.com/blenderdeluxe/deluxecore
