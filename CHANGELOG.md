# Changelog

What changed in each release of the `yhr` plugin. To update, see the
[README](./README.md#claude-code).

## 0.3.0

- New skill: `research-product` gathers the facts about a product, its
  competitors and its buyers into a fact sheet, with a source for each fact.
- `write-copy` now runs `research-product` first when it lacks the facts, and
  returns a list matching each claim to its source.
- `find-benefits` works from a fact sheet when there is one.

## 0.2.0

- The plugin is now called `yhr`, so skills run as `/yhr:<skill>`, for example
  `/yhr:write-copy`. Installs of the old name, `iamyhr-skills`, move to the new
  one. If yours does not, run `claude plugin install yhr@iamyhr`.
- No changes to the skills themselves.

## 0.1.0

- First release: `find-benefits`, `write-headlines`, `write-copy` and
  `edit-copy`, adapted from Robert W. Bly's _The Copywriter's Handbook_ (4th
  ed.).
