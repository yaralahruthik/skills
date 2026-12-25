# Working on this site

An Astro site on Cloudflare Workers, in TypeScript, styled with Tailwind. The owner may not be technical: explain in plain
words, and do the technical work for them.

## Before any change

1. Read `site-checklist.md`, including the rules at its top.
2. Read `site-plan.md` for what the site is for, and `DESIGN.md` for how it looks.

## Making a change

1. Start a branch from the latest `main` and open a pull request. Work on `main` directly
   only for the record files that the checklist rules name.
2. Run `bun run check` and `bun run build`. Both must pass.
3. Cloudflare comments on the pull request with a preview link. Open it, look at the change once
   on a phone width and once on a desktop width, then give the owner the link.
4. Merge only after the owner says yes. Merging to `main` publishes the site.

To undo a published change, revert its pull request in a new one.

## Saving tokens

- The main chat talks to the owner and hands each separate piece of work to one subagent, with a
  short brief. Independent pieces can run at the same time, each in its own Git worktree.
- Check each change once. This site has no test suite, and doesn't need one.

## Where things are

- `src/site.ts`: the site's name, address and launch switch.
- `src/pages/`: one file per page. A designed page keeps its words in its own file.
- `src/content/`: Markdown, for blog posts and other long text.
- `src/layouts/Base.astro`: titles, descriptions, sharing and structured data. Every page uses it.
- `src/styles/global.css`: the site's colors and fonts, which feed the Tailwind classes.
- `cloudflare.config.ts`: Cloudflare settings. This project uses `cf`, not Wrangler.
- `facts/`: sourced facts. Every claim on the site traces back to one.
- `copy/`: approved copy. Once a page is built, the page file is the current version.

## House rules

- TypeScript for all code. Tailwind classes for all styling, with a `<style>` block only for what
  Tailwind can't express.
- Bun only: `bun add`, `bun run`, `bunx`.
- Every page gets its own title and description through `Base.astro`.
- Structured data repeats only what the page itself says.
- Secrets stay in Cloudflare or in `.dev.vars`, which Git ignores.
