---
name: check-quality
description: Check a site's accessibility, speed, links and phone layout, and fix what's wrong. Use when a site is slow, hard to use on a phone, or about to launch.
---

Call the Skill tool with "site-checklist" first.

Pages that share a layout share their problems, so check **the home page and one page of each other kind**.

1. **Lighthouse** with phone settings on the preview link. It covers speed and most of accessibility. Save the report to a file, and read only the scores and the failed audits. Aim for 90 or more in every category and the main content within 2.5 seconds. SEO scores low because previews are hidden from search, which is expected.
2. **Links**: one script over every page that prints only the broken links, images and anchors.
3. **Phone**: at 360 pixels wide, no sideways scrolling. The same script can compare the page's width with the screen's.
4. **Keyboard**: tab through the home page once. Everything clickable is reachable, and the focus is visible.
5. **Claims**: each one on the page traces to `facts/`. Remove or correct any that doesn't.

Fix what you find in this job's pull request, then rerun only the check that failed. Give the user the scores and what you fixed in a few lines.
