---
name: connect-domain
description: Help a user buy a domain without paying for extras, or move one they own to Cloudflare without breaking their email or current site. Use when a site needs its own address, or a domain's nameservers are changing to Cloudflare.
---

Moving a domain touches things that work today: email, an old site, other tools. **Nothing the user relies on may stop working.** This job moves the domain's control panel to Cloudflare and leaves the old site up. The address starts showing the new site at launch, in `launch-site`.

Call the Skill tool with "site-checklist" first.

## 1. Own the domain

If the user has no domain yet, follow [`BUYING.md`](BUYING.md) **before they open any shop**: sellers push extras that this site doesn't need. A domain bought from Cloudflare is already there, so go straight to step 6.

Done when the user owns the domain.

## 2. Save what exists

Find the registrar (a WHOIS lookup shows it). Then write `records/dns-before.md` with every record the domain has now:

1. Ask the user for an export or a screenshot from their current DNS panel. This is the only complete source.
2. Look the records up yourself too: A, AAAA, CNAME, MX, TXT, NS, CAA and SRV, on the bare domain and on common names (`www`, `mail`, `autodiscover`, `_dmarc`, and the DKIM names their email provider uses).
3. Mark each record with what it's for. Email records (MX, SPF, DKIM, DMARC) get a warning: losing one stops mail.
4. Note the current nameservers, and whether DNSSEC is on.
5. Add an **Undo** section: the old nameservers, and where at the registrar to enter them.

Done when each record has a purpose, or you've asked the user about it.

## 3. Copy it to Cloudflare

Add the domain with `bunx cf zones create`, on the **Free** plan, then run `bunx cf dns records scan`. The scan misses records, so compare its result with your list line by line and add what's missing. Email records are never proxied. Records for the old site keep the same values.

Then ask Cloudflare's assigned nameservers directly (`dig @<nameserver> <name> <type>`), and compare each answer with the old one.

Done when every record matches.

## 4. Switch the nameservers

If DNSSEC is on, it must be turned off at the registrar first, and its old record given time to expire (up to a day or two). Otherwise the domain can go dark.

Then guide the user through their registrar's nameserver page: remove the old ones, add Cloudflare's two, save. Say what to expect. It usually takes minutes to a few hours, sometimes a day. Their site and email keep working during the change, because both sides hold the same records.

`bunx cf zones get -z <domain>` shows `active` when it's done. If the wait is long, save the state, and tell the user they can close the chat and come back.

Done when the domain is `active`.

## 5. Prove nothing broke

- The old site still opens.
- If the domain has email, the user sends one message out and gets one back.
- The DNS answers still match your list.

If anything is wrong, fix the record in Cloudflare. If you can't find the cause quickly, put the old nameservers back.

Done when all three hold.

## 6. Give previews clean links

1. In `cloudflare.config.ts`, add this beside `workersDev`:

   ```ts
   domains: [{ hostname: "preview.<domain>", production: false, previews: true }],
   ```

2. Set `site.url` in `src/site.ts` to `https://<domain>`.
3. Get this merged, because domain settings take effect only on a production deploy.
4. On the next pull request, check that its preview opens at `https://<branch>.preview.<domain>` and contains `noindex`. Slashes in branch names become hyphens. The first certificate can take a while.

Then tell the user in plain words: the domain is now on Cloudflare, nothing visitors see has changed, and the new site goes on it at launch. Anyone with a preview link can open it.
