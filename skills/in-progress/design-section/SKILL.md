---
name: design-section
description: Design one section of a marketing page by comparing several directions in place. Use when the user wants part of a page designed or redone, such as the hero or pricing.
---

Call the Skill tool with "site-checklist" first, and add a line for this section if it has none. Then call the Skill tool with "design-principles", which governs everything below.

Settle step 1 in the orchestrating chat. A subagent does step 2, the user chooses in the orchestrating chat (step 3), and the same subagent does step 4.

## 1. Settle the brief

Say in one sentence which section this is, on which page, and what it must do for the visitor. If the user named several, take the one that matters most to the main action and offer the rest as separate jobs.

If the change needs new words, call the Skill tool with "write-copy" for this section now.

Done when the user agrees with the sentence, and the words are settled.

## 2. Build the directions

Read `DESIGN.md` and the sections above and below this one. Build three directions, or up to five if the user asks. Inside an existing look, vary layout, density, imagery or interaction. Without a `DESIGN.md`, the directions also propose the look.

Render each one **in place**: the whole real page, with only this section swapped, because a section looks different between its neighbors. Give the section an `id`, and link straight to it, as in `/prototypes/home-hero/1/#hero`.

Done when each one has passed "Look before you show".

## 3. Let the user choose

Follow "Let the user choose". Done when they have named a winner.

## 4. Swap it in

1. Replace the section on the real page, using the site's own classes and components. Remove the old section's leftovers, then clean up.
2. If the user chose something that `DESIGN.md` doesn't cover or rules out, update the file with the reason. If there is no `DESIGN.md`, write it from the winner: the idea, each choice with its value and reason, and what was rejected.

Done when the preview link shows the new section, with its neighbors unchanged and nothing under `prototypes/` left. Then follow the checklist's end-of-job steps.
