---
name: set-up-site
description: Set up a new Astro site with TypeScript and Tailwind on GitHub and Cloudflare, with a preview link for every pull request. Use when a site plan is ready and there is no project yet, or when a site's changes aren't previewed or published automatically.
---

Call the Skill tool with "site-checklist" first.

Get an almost empty site live first. Once the whole path works, from an edit to a published page, everything after it is a small and safe change. A subagent does step 2. The rest needs the user, so it stays in the orchestrating chat. Skip whatever an existing project already has.

## 1. Install the tools

Check what is already there. Install what's missing, telling the user in a few words what each one is for:

- **Bun** runs the project. Use the official installer from bun.com for their system.
- **Git** records every version. Mac: `xcode-select --install`, which opens a window the user must accept. Windows: Git for Windows, through `winget`.
- **GitHub CLI** (`gh`) lets you work with GitHub for them. Mac without Homebrew: the `.pkg` from the project's GitHub releases page. Windows: `winget`.

Cloudflare's tool, `cf`, comes with the project itself.

Done when each prints its version in a new shell. If this session still can't find a tool after that, have the user quit Claude, open it again and come back to this folder.

## 2. Create the project

In the project folder, keeping what's there (`site-plan.md`, `facts/`, `copy/`, the checklist):

1. Create a minimal Astro project in a temporary folder with `bun create astro@latest`, without Git, and move its files in.
2. Add `@astrojs/cloudflare`, `@astrojs/sitemap`, `tailwindcss` and `@tailwindcss/vite`. Add `cf`, `@astrojs/check` and `typescript@6` as development dependencies (`astro check` doesn't support TypeScript 7).
3. Copy everything in [`files/`](files/) over the project, and delete `astro.config.mjs`, which `astro.config.ts` replaces. Save `AGENTS.template.md` as `AGENTS.md`, replacing the one Astro made, and add a `CLAUDE.md` containing `@AGENTS.md`.
4. Fill in the capitals: `SITE_NAME` (lowercase, with hyphens), `SITE_TITLE`, `COMPATIBILITY_DATE` (today) and `SITE_ADDRESS` (the domain if the plan has one, and otherwise `example.com` until step 4 has the real address).
5. Add these scripts to `package.json`: `"check": "astro check"`, `"deploy": "cf deploy"`.
6. Add `.cloudflare/`, `.dev.vars*` and `.env*` to `.gitignore`.

The starter files already put a title, description, canonical address and sharing tags on every page, and add a sitemap, `robots.txt` and a switch that hides the site until launch.

On the home page, pass `Base.astro` structured data with the schema.org type that fits: `LocalBusiness` or a subtype for a place people visit, otherwise `Organization`. Use only facts from the fact sheet.

Done when `bun run check` and `bun run build` pass, and the built home page contains `noindex`.

## 3. Put it on GitHub

1. **Sign in.** If the user has no account, send them to github.com to make a free one, and suggest turning on two-factor sign-in. Then start `gh auth login --web --git-protocol https`, and tell them which code to type and which button to press.
2. **Set the name on their work.** If Git has no name and email set, set them for this project only. Use the GitHub no-reply address, so their real one stays private.
3. **Push.** Start Git on a branch called `main` if the project isn't using it yet. Check that no secret or personal file is included, commit, then run `gh repo create --private --source . --push`.

Done when the repo is on GitHub, private, with everything in it. Explain it in one sentence: GitHub keeps every version of the site, so nothing gets lost and any change can be undone.

## 4. Put it online

1. If the user has no Cloudflare account, send them to dash.cloudflare.com to make a free one. It needs no card. They should skip any offer of a paid plan.
2. Run `bunx cf auth login`, and tell them what to approve. Done when `bunx cf auth whoami` shows their account.
3. Run `bun run deploy`. If it says the account has no `workers.dev` address yet, ask them to open **Workers & Pages** in the dashboard once, then try again.
4. If `site.url` in `src/site.ts` is still `example.com`, set it to the new address and deploy again.
5. Push the changes to `main`. From here on, only record files go there without a pull request.

Done when the `workers.dev` address opens. Give the user the link: this is their first live page, hidden from search engines until launch.

## 5. Connect Cloudflare to GitHub

This is the user's step, because GitHub must hear it from them. Send them to **Workers & Pages** in the Cloudflare dashboard, then the site's name, then **Settings**, then **Builds**, then **Connect**. Tell them to:

1. Choose GitHub, sign in, and give access to **this repository only**.
2. Pick the repository, with `main` as the production branch.
3. Fill in the commands exactly:
   - Build command: leave empty (the other two commands build the site)
   - Deploy command: `bunx cf deploy`
   - Preview command: `bunx cf previews deploy`
4. Turn on preview builds, then save.

Labels on that screen can change, so work from what the user sees. Then read the settings back (`bunx cf workers get <name>` gives the tag that `bunx cf builds workers get <tag>` needs), and fix any difference with `bunx cf builds workers edit`.

The commands matter. Cloudflare's defaults use Wrangler, which this project doesn't have.

## 6. Prove the whole path

1. Change a word on the placeholder page in a pull request.
2. Wait for Cloudflare's comment, and open its preview link. It must show the change and contain `noindex`.
3. Show the user the link and explain it: every change gets one, and the real site stays the same until they approve.
4. Merge when they say yes, and confirm that the live address now shows the change.

Done when both directions work. If a build fails, read its log with `bunx cf builds logs`.
