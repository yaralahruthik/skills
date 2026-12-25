---
name: connect-cloudflare
description: Sign the user in to Cloudflare and put their site online at a free workers.dev address. Use when an Astro site isn't online yet.
---

Call the Skill tool with "site-checklist" first.

1. If the user has no Cloudflare account, send them to dash.cloudflare.com to make a free one. It needs no card. They should skip any offer of a paid plan.
2. Run `bunx cf auth login`, and tell them what to approve. Done when `bunx cf auth whoami` shows their account.
3. Run `bun run deploy`. If it says the account has no `workers.dev` address yet, ask them to open **Workers & Pages** in the dashboard once, then try again.
4. If `site.url` in `src/site.ts` is still `example.com`, set it to the new address and deploy again.
5. Push the changes to `main`. This is the last job that may do that without a pull request.

Done when the `workers.dev` address opens. Give the user the link: this is their first live page, hidden from search engines until launch.
