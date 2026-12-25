---
name: create-site
description: Create a new marketing site project with Astro, TypeScript and Tailwind, ready for search engines and Cloudflare. Use when a site plan is ready and there is no project yet.
---

Call the Skill tool with "site-checklist" first.

It makes an almost empty site with the whole foundation in place, so that everything after it is a small and safe change.

## 1. Create the project

In the project folder, keeping what's there (`site-plan.md`, `facts/`, `copy/`, the checklist):

1. Create a minimal Astro project in a temporary folder with `bun create astro@latest`, without Git, and move its files in.
2. Add `@astrojs/cloudflare`, `@astrojs/sitemap`, `tailwindcss` and `@tailwindcss/vite`. Add `cf`, `@astrojs/check` and `typescript@6` as development dependencies (`astro check` doesn't support TypeScript 7).
3. Copy everything in [`files/`](files/) over the project, and delete `astro.config.mjs`, which `astro.config.ts` replaces. Save `AGENTS.template.md` as `AGENTS.md`, replacing the one Astro made, and add a `CLAUDE.md` containing `@AGENTS.md`.
4. Fill in the capitals: `SITE_NAME` (lowercase, with hyphens), `SITE_TITLE`, `COMPATIBILITY_DATE` (today) and `SITE_ADDRESS` (the domain if the plan has one, and otherwise `example.com` until `connect-cloudflare` has the real address).
5. Add these scripts to `package.json`: `"check": "astro check"`, `"deploy": "cf deploy"`.
6. Add `.cloudflare/`, `.dev.vars*` and `.env*` to `.gitignore`.

## 2. Describe the business

The starter files already put a title, description, canonical address and sharing tags on every page, and add a sitemap, `robots.txt` and a switch that hides the site until launch.

On the home page, pass `Base.astro` structured data with the schema.org type that fits: `LocalBusiness` or a subtype for a place people visit, otherwise `Organization`. Use only facts from the fact sheet.

Done when `bun run check` and `bun run build` pass, and the built home page contains `noindex`.
