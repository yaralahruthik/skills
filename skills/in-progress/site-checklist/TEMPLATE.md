# Site checklist

What's done, what's next, and who is doing it. Every skill reads this first and updates it last.

## Rules

- **Done means proven.** Tick a step only with its evidence after it: a link, a file or a test
  result. That settles it, so nobody checks it again unless it changes. `- [x] 3.6 Placeholder site live (https://...)`
- **Skipped steps count as settled.** `- [x] 6.6 skipped: already has email on the domain`
- **(you)** steps belong to the owner. Explain them, wait, then check the result.
- **(solo)** jobs run with nothing else in their section. **(parallel)** jobs can each go to a different agent.
- **One job, one branch, one pull request.** The branch name beside a skill is the claim. Push it
  before starting work. If the push is rejected, or the branch is already on GitHub, the job is taken.
- **Never overwrite.** Agents on the same computer each work in their own Git worktree.
- **Save as you go.** Before GitHub is set up, save to files after every step. After that, commit
  and push after every step.
- **Ticks travel with the work.** Tick steps inside the job's own pull request, so merging it marks
  them done. If two jobs changed this file, keep both sets of ticks.
- **Record files can go straight to `main`** once GitHub is set up: this file, `site-plan.md`, `facts/` and
  `copy/`. Pull first. Everything else needs a pull request that the owner approves.
- **No secrets here.** No passwords, keys or tokens.
- **Nothing here costs money, except the domain name itself.** If a screen asks for a card or a
  paid plan, stop: it's the wrong option.

## 1. Plan (solo)

`plan-site`

- [ ] 1.1 Project folder and this checklist created
- [ ] 1.2 Product, buyers and competitors researched, saved in `facts/`
- [ ] 1.3 Interview finished
- [ ] 1.4 Old site's pages and addresses listed, or "no old site"
- [ ] 1.5 `site-plan.md` written
- [ ] 1.6 Site plan approved (you)

## 2. Copy (needs 1)

`write-copy`, home page first. Other pages are parallel once 3.4 is done, branch `copy/<page>`.

- [ ] 2.1 Home page copy written, every claim sourced, saved in `copy/home.md`
- [ ] 2.2 Home page copy approved (you)

<!-- plan-site adds one line per page:
- [ ] 2.3 <Page> copy written and approved (you) -->

## 3. Set up (solo, needs 1)

`set-up-site`, branch `set-up-site` from 3.8

- [ ] 3.1 Bun, Git and `gh` installed
- [ ] 3.2 Astro site with TypeScript and Tailwind created, and it builds
- [ ] 3.3 Search foundation in: titles, descriptions, canonical addresses, sitemap, `robots.txt`, structured data, hidden from search engines until launch
- [ ] 3.4 Signed in to GitHub (you), private repo created, everything pushed
- [ ] 3.5 Signed in to Cloudflare (you)
- [ ] 3.6 Placeholder site live on `workers.dev`
- [ ] 3.7 Cloudflare connected to the GitHub repo (you)
- [ ] 3.8 A pull request gets its own preview link, and merging it publishes the site

## 4. Design (needs 3, and the page's copy)

`design-page` for the home page (solo), branch `design-page/home`

- [ ] 4.1 Home page directions built
- [ ] 4.2 Direction chosen (you)
- [ ] 4.3 Look saved in `DESIGN.md`
- [ ] 4.4 Home page finished, with the 404 page to match
- [ ] 4.5 Home page approved and merged (you)

`design-page` for other pages (parallel, after 4.5), branch `design-page/<page>`

<!-- plan-site adds one line per page:
- [ ] 4.6 <Page> designed, approved and merged (you) -->

`design-section` (optional, parallel), branch `design-section/<page>-<section>`

<!-- design-section adds one line per section:
- [ ] 4.7 <Page>, <section> redesigned, approved and merged (you) -->

## 5. Domain (solo, needs 3)

`connect-domain`, branch `connect-domain`

- [ ] 5.1 Domain owned (you)
- [ ] 5.2 Every current DNS record saved in `records/dns-before.md`, email records marked, undo steps written
- [ ] 5.3 Records copied to Cloudflare and compared with the originals
- [ ] 5.4 Nameservers changed at the registrar (you)
- [ ] 5.5 Domain active, old site and existing email still working
- [ ] 5.6 Previews working at `<branch>.preview.<domain>`, hidden from search

## 6. Form (solo, optional, needs 4.5 and 5)

`add-form`, branch `add-form`

- [ ] 6.1 Inbox for messages verified (you)
- [ ] 6.2 Email Sending on for the domain
- [ ] 6.3 Form in place with Turnstile and a honeypot, working on the preview link
- [ ] 6.4 Form approved and merged (you)
- [ ] 6.5 Real message sent from the published site arrived in the inbox (you)
- [ ] 6.6 Free `hello@` address forwards to the owner's inbox (optional, only if the domain has no email)

## 7. Launch (solo, needs 4, 5 and 6)

`launch-site`, branch `launch-prep`, then branch `launch-site` from 7.7

- [ ] 7.1 Favicon and share images made
- [ ] 7.2 Privacy page written
- [ ] 7.3 Old addresses lead to the new pages, or "no old site"
- [ ] 7.4 Titles, descriptions and structured data right on every page, AI crawlers allowed
- [ ] 7.5 Accessibility, speed, links and phone layout pass
- [ ] 7.6 All of the above approved and merged (you)
- [ ] 7.7 Launch approved (you)
- [ ] 7.8 Domain switched to the new site, search engines let in
- [ ] 7.9 Live site and live form working
- [ ] 7.10 Added to Google Search Console and Bing, sitemap sent (you)

`add-analytics` (optional, after 7.9), branch `add-analytics`

- [ ] 7.11 PostHog or Cloudflare Web Analytics receiving visits

## 8. Maintain (solo, needs 7.9, repeats)

`maintain-site`, branch `maintain-site/<date>`

- Last run: never
- Next due: one month after launch
