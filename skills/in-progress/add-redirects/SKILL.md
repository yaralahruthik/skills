---
name: add-redirects
description: Send a site's old page addresses to the right new pages. Use when a new site replaces an old one, or when a page's address changes.
---

Call the Skill tool with "site-checklist" first. If there's no old site, record it as skipped.

1. Take the old addresses from `site-plan.md` and `facts/old-site.md`. If those don't exist, read the old site's sitemap and links.
2. Add one line for each to `public/_redirects`: the old path, the new path, `301`. Pick the page that answers the same need, or the closest one that helps. The home page is the last resort.
3. On the preview link, run one script that requests every old address and prints where it ends. Fix any that doesn't end on a working page.

Done when every old address ends on a page that opens.
