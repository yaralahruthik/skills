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

## 3. Set up (solo, in this order, needs 1)

`install-tools`

- [ ] 3.1 Bun, Git and `gh` installed

`create-site`

- [ ] 3.2 Astro site with TypeScript and Tailwind created, and it builds
- [ ] 3.3 Search foundation in: titles, descriptions, canonical addresses, sitemap, `robots.txt`, structured data, hidden from search engines until launch

`connect-github`

- [ ] 3.4 Signed in to GitHub (you), private repo created, everything pushed

`connect-cloudflare`

- [ ] 3.5 Signed in to Cloudflare (you)
- [ ] 3.6 Placeholder site live on `workers.dev`

`set-up-previews`, branch `set-up-previews`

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

## 5. Domain (solo, in this order, needs 3)

`buy-domain`

- [ ] 5.1 Domain owned (you)

`move-domain`

- [ ] 5.2 Every current DNS record saved in `records/dns-before.md`, email records marked, undo steps written
- [ ] 5.3 Records copied to Cloudflare and compared with the originals
- [ ] 5.4 Nameservers changed at the registrar (you)
- [ ] 5.5 Domain active, old site and existing email still working

`add-preview-domain`, branch `add-preview-domain`

- [ ] 5.6 Previews working at `<branch>.preview.<domain>`, hidden from search

## 6. Form (optional, needs 5)

`set-up-email`

- [ ] 6.1 Inbox for messages verified (you)
- [ ] 6.2 Email Sending on for the domain

`add-form` (needs 4.5 and 6.2), branch `add-form`

- [ ] 6.3 Form in place with Turnstile and a honeypot, working on the preview link
- [ ] 6.4 Form approved and merged (you)
- [ ] 6.5 Real message sent from the published site arrived in the inbox (you)

`add-email-address` (optional, only if the domain has no email)

- [ ] 6.6 Free `hello@` address forwards to the owner's inbox

## 7. Get ready and launch (needs 4 and 5)

These three are parallel, each on a branch named after its skill.

- [ ] 7.1 `add-brand-images`: favicon and share images, merged (you)
- [ ] 7.2 `add-privacy-page`: privacy page, merged (you)
- [ ] 7.3 `add-redirects`: old addresses lead to the new pages, merged (you), or "no old site"

These two come after 7.1 to 7.3 and section 6, and are parallel with each other, each on a branch named after its skill.

- [ ] 7.4 `check-search`: titles, descriptions and structured data right on every page, AI crawlers allowed
- [ ] 7.5 `check-quality`: accessibility, speed, links and phone layout pass

`launch-site` (solo, needs 7.1 to 7.5), branch `launch-site`

- [ ] 7.6 Launch approved (you)
- [ ] 7.7 Domain switched to the new site, search engines let in
- [ ] 7.8 Live site and live form working

After launch (parallel):

- [ ] 7.9 `add-analytics`: PostHog or Cloudflare Web Analytics receiving visits
- [ ] 7.10 `submit-to-search`: added to Google Search Console and Bing, sitemap sent (you)

## 8. Maintain (needs 7.8, repeats)

`maintain-site`, which runs `check-live-site` and then `update-packages`, branch `update-packages/<date>`

- Last run: never
- Next due: one month after launch
