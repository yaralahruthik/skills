# Skills repo conventions

Agent skills, published as a Claude Code plugin and documented at
https://skills.iamyhr.com. Structure modelled on
[mattpocock/skills](https://github.com/mattpocock/skills); see `ATTRIBUTION.md`.

## Layout

- `skills/<bucket>/<skill-name>/SKILL.md`: one folder per skill. Buckets so far:
  - `copywriting/`: inspired by Robert W. Bly's _The Copywriter's Handbook_.
  - `in-progress/` (create when needed): not shipped in the plugin.
- `.claude-plugin/plugin.json`: its `skills` array lists exactly the shipped
  skills. `marketplace.json` is the repo's own marketplace. Run
  `claude plugin validate . --strict` after touching either.
- `site/`: the Starlight docs site (see "Site" below).
- `scripts/link-skills.sh`: symlinks every shipped skill into `~/.claude/skills`
  and `~/.agents/skills` for local use.

## Adding or changing a skill

Every shipped skill needs all five of these, kept in step:

1. `skills/<bucket>/<name>/SKILL.md`, with `name` and `description` frontmatter.
2. An entry in `.claude-plugin/plugin.json` `skills`.
3. A line in `skills/<bucket>/README.md` and the top-level `README.md`, the name
   linked to its `SKILL.md`, grouped into **User-invoked** / **Model-invoked**.
4. A docs page at `site/src/content/docs/<bucket>/<name>.mdx` with the sections
   **What it does**, **When to reach for it**, **Common questions**, **It's
   working if**, ending with the skill source embedded via `?raw` import.
5. An option in the `Skill` dropdown of
   `.github/ISSUE_TEMPLATE/improve-skill.yml`.

Invocation: a user-invoked skill sets `disable-model-invocation: true` and has a
short human-facing description. A model-invoked skill omits it and its
description carries trigger phrasing ("Use when the user wants...").

A skill that depends on another says `Call the Skill tool with "<name>"`; it does
not link across skill folders.

## Releasing

The plugin is `yhr` (skills run as `/yhr:<skill>`) in the `iamyhr` marketplace.
Users only receive a change when `version` in `.claude-plugin/plugin.json` goes
up, so:

- A commit that changes a shipped skill (its `SKILL.md`, or adding, removing or
  renaming one) bumps `version` in the same commit and adds an entry to
  `CHANGELOG.md`. Patch for wording fixes, minor for new skills or changed
  behaviour.
- Site, README and repo-only changes do not bump it.
- Set `version` only in `plugin.json`, never in the `marketplace.json` entry.
- Treat a skill's name as permanent. If one must change, do it in a minor
  release and say so in the changelog.
- Renaming the plugin breaks installs unless `marketplace.json` `renames` maps
  the old name to the new one. That map is append-only.

## Copywriting skills and the book

- Restate Bly's principles in our own words, shaped as instructions an agent can
  follow. Do not paste passages from the book or the user's highlights verbatim
  into a skill. A short quote is fine when the wording itself matters: put it in
  quotation marks and credit Bly.
- End every copywriting `SKILL.md` with:
  `Source: ideas adapted from Robert W. Bly, _The Copywriter's Handbook_ (4th ed.). See ATTRIBUTION.md.`
- Keep skills small and composable; one job per skill.

Any page that links the book uses the referral link (https://link.amazon/B0ijAXUYR) and carries the
disclosure "As an Amazon Associate I earn from qualifying purchases." on the same page.

## Prose style

No em-dashes anywhere in this repo's prose. Rewrite the sentence with a comma,
colon, period or parentheses instead of substituting a character.

## Site

Astro Starlight in `site/`, Bun as package manager, deployed with the `cf` CLI
(`cloudflare.config.ts`, no Wrangler) as a static-assets Worker on
`skills.iamyhr.com`. Branding (palette, Manrope) mirrors `iamyhr.com`; tokens
live in `site/src/styles/brand.css`. `cd site && bun run build` verifies.

Pushing to `main` deploys: Cloudflare Workers Builds runs `bun run build`, then
`bunx cf deploy ./dist`, in `site/`. Keep its deploy command on `cf`: the
default `npx wrangler deploy` would open a pull request adding a Wrangler
config. `cd site && bun run deploy` still ships by hand.

The site is public and indexed. `site/public/robots.txt` points crawlers at the
sitemap that `@astrojs/sitemap` builds.

## Contributions

Outside contributions are issues that improve an existing skill, nothing else
(see `CONTRIBUTING.md`). Blank issues are off, and the GitHub repo settings
limit pull requests to collaborators (`pull_request_creation_policy:
collaborators_only`), so only the owner can open one, for example while working
on a new set of skills. The docs site has no "Edit page" link; do not add
Starlight's `editLink` back.
