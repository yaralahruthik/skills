---
name: launch-site
description: Finish, check and launch a marketing site on its own domain, then submit it to Google and Bing. Use when a site is ready to go live, or when the user asks about its SEO, AI answers, speed, accessibility, share images, privacy page or redirects.
---

Call the Skill tool with "site-checklist" first.

If the user asked about one part only, do that part from the file below that covers it, and stop there. A full launch takes every step, in two pull requests: one for steps 1 and 2, and one for the launch.

## 1. Finish the site

A subagent follows [`FINISHING.md`](FINISHING.md): favicon and share images, privacy page, redirects.

Done when each one exists or is recorded as skipped.

## 2. Check it

The same subagent follows [`CHECKS.md`](CHECKS.md): search engines, AI tools, accessibility, speed, links and phone layout. Then the user approves the pull request.

Done when every check passes and the pull request is merged.

## 3. Ask

Show the user the preview and a short summary: what was checked, what was fixed, what's left. Tell them what launching does, including that it replaces the old site if there is one. **Wait for a clear yes.**

## 4. Prepare the pull request

1. In `src/site.ts`, set `launched: true` and check `url`.
2. In `cloudflare.config.ts`, add `{ hostname: "<domain>", production: true, previews: false }` to `domains`, and set `workersDev: false`, so the site has one address.

Done when the build passes and nothing but these settings has changed.

## 5. Switch

1. Save the current A, AAAA and CNAME records for the bare domain and `www` in `records/dns-before.md`, under **Undo launch**. Remove the ones that point the bare domain at the old site. Touch no other records, and no email records at all.
2. Merge straight away, and watch the build. If it fails, put the saved records back first, then look for the cause.
3. Send `www` to the bare domain with a 301 redirect rule. It needs a proxied `www` record to work.
4. Take the old `workers.dev` hostname off the Turnstile widget, if there is a form.

## 6. Prove it's live

With one script:

- The bare domain, `www` and `http://` all end at `https://<domain>`.
- The home page has **no** `noindex` and has the right canonical address.
- `robots.txt`, the sitemap and the default share image open, a made-up address gives the 404 page, and one old address redirects.
- The home page opens for a visitor calling itself `GPTBot`.

Then the user sends one real message through the form and receives it. If the domain has email, they send and receive one message there too.

## 7. Tell the search engines

1. **Google Search Console**: the user signs in at search.google.com/search-console and adds the domain. You add the TXT record it asks for. They press verify and submit `https://<domain>/sitemap-index.xml`.
2. **Bing Webmaster Tools**: the user signs in and imports the site from Search Console. Some AI tools draw on Bing's index.

Done when both tools show the sitemap as received. Tell the user that search engines take days to weeks to show a new site, and that nobody can sell them a faster way in.

Congratulate the user, set "Next due" in the checklist to one month from today, and offer `add-analytics` if they have none yet.
