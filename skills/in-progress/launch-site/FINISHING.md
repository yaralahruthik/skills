# The pages and images people forget

Make each one that the site doesn't have yet.

## Favicon and share images

They use the logo from `site-plan.md` and the look in `DESIGN.md`.

1. **Favicon**: `public/favicon.svg` and `public/favicon.ico`. At 16 pixels only a simple shape or one letter stays readable, so simplify the logo.
2. **Default share image**: `public/share/default.png`, 1200 by 630 pixels, with the name and what the business does in large type.
3. **Pages with their own share image**: only the ones people are likely to share, such as a main service or a blog post. Pass it through `Base.astro` with its alternative text.

Build the images as small HTML pages with the site's fonts and take screenshots of them, using the browser on this computer. Look at each finished image once.

Done when every page has a share image that exists, and the preview link shows the new icon.

## Privacy page

1. **Read what the site does** in its code: form messages and the inbox they go to, Turnstile, any analytics, and anything else that loads from another company.
2. **Write the page** in plain words at `/privacy/`: who runs the site, what it collects and why, who else handles it, how long it's kept, and how to ask for deletion. Ask the user for anything the code can't tell you, such as how long they keep emails.
3. **Link it** from the footer, and beside the form.

`add-analytics` adds its own sentence later, so describe only what runs today.

Done when everything the code collects or loads is on the page, and the page is linked. Tell the user that this is an honest description and not legal advice.

## Redirects

If there's no old site, record them as skipped.

1. Take the old addresses from `site-plan.md` and `facts/old-site.md`. If those don't exist, read the old site's sitemap and links.
2. Add one line for each to `public/_redirects`: the old path, the new path, `301`. Pick the page that answers the same need, or the closest one that helps. The home page is the last resort.
3. On the preview link, run one script that requests every old address and prints where it ends. Fix any that doesn't end on a working page.

Done when every old address ends on a page that opens.
