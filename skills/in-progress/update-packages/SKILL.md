---
name: update-packages
description: Update a site's packages safely, security fixes first. Use for a security warning, or when the user asks to update their site's dependencies.
---

Nobody is asking for something new. An update earns its place by leaving the site looking and working exactly as it did.

Call the Skill tool with "site-checklist" first.

## 1. Sort what's out of date

Run `bun outdated` and `bun audit`, and sort the results:

- **Security**: a known problem in something the published site uses. Do it first, in its own pull request, and tell the user today.
- **Small**: patch and minor updates. All of them go together in one pull request.
- **Major**: one pull request each. Keep packages that must move together in the same one, such as Astro and its Cloudflare adapter.

A problem in a build-only tool can go with the small updates. Say so, so that a long audit list doesn't alarm anyone. If nothing is out of date, record the run and stop.

## 2. Update

For each pull request:

1. Build `main` and keep a copy of the built pages.
2. For a major update, read its upgrade guide for what applies to this site.
3. Update with `bun update` or `bun add <package>@<version>`, and commit `bun.lock` with it. Keep `typescript` on the version that `astro check` supports.
4. Run `bun run check` and `bun run build`, then compare the text and head tags of the new pages with the copy, using a script that ignores generated file names. Every difference needs an explanation.
5. Look at the home page on the preview link, once on a phone width and once on a desktop width. If Astro, the adapter or `cf` changed, also send the form once.

Move `compatibilityDate` in `cloudflare.config.ts` only in a pull request of its own, after reading what changed between the two dates. The old date keeps working.

If an update needs a big rewrite, leave it out. Tell the user what it would bring, what it would take, and whether waiting is safe.

## 3. Hand over

For each pull request, give the user the preview link and two sentences: what changed, and that the site looks and works the same. Merge when they say yes, one at a time, and open the live site after each. If something breaks, revert that pull request straight away, then look for the cause.

Merging is always the user's decision, even for a security update.
