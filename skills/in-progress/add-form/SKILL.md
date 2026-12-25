---
name: add-form
description: Add a contact form that emails the owner for free, protected by Turnstile and a honeypot. Use when a site on Cloudflare needs a contact, enquiry or lead form.
---

A form that loses messages is worse than no form. This one has a fixed inbox, two bot checks, and a way out for the visitor when sending fails.

Call the Skill tool with "site-checklist" first. If the owner's inbox isn't verified yet, call the Skill tool with "set-up-email" before anything else.

**What it does**: the owner gets an email for each message, and pressing reply answers the visitor. **What it leaves out**: automatic replies to visitors (Cloudflare charges for sending to unverified addresses), a mailing list, and stored copies of messages. Tell the user if they expected any of these, and ask which address they're happy to show in public.

## 1. Build the form

1. Copy everything in [`files/src/`](files/src/) into the project's `src/`.
2. Merge [`files/cloudflare.config.additions.ts`](files/cloudflare.config.additions.ts) into `cloudflare.config.ts`, filling in the capitals. Step 2 gives you the site key.
3. Put `<ContactForm />` where the site plan wants it, and fit its Tailwind classes to `DESIGN.md`. Keep the field names, the honeypot and the status line.
4. Fit the wording in `src/form-messages.ts` to the site's voice.
5. Add a field only if the owner will use it: each one costs replies. A new field needs a length limit in `contact.ts` and a line in the email.

## 2. Create the Turnstile check

Create a widget in `managed` mode for the domain and for the site's `workers.dev` hostname. A domain covers its subdomains.

The command prints a secret key. Send its output to a file outside the project, read the site key from there, store the secret with `bunx cf workers secrets update TURNSTILE_SECRET --worker <name> --type secret_text`, then delete the file. Do this without printing the secret. Store it just before step 4 merges, so a deploy in between can't drop it.

## 3. Try it once

`contact.ts` is already tested against bots, bad input, other sites' requests and failed sends, so leave its checks as they are. If you had to change them, send one request without a Turnstile token and expect `blocked`.

On the preview link, fill in the form and send it. Done when "Message sent" appears.

Previews use Cloudflare's test keys and send no email, so anyone can try the form safely. Tell the user this, or they'll wait for a message that isn't coming.

## 4. Publish, then prove it for real

Get the pull request approved and merged. Then ask the user to send a real message from the published site, find it in their inbox, and press reply to check that it goes to the visitor's address. If it lands in spam, have them mark it as safe.

Done when the user has seen the message. If nothing arrives, look at the Worker's logs for "Contact form email failed".
