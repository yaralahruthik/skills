---
name: install-tools
description: Install the free tools a website project needs, Bun, Git and the GitHub CLI, on Mac or Windows. Use when one of them is missing or the user is setting up a new computer.
---

Call the Skill tool with "site-checklist" first.

Check what is already there. Install what's missing, telling the user in a few words what each one is for:

- **Bun** runs the project. Use the official installer from bun.com for their system.
- **Git** records every version. Mac: `xcode-select --install`, which opens a window the user must accept. Windows: Git for Windows, through `winget`.
- **GitHub CLI** (`gh`) lets you work with GitHub for them. Mac without Homebrew: the `.pkg` from the project's GitHub releases page. Windows: `winget`.

Cloudflare's tool, `cf`, comes with the project itself.

Done when each prints its version in a new shell. If this session still can't find a tool after that, have the user quit Claude, open it again and come back to this folder.
