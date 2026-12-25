---
name: design-principles
description: Craft rules for how marketing pages look and move, and the picker for comparing directions. Use when another skill calls it, or when reviewing a marketing page's design.
---

Taste is a set of decisions someone can defend. For every choice on a page, you can say what it does for this visitor and this business.

A **direction** is one distinct version of a page or section. The **look** is the set of choices every page follows, kept in `DESIGN.md`.

## Directions

- **Make them differ in kind.** Each takes its own position on something that matters: layout, density, type, imagery, tone or motion. Two that differ only in color are one direction.
- **Name the idea**: "Editorial", "Workshop", "Quiet". If you can't name it, it isn't one yet.
- **Finish each one**: the full approved copy, working links and buttons, a phone layout. The user could publish any of them.
- **Start from this business.** Its trade, place, materials, photos and customers suggest ideas that a template can't.

### Build and look

- Copy [`files/Picker.astro`](files/Picker.astro) to `src/components/Picker.astro` unchanged. Its fixed look keeps it from being judged as part of the design.
- Each direction is a full page at `src/pages/prototypes/<slug>/<number>.astro`, on `Base.astro` with `hidden`, ending with `<Picker names={[...]} current={1} base="/prototypes/<slug>" />`. Set `top` when the design has something at the bottom of the screen.
- **A direction sets its own colors and fonts** in a `<style is:global>` block with a `:root` rule at the end of its page, overriding the variables in `src/styles/global.css`.
- **Look before you show.** Take one desktop screenshot (1440px) of each direction and read it as a critic. Check phone width (390px) for sideways scrolling with a script. Fix what you find. If you can't see the page, say so to the user.

### Let the user choose

This happens in the orchestrating chat, which runs the local server so that it outlives a subagent. Give the user one link, say that a click, the arrow keys or the number keys flip between directions, and show this table:

| | Direction | The idea | Right when | Its cost |
| --- | --- | --- | --- | --- |

Give your own favorite only when asked, with a reason from the site plan. To show someone else, push the branch and send the preview link with `/prototypes/<slug>/1/` on the end.

Then stop and wait. They may:

- **Pick one.**
- **Mix**: "the first one, with the second one's header". Build the mix as a new direction, so they see it before they agree.
- **Want another round.** Keep the closest one, and build new directions around what they liked about it.
- **Dislike them all.** Ask what feels wrong, offer two guesses, and start again from that answer.

### Clean up

Once the winner is on its real page, delete `src/pages/prototypes/` and the picker.

## Tailwind and TypeScript

- Style with Tailwind classes, and keep `<style>` for what Tailwind can't express, such as a complex animation. Write every script in TypeScript.
- Take colors and fonts from the variables in `src/styles/global.css`, through classes such as `bg-background`, `text-muted`, `bg-accent` and `font-heading`. A new value the whole site needs becomes a variable there.

## Layout

- The first screen answers three questions: what is this, is it for me, what do I do next. The main action is visible on it.
- One idea per section, in the order of the copy's argument.
- Let size, weight and space show what matters. Use a box or a line only where those fall short.
- Vary the rhythm: a page of identical centered sections or three-card rows reads as filler.
- Design the phone layout as its own thing. It's where most first visits happen.

## Type, color and images

- Two font families at most, with a clear job for each. Host them with the site.
- Body text is at least 16px, in lines of 45 to 75 characters. Large headings get tighter line height, slightly tighter letter spacing and `text-balance`.
- Spend one accent color on the main action. Give neutrals a slight tint that suits the brand. Text contrast is at least 4.5 to 1, or 3 to 1 for large text.
- Use the business's real photos and product screens. When there are none, build the design from type, color and shape, and tell the user which photo would help most.
- People shown as customers or staff are the real ones.
- Give every image a width and height so the page doesn't jump. Load the main one first.

## Motion

- **Motion needs a job**: show what changed, answer a press, or guide the eye once. The more often someone sees it, the less it should move.
- **Start fast and settle gently**, with a strong ease-out such as `cubic-bezier(0.23, 1, 0.32, 1)`.
- **Keep it short**: 100 to 160ms for a press, under 300ms for most interface changes. A one-time entrance can run longer.
- **Move with `transform` and `opacity`**, which stay smooth while the page is loading.
- **Enter from nearly there**: about 95% size, or a few pixels away. Things that open from a button grow out of that button.
- **Stagger lightly**, 30 to 80ms apart, with everything readable and clickable from the start.
- **Buttons answer a press** with a slight shrink, about 0.97.
- **Limit hover effects** to devices that really hover (`@media (hover: hover) and (pointer: fine)`).
- **Under `prefers-reduced-motion`**, keep gentle fades and drop movement.

## Readable by search engines, AI tools and screen readers

- Headings make sense read on their own, in order.
- Important facts are text on the page, visible without JavaScript and outside images.
- Every control works by keyboard and shows its focus.

Source: the approach to motion and to comparing distinct directions is adapted from [Emil Kowalski's skills](https://github.com/emilkowalski/skills) (MIT), restated in our own words. See ATTRIBUTION.md.
