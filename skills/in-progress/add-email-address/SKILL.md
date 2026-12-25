---
name: add-email-address
description: Set up a free address such as hello@example.com that forwards to the owner's inbox. Use when the user wants an email address on their domain and doesn't have one.
---

Call the Skill tool with "site-checklist" first.

1. **Look up the domain's MX records.** If there are any, the domain already has email: stop, and record the step as skipped. Email Routing would replace those records and cut off the mailbox.
2. Check that the owner's inbox is verified (`bunx cf email-routing addresses list`). If it isn't, add it with `bunx cf email-routing addresses create --email <address>`, and have the user press the button in Cloudflare's email.
3. Turn on Email Routing for the domain, and add a rule that forwards `hello@<domain>` to that inbox. Keep the records that Email Sending uses.
4. Ask the user to email the new address from a different account and find the message.

Tell them that it only receives: replies come from their usual address.
