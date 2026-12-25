---
name: connect-github
description: Sign the user in to GitHub and put their project in a private repo. Use when a site or project isn't on GitHub yet.
---

Call the Skill tool with "site-checklist" first.

1. **Sign in.** If the user has no account, send them to github.com to make a free one, and suggest turning on two-factor sign-in. Then start `gh auth login --web --git-protocol https`, and tell them which code to type and which button to press.
2. **Set the name on their work.** If Git has no name and email set, set them for this project only. Use the GitHub no-reply address, so their real one stays private.
3. **Push.** Start Git on a branch called `main` if the project isn't using it yet. Check that no secret or personal file is included, commit, then run `gh repo create --private --source . --push`.

Done when the repo is on GitHub, private, with everything in it. Explain it in one sentence: GitHub keeps every version of the site, so nothing gets lost and any change can be undone.
