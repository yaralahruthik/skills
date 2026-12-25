---
name: add-preview-domain
description: Give a site's pull request previews clean links on its own domain, such as new-header.preview.example.com. Use when the domain is on Cloudflare and previews still use workers.dev links.
---

Call the Skill tool with "site-checklist" first.

1. In `cloudflare.config.ts`, add this beside `workersDev`:

   ```ts
   domains: [{ hostname: "preview.<domain>", production: false, previews: true }],
   ```

2. Set `site.url` in `src/site.ts` to `https://<domain>`.
3. Get this merged, because domain settings take effect only on a production deploy.
4. On the next pull request, check that its preview opens at `https://<branch>.preview.<domain>` and contains `noindex`. Slashes in branch names become hyphens. The first certificate can take a while.

Tell the user that anyone with a preview link can open it.
