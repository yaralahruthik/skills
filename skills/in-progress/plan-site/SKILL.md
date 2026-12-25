---
name: plan-site
description: Interview the user and write the plan for a marketing site. Use when the user wants a new website and its purpose, pages or main action aren't settled yet.
---

Reach a **site plan** the user recognises as theirs: what the site is for, which pages it has, and what it needs from them.

Call the Skill tool with "site-checklist" first.

## 1. Research before asking

Have a subagent call the Skill tool with "research-product", with the home page as the assignment, and save the fact sheet to `facts/`. First get what it needs from the user: the name, what they sell and any links. If the user already has a site, read all of it: list every page address from its sitemap and links in `facts/old-site.md`, because each one needs a new home or a redirect.

Done when the fact sheet is saved and you know which questions below are already answered.

## 2. Interview

Ask only what research couldn't settle. Go in rounds of up to five questions, holding back any question that depends on an answer you don't have yet. For each one, give your recommended answer and a short reason, worded so that "yes" accepts it. Say that "yes to all" works.

Settle every one of these:

- **Main action**: the one thing a visitor should do. Book, buy, call, sign up or get in touch.
- **Visitors**: who comes, from where, and what they already know.
- **Pages**: recommend the fewest that do the job. One page is often enough. Each page needs its own purpose.
- **Proof**: testimonials, results, client names and photos the user is allowed to publish.
- **Brand**: the logo, colors, fonts and photos they have, and the files themselves.
- **Taste**: two or three sites they like and what they like about each, plus anything they can't stand.
- **Domain**: the one they own and where they bought it, or the name they want. If they need to buy one, it can wait for `connect-domain`.
- **Email on the domain**: whether anyone uses an address at that domain today. A yes makes the domain move more delicate.
- **Form**: whether they want one, the inbox that messages should reach, and an address they're happy to show in public.
- **Old site**: what to keep, and which pages bring in visitors.

If an answer is vague, offer two concrete versions to choose between. If it contradicts an earlier answer or the research, say so.

Done when each item has an answer, or the user has said it doesn't apply.

## 3. Write the plan

Save `site-plan.md`:

```md
# Site plan: <name>

- Purpose:
- Main action:
- Visitors:
- Domain: <name, registrar, email in use or not>
- Form: <inbox, public address> or none

## Pages
### <Page>, at /<address>/
- Job: <what this page must achieve>
- Sections: <in order, with the purpose of each>
- Facts and proof it uses:

## Brand
- Assets we have: <file paths>
- Sites they like, and why:
- Avoid:

## Old site
- <old address> -> <new address>

## Still open
```

Then add one copy line and one design line per extra page to the checklist, where its comments show.

Done when every settled item from the interview is in the plan.

## 4. Agree it

Show the user a short summary, not the whole file, and ask them to approve it. Change it until they do.

Done when the user has approved it.
