# In a cloud session

These skills are made for Claude working on the user's own computer. A cloud session runs on a temporary one, where signing in to Cloudflare may not last, creating the GitHub repo may not work, and the user can't open a local link.

**Recommend the desktop app**, once, in plain words:

> Building the site is simpler in the Claude desktop app. It's the same Claude, with no terminal to learn, and your files stay on your computer.

Then give the steps:

1. If the project is already on GitHub, push everything first, so nothing stays behind in the cloud.
2. Install the app from claude.com/download, for Mac or Windows, and sign in.
3. Open the **Code** tab, choose **Local**, and choose a folder: a new empty one, or the project's.
4. If the skills aren't there, add the plugin in the app too, because plugins may need installing separately on each side.
5. Run `/build-site`. If the project is on GitHub, ask Claude to clone it into the folder first.

**Carry on in the cloud** when the user can't install the app, or when the change is small and `set-up-previews` is done. Show them work through the pull request's preview link, use the built-in GitHub tools where `gh pr` is refused, and push after every step. If Cloudflare can't be reached, the user sets **Network access** to **Full** in the environment's settings. Say that the set-up, domain and launch jobs are untested in the cloud.
