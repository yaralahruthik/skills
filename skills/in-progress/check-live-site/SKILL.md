---
name: check-live-site
description: Check that a published site still works, including its pages, links, form and domain renewal. Use when the user thinks something is broken on their site, or before updating it.
---

Call the Skill tool with "site-checklist" first. This job only looks and reports.

1. With one script, open every page in the sitemap and every link on them. Print only what fails.
2. Ask the user to send a message through the form and see it arrive.
3. Look up when the domain expires, and ask the user to check that automatic renewal is on.
4. Read the errors in the Worker's recent logs, and the result of the last build.

Report in plain words: what works, what's broken, and what you'd fix first. Each fix gets its own pull request.
