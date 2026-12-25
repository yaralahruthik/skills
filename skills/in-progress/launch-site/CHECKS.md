# Checks before launch

Fixes go in the job's pull request.

## Search engines and AI tools

Check the built pages, not the code: a tag in a component proves nothing until it's in the page. Write one script that prints a table with a row per page (address, title, description, `h1`, canonical address, share image, structured data types). Read the table, and open only the pages that look wrong.

### Every page

- A title and description of its own that say what the page offers, in the words buyers use (see `facts/`).
- One `h1`, headings in order, and a canonical address on the final domain. Before launch, pages have `noindex` in place of the canonical address.
- A share image that exists.
- Structured data that parses, uses the right schema.org type, and says only what the page shows. Reviews and ratings need real ones on the page.

### The main pages

- A question a buyer would ask, answered in the first sentence or two under a clear heading. AI tools quote passages that make sense on their own.
- The business's name, what it does, where it works and how to reach it, written the same way everywhere.

Leave out `llms.txt`: there's no good evidence that it helps.

### AI crawlers

Read the domain's bot settings with `bunx cf bot-management get -z <domain>`. New domains let AI crawlers in, but older ones may block them. Check that the Search and Agent policies allow them. Training is the owner's choice, so ask, and mention that some crawlers use one visit for both search and training.

Done when the table has no gaps and AI crawlers are allowed.

## Quality

Pages that share a layout share their problems, so check **the home page and one page of each other kind**.

1. **Lighthouse** with phone settings on the preview link. It covers speed and most of accessibility. Save the report to a file, and read only the scores and the failed audits. Aim for 90 or more in every category and the main content within 2.5 seconds. SEO scores low because previews are hidden from search, which is expected.
2. **Links**: one script over every page that prints only the broken links, images and anchors.
3. **Phone**: at 360 pixels wide, no sideways scrolling. The same script can compare the page's width with the screen's.
4. **Keyboard**: tab through the home page once. Everything clickable is reachable, and the focus is visible.
5. **Claims**: each one on the page traces to `facts/`. Remove or correct any that doesn't.

Fix what you find, then rerun only the check that failed. Give the user the scores and what you fixed in a few lines.
