---
name: add-form
description: Add a contact form that emails the owner for free, protected by Turnstile and a honeypot, and set up a free address on the domain. Use when a site on Cloudflare needs a contact or lead form, or the user wants an address such as hello@example.com.
---

A form that loses messages is worse than no form. This one has a fixed inbox, two bot checks, and a way out for the visitor when sending fails.

Call the Skill tool with "site-checklist" first. If the user only wants an email address on their domain, do step 7 alone.

**What it does**: the owner gets an email for each message, and pressing reply answers the visitor. **What it leaves out**: automatic replies to visitors (Cloudflare charges for sending to unverified addresses), a mailing list, and stored copies of messages. Tell the user if they expected any of these.

A subagent does steps 3 and 5. The rest needs the user or their account, so it stays in the orchestrating chat.

## 1. Verify the inbox

Ask which inbox should get messages, and which address the user is happy to show in public. Add the inbox with `bunx cf email-routing addresses create --email <address>`. The user opens Cloudflare's email and presses the verify button. Suggest checking spam.

A verified address is what makes this free on every plan.

Done when `bunx cf email-routing addresses list` shows it as verified.

## 2. Turn on sending

Turn on Email **Sending** for the domain with `bunx cf email-sending subdomains create --name <domain> -z <domain>`, and check that its DNS records are ready.

Email **Routing** is a different product: it receives mail, takes over the domain's MX records, and would cut off an existing mailbox. Leave it alone here.

Done when Cloudflare shows the sending domain as ready, and the domain's existing MX records haven't changed.

## 3. Build the form

1. Copy everything in [`files/src/`](files/src/) into the project's `src/`.
2. Merge [`files/cloudflare.config.additions.ts`](files/cloudflare.config.additions.ts) into `cloudflare.config.ts`, filling in the capitals. Step 4 gives you the site key.
3. Put `<ContactForm />` where the site plan wants it, and fit its Tailwind classes to `DESIGN.md`. Keep the field names, the honeypot and the status line.
4. Fit the wording in `src/form-messages.ts` to the site's voice.
5. Add a field only if the owner will use it: each one costs replies. A new field needs a length limit in `contact.ts` and a line in the email.

## 4. Create the Turnstile check

Create a widget in `managed` mode for the domain and for the site's `workers.dev` hostname. A domain covers its subdomains.

The command prints a secret key. Send its output to a file outside the project, read the site key from there, store the secret with `bunx cf workers secrets update TURNSTILE_SECRET --worker <name> --type secret_text`, then delete the file. Do this without printing the secret. Store it just before step 6 merges, so a deploy in between can't drop it.

## 5. Try it once

`contact.ts` is already tested against bots, bad input, other sites' requests and failed sends, so leave its checks as they are. If you had to change them, send one request without a Turnstile token and expect `blocked`.

On the preview link, fill in the form and send it. Done when "Message sent" appears.

Previews use Cloudflare's test keys and send no email, so anyone can try the form safely. Tell the user this, or they'll wait for a message that isn't coming.

## 6. Publish, then prove it for real

Get the pull request approved and merged. Then ask the user to send a real message from the published site, find it in their inbox, and press reply to check that it goes to the visitor's address. If it lands in spam, have them mark it as safe.

Done when the user has seen the message. If nothing arrives, look at the Worker's logs for "Contact form email failed".

## 7. Offer a free address

If the domain has no email, offer a free `hello@<domain>` that forwards to the owner's inbox.

1. **Look up the domain's MX records.** If there are any, the domain already has email: stop, and record the step as skipped. Email Routing would replace those records and cut off the mailbox.
2. Check that the owner's inbox is verified (`bunx cf email-routing addresses list`). If it isn't, add it with `bunx cf email-routing addresses create --email <address>`, and have the user press the button in Cloudflare's email.
3. Turn on Email Routing for the domain, and add a rule that forwards `hello@<domain>` to that inbox. Keep the records that Email Sending uses.
4. Ask the user to email the new address from a different account and find the message.

Tell them that it only receives: replies come from their usual address.
