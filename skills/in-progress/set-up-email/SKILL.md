---
name: set-up-email
description: Let a website on Cloudflare send email to its owner for free, by verifying their inbox and turning on Email Sending. Use when a site needs to send email, before adding a contact form.
---

Call the Skill tool with "site-checklist" first.

## 1. Verify the inbox

Ask which inbox should get messages. Add it with `bunx cf email-routing addresses create --email <address>`. The user opens Cloudflare's email and presses the verify button. Suggest checking spam.

A verified address is what makes this free on every plan.

Done when `bunx cf email-routing addresses list` shows it as verified.

## 2. Turn on sending

Turn on Email **Sending** for the domain with `bunx cf email-sending subdomains create --name <domain> -z <domain>`, and check that its DNS records are ready.

Email **Routing** is a different product: it receives mail, takes over the domain's MX records, and would cut off an existing mailbox. Leave it alone here.

Done when Cloudflare shows the sending domain as ready, and the domain's existing MX records haven't changed.
