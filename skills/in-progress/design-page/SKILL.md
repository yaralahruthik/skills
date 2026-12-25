---
name: design-page
description: Design a whole marketing page by building several directions to flip through, then finishing the chosen one. Use when the user wants a page designed or redesigned.
---

Call the Skill tool with "site-checklist" first, then with "design-principles", which governs everything below.

A subagent does steps 1 and 2 and sends back the directions table. The user chooses in the orchestrating chat (step 3), and the same subagent does step 4.

## 1. Choose the directions

Read `site-plan.md`, the page's `copy/<page>.md`, and `DESIGN.md` if it exists. Look at the brand files and at the sites the user likes, and borrow the reason they like each one, not its design. The copy is settled: if a design needs different words, ask.

- **No look yet** (usually the home page): three directions, each a different look.
- **A look exists**: two directions that keep it, and vary the layout and the way the page tells its story.

Done when each direction has a name and a one-line idea, and no two share the same position.

## 2. Build them

Build each direction as a complete page.

Done when each one has passed "Look before you show" and `bun run build` succeeds.

## 3. Let the user choose

Follow "Let the user choose". Done when they have named a winner.

## 4. Finish the page

1. Move the winner to its real page, its colors and fonts into `src/styles/global.css`, and its repeated parts (header, footer, buttons) into components. Then clean up.
2. If this page set the look, write `DESIGN.md`: the idea in two sentences, each choice with its value and its reason, and what the user rejected. Later pages, sections and agents work from this file.
3. Give the page its title, description and structured data through `Base.astro`, and add it to the site's menu. With the home page, bring the 404 page into the look.

Done when the preview link shows the finished page and nothing under `prototypes/` is left. Then follow the checklist's end-of-job steps.
