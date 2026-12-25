---
name: maintain-site
description: Check that a published marketing site still works, and update its packages safely. Use for monthly upkeep, a security warning, or when something on the live site seems broken.
---

Nobody is asking for something new. An update earns its place by leaving the site looking and working exactly as it did.

Call the Skill tool with "site-checklist" first. A subagent does steps 1 to 3, except where a step asks the user for something.

## 1. Check the live site first

This tells old problems from new ones.

1. With one script, open every page in the sitemap and every link on them. Print only what fails.
2. Ask the user to send a message through the form and see it arrive.
3. Look up when the domain expires, and ask the user to check that automatic renewal is on.
4. Read the errors in the Worker's recent logs, and the result of the last build.

Report what's broken and what you'd fix first. Fix it, in its own pull request, before you update anything. If the user came only about something broken, stop here.

## 2. Sort what's out of date

Run `bun outdated` and `bun audit`, and sort the results:

- **Security**: a known problem in something the published site uses. Do it first, in its own pull request, and tell the user today.
- **Small**: patch and minor updates. All of them go together in one pull request.
- **Major**: one pull request each. Keep packages that must move together in the same one, such as Astro and its Cloudflare adapter.

A problem in a build-only tool can go with the small updates. Say so, so that a long audit list doesn't alarm anyone. If nothing is out of date, record the run and stop.

## 3. Update

For each pull request:

1. Build `main` and keep a copy of the built pages.
2. For a major update, read its upgrade guide for what applies to this site.
3. Update with `bun update` or `bun add <package>@<version>`, and commit `bun.lock` with it. Keep `typescript` on the version that `astro check` supports.
4. Run `bun run check` and `bun run build`, then compare the text and head tags of the new pages with the copy, using a script that ignores generated file names. Every difference needs an explanation.
5. Look at the home page on the preview link, once on a phone width and once on a desktop width. If Astro, the adapter or `cf` changed, also send the form once.

Move `compatibilityDate` in `cloudflare.config.ts` only in a pull request of its own, after reading what changed between the two dates. The old date keeps working.

If an update needs a big rewrite, leave it out. Tell the user what it would bring, what it would take, and whether waiting is safe.

## 4. Hand over

For each pull request, give the user the preview link and two sentences: what changed, and that the site looks and works the same. Merge when they say yes, one at a time, and open the live site after each. If something breaks, revert that pull request straight away, then look for the cause.

Merging is always the user's decision, even for a security update.

## 5. Record it

Update the upkeep record in the checklist: the date, the pull request links, anything put off and why, and the next due date, one month from now.
