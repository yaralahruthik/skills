---
name: add-analytics
description: Set up visitor numbers for a site, with PostHog or the free Cloudflare Web Analytics. Use when the user wants to know how many people visit, where they come from or what they do.
---

Call the Skill tool with "site-checklist" first.

## 1. Let the user choose

Skip this if they already named one. Both are free to start and work without cookies.

| | PostHog | Cloudflare Web Analytics |
| --- | --- | --- |
| Answers | How many came, from where, **what they did**, and which visits led to a message | How many came, and from where |
| Needs | A free PostHog account, no card | Nothing: it's in the account they have |
| Suits | Owners who will use the answers to improve the site | Owners who want a number to glance at |

Offer PostHog first. If they'd rather not have another account, or aren't sure they'd use it, set up Cloudflare.

## 2a. PostHog

1. **The user signs up** at posthog.com on the free plan, choosing the EU or US region. They can skip the product tour and the install wizard, because you do the installing.
2. **The user changes one setting**: in **Settings**, **Project**, **Web analytics**, turn on **Enable cookieless tracking**, and save. PostHog throws the visits away while this is off.
3. **Get the project token** from the project settings, and the region. The token is public by design. A personal API key is a secret, and this job doesn't need one.
4. **Install it** in a pull request: `bun add posthog-js`, copy [`files/src/components/PostHog.astro`](files/src/components/PostHog.astro) into the project, and fill in `PROJECT_TOKEN` and `REGION` (`eu` or `us`). In `Base.astro`, import it and add this above the `head` slot, so previews and unlaunched sites stay out of the numbers:

   ```astro
   {site.launched && env.IS_PREVIEW !== "true" && <PostHog />}
   ```

   In a site that `create-site` didn't make, use that project's own way to tell the live site from a preview.
5. **Count the main action.** The contact form already reports `contact_form_sent`. If the main action is something else, such as a booking link, capture one named event for it. Send no names, emails or message text.
6. **After the merge**, visit the live site and send the form once, then have the user open **Web analytics** in PostHog and set the main action as the conversion goal at the top.

The component keeps recordings of visitors' screens off, along with cookies. Turning either on needs a consent banner first, so treat that as a separate request.

## 2b. Cloudflare Web Analytics

1. Turn it on for the domain.
2. Open the live home page, and check that its script is in the page. If it isn't, add it to `Base.astro` in a pull request, under the same condition as above.

## 3. Finish

1. Add a sentence to the privacy page that names the tool and what it counts.
2. Check that a visit appears in the dashboard. It can take a few minutes, and an ad blocker hides the user's own visits.
3. Give the user the link, and the two numbers to watch: visits, and where they come from. With PostHog, add the share of visits that reach the main action.

Done when the user has seen a visit in their dashboard, and the privacy page matches.
