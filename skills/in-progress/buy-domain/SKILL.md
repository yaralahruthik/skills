---
name: buy-domain
description: Help the user choose and buy a domain name without paying for extras they don't need. Use when the user wants a domain or asks what to pick at a domain seller's checkout.
---

Call the Skill tool with "site-checklist" first. If the user already owns a domain, tick the step and go to `move-domain`.

## 1. Before they open any shop

Tell the user this:

> You need one thing: the domain name. Sellers will offer you a lot more on the way to checkout, often already ticked. Say no to all of it.

Go through what to decline, because this site already has it for free or doesn't need it:

- hosting, a website builder or WordPress
- an SSL certificate or "site security"
- email or Microsoft 365 (`add-email-address` can add a free `hello@` address)
- "premium" DNS, backups, SEO tools or a logo maker
- extra endings (`.net`, `.co`), unless they want them for their own reasons
- several years up front

## 2. Choose the name

Offer three to five names nobody owns yet: short, easy to say on the phone, and easy to spell. `bunx cf registrar registrations check <domain>` shows whether one is available.

Check two things with the seller:

- **The renewal price**, which is often much higher than the first year's offer.
- **Privacy for their name and address** in the public record. Many sellers include it for free. Prefer one that does.

Recommend Cloudflare Registrar when it sells that ending: it charges cost price, sells no extras, and the domain starts on Cloudflare, so `move-domain` isn't needed. Record `move-domain` as skipped in that case.

## 3. The user buys it

They make the purchase themselves. Tell them the price and the renewal price first, and that this is the only thing in the whole project that costs money. Suggest turning on automatic renewal, so the site never goes dark over a missed email.

Done when a WHOIS lookup shows the domain as registered.
