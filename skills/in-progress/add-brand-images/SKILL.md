---
name: add-brand-images
description: Make a site's favicon and the images shown when its pages are shared. Use when a site has no icon in the browser tab, or shared links show no picture or the wrong one.
---

Call the Skill tool with "site-checklist" first. It uses the logo from `site-plan.md` and the look in `DESIGN.md`.

1. **Favicon**: `public/favicon.svg` and `public/favicon.ico`. At 16 pixels only a simple shape or one letter stays readable, so simplify the logo.
2. **Default share image**: `public/share/default.png`, 1200 by 630 pixels, with the name and what the business does in large type.
3. **Pages with their own share image**: only the ones people are likely to share, such as a main service or a blog post. Pass it through `Base.astro` with its alternative text.

Build the images as small HTML pages with the site's fonts and take screenshots of them, using the browser on this computer. Look at each finished image once.

Done when every page has a share image that exists, and the preview link shows the new icon.
