---
name: submit-to-search
description: Add a launched site to Google Search Console and Bing Webmaster Tools and send them its sitemap. Use when a site is live and the user wants it found on Google, Bing or in AI answers.
---

Call the Skill tool with "site-checklist" first. The site must be launched: check that its home page has no `noindex`.

1. **Google Search Console**: the user signs in at search.google.com/search-console and adds the domain. You add the TXT record it asks for. They press verify and submit `https://<domain>/sitemap-index.xml`.
2. **Bing Webmaster Tools**: the user signs in and imports the site from Search Console. Some AI tools draw on Bing's index.

Done when both tools show the sitemap as received. Tell the user that search engines take days to weeks to show a new site, and that nobody can sell them a faster way in.
