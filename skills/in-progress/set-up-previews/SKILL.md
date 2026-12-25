---
name: set-up-previews
description: Connect Cloudflare to GitHub so every pull request gets its own preview link and merging publishes the site. Use when changes to a site aren't previewed or published automatically.
---

Call the Skill tool with "site-checklist" first.

## 1. Connect them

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

## 2. Prove it once

1. Change a word on the placeholder page in a pull request.
2. Wait for Cloudflare's comment, and open its preview link. It must show the change and contain `noindex`.
3. Show the user the link and explain it: every change gets one, and the real site stays the same until they approve.
4. Merge when they say yes, and confirm that the live address now shows the change.

If a build fails, read its log with `bunx cf builds logs`.
