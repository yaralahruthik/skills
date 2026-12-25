---
name: move-domain
description: Move a domain the user already owns to Cloudflare without breaking their email or current site. Use when changing a domain's nameservers to Cloudflare, or before giving a Cloudflare site its own address.
---

Moving a domain touches things that work today: email, an old site, other tools. **Nothing the user relies on may stop working.** This job moves the domain's control panel to Cloudflare and leaves the old site up. The address starts showing the new site at launch, in `launch-site`.

Call the Skill tool with "site-checklist" first.

## 1. Save what exists

Find the registrar (a WHOIS lookup shows it). Then write `records/dns-before.md` with every record the domain has now:

1. Ask the user for an export or a screenshot from their current DNS panel. This is the only complete source.
2. Look the records up yourself too: A, AAAA, CNAME, MX, TXT, NS, CAA and SRV, on the bare domain and on common names (`www`, `mail`, `autodiscover`, `_dmarc`, and the DKIM names their email provider uses).
3. Mark each record with what it's for. Email records (MX, SPF, DKIM, DMARC) get a warning: losing one stops mail.
4. Note the current nameservers, and whether DNSSEC is on.
5. Add an **Undo** section: the old nameservers, and where at the registrar to enter them.

Done when each record has a purpose, or you've asked the user about it.

## 2. Copy it to Cloudflare

Add the domain with `bunx cf zones create`, on the **Free** plan, then run `bunx cf dns records scan`. The scan misses records, so compare its result with your list line by line and add what's missing. Email records are never proxied. Records for the old site keep the same values.

Then ask Cloudflare's assigned nameservers directly (`dig @<nameserver> <name> <type>`), and compare each answer with the old one.

Done when every record matches.

## 3. Switch the nameservers

If DNSSEC is on, it must be turned off at the registrar first, and its old record given time to expire (up to a day or two). Otherwise the domain can go dark.

Then guide the user through their registrar's nameserver page: remove the old ones, add Cloudflare's two, save. Say what to expect. It usually takes minutes to a few hours, sometimes a day. Their site and email keep working during the change, because both sides hold the same records.

`bunx cf zones get -z <domain>` shows `active` when it's done. If the wait is long, save the state, and tell the user they can close the chat and come back.

## 4. Prove nothing broke

- The old site still opens.
- If the domain has email, the user sends one message out and gets one back.
- The DNS answers still match your list.

If anything is wrong, fix the record in Cloudflare. If you can't find the cause quickly, put the old nameservers back.

Then tell the user in plain words: the domain is now on Cloudflare, nothing visitors see has changed, and the new site goes on it at launch.
