# DeluxeCore — website

Product site for **DeluxeCore**, a physically based path tracer for Blender.
Static HTML, CSS and a few lines of JavaScript. No frameworks, no build step, no
tracking: open `index.html` and it works.

Live: https://blenderdeluxe.github.io/deluxecore-web/

## What is in here

```
index.html            all page content (single page, anchor sections)
assets/css/style.css  styles
assets/js/main.js     gallery lightbox
assets/img/gallery/   test renders produced by DeluxeCore itself
assets/img/og/        social preview image (1200x630)
assets/img/logo.svg   mark
robots.txt            crawl rules + sitemap reference
sitemap.xml           page + image sitemap
```

## The renders

Every image in the gallery comes from a Blender scene shipped in the engine
repository and was rendered with DeluxeCore (`blendtrace_vk`, 64 samples,
800x500, denoiser on). No outside renders, no compositing.

## SEO notes

- One `<h1>`, sectioned `<h2>`s, semantic landmarks and descriptive `alt` text.
- JSON-LD graph: `SoftwareApplication`, `WebSite`, `Organization`, `ImageGallery`,
  `FAQPage` and `BreadcrumbList`.
- Open Graph and Twitter cards with a 1200x630 image.
- `robots.txt`, `sitemap.xml` with an image extension, canonical URL.
- No web fonts and no third-party scripts, so the page is fast on mobile.

## Editing the copy

Everything is in `index.html`; the styles are plain CSS custom properties at the
top of `style.css`. To add a render, drop the file in `assets/img/gallery/`,
copy a `<figure class="shot">` block and add the entry to `sitemap.xml`.

## Engine repository

Source, Blender add-on and validation scenes:
https://github.com/blenderdeluxe/deluxecore
