# Skills

Agent skills I use for real work, published as a Claude Code plugin.
Docs: **[skills.iamyhr.com](https://skills.iamyhr.com)**.

The first set is **copywriting**, heavily inspired by Robert W. Bly's
[_The Copywriter's Handbook_ (4th edition)](https://link.amazon/B0ijAXUYR). See [ATTRIBUTION.md](./ATTRIBUTION.md).

_As an Amazon Associate I earn from qualifying purchases._

## Install

### Claude Code

```bash
claude plugin marketplace add yaralahruthik/skills
claude plugin install yhr@iamyhr
```

Skills are then called as `/yhr:<skill>`, for example `/yhr:write-copy`.

To update, run `claude plugin marketplace update iamyhr`, then
`claude plugin update yhr@iamyhr`, or turn on auto-update for the `iamyhr`
marketplace in `/plugin`. See [CHANGELOG.md](./CHANGELOG.md) for what changed.

### Any Agent Skills harness

Copy or symlink a skill folder (for example `skills/copywriting/<skill>`) into
`~/.claude/skills` or `~/.agents/skills`.

## Skills

### Copywriting

See [skills/copywriting](./skills/copywriting/README.md).

#### Model-invoked

- **[research-product](./skills/copywriting/research-product/SKILL.md)**: researches a product, its competitors and its buyers into a sourced fact sheet.
- **[write-headlines](./skills/copywriting/write-headlines/SKILL.md)**: headlines, email subject lines, titles and hooks that get read.
- **[edit-copy](./skills/copywriting/edit-copy/SKILL.md)**: edits persuasive copy so it is plain, short and easy to act on.
- **[find-benefits](./skills/copywriting/find-benefits/SKILL.md)**: turns features into benefits and ranks the sales points, lead benefit first.
- **[write-copy](./skills/copywriting/write-copy/SKILL.md)**: drafts sales copy, choosing its length and structure to fit the buyer.

## Contributing

Only improvements to existing skills are accepted, as issues. New skills are
not, and pull requests are closed to outside contributors. See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

[MIT](./LICENSE) for the original writing and code in this repo. Ideas from
_The Copywriter's Handbook_ remain the work of Robert W. Bly; see
[ATTRIBUTION.md](./ATTRIBUTION.md).
