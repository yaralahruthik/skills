---
name: site-checklist
description: Read, claim and update the checklist that tracks a marketing site's progress. Use when another website skill calls it, or when the user asks what is done or left on their site.
---

`site-checklist.md`, at the root of the user's project, is the site's only memory. Chats end and agents change; the file stays. Follow the rules at its top.

A **job** is one skill's run. Its steps are the ones listed beside or under that skill's name in the checklist.

**If another agent started you**, you are the subagent: do the steps you were given, follow "During a job", and send back the report. The agent that started you does the rest of this page.

## Start of a job

If `CLAUDE_CODE_REMOTE` is `true`, this is a cloud session. Read [`CLOUD.md`](CLOUD.md) before anything else.

1. **Find the checklist** in the current folder.
   - *Missing, and this is a new site*: copy [`TEMPLATE.md`](TEMPLATE.md) to `site-checklist.md`. In a folder with unrelated files, make a new folder for the site first.
   - *Missing, in a project that already exists*: the user wants this one job. Do it on a branch with a pull request, fit the project's own tools and structure, and skip whatever needs the checklist.
2. **Check it against reality.** Once the project is on GitHub, pull `main`, then list the open pull requests and remote branches. When a tick and the evidence disagree, trust the evidence and correct the file.
3. **Check the job's needs.** If something is missing, say what in one plain sentence and offer to do that first.
4. **Claim the job** if the checklist gives it a branch:
   - Fetch, then create the branch from `origin/main`. If other work is under way on this computer, give the branch its own worktree beside the project (`git worktree add ../<project>-<job> -b <branch> origin/main`), run `bun install` there, and copy `.dev.vars` if there is one.
   - Make an empty commit saying what you claim, and push the branch. A rejected push means another agent got there first: offer the user a free job.
   - Open the pull request with the first real commit. Start its title with "In progress:" and keep **Done** and **Next** lists in its description.

**A job someone else claimed**: ask the user first. If they say the other agent has stopped, continue on the same branch from its **Next** list.

Ready when the needs are met and any claim is pushed.

## Who does what

**This chat is the orchestrator.** It talks to the user, claims jobs, hands them out, shows results and merges. Staying short keeps it accurate and cheap.

**One subagent does each job's hands-on work**: research, writing, building, checking. Two kinds of work stay here: steps that need the user, and jobs that are only a few commands around such steps, such as sign-ins, the domain and the launch. Tell the user in one line what you handed over. When several free jobs don't depend on each other, offer to run them at the same time, each in its own worktree.

Give the subagent this, plus only what it can't read for itself:

> Call the Skill tool with "<skill>" and do <steps> for <page or part>. Work in <folder>, on branch <branch>. Leave questions for the user and merging to me. Report in ten lines or fewer: what's done, the evidence, the preview link, and any decision I need from the user.

For changes, message the same subagent, which still has the context. Accept its evidence without a second reviewer. If you can't start subagents, do the work yourself.

## During a job

Take one step at a time: do it, prove it, tick it with the evidence, save. A step that failed stays unticked, with a short note on what happened.

**Check once, and cheaply**, because many users have a small token budget:

- Run `bun run check` and `bun run build` once, before the pull request is ready.
- Look at what changed once at phone width and once at desktop width. After a fix, look only at the fix.
- For many pages, write a throwaway script that prints a short table, and read that.
- Leave each check to the skill that owns it. The project has no test suite and needs none.

**`cf` commands** change between versions. Find one with `bunx cf cli search "<what you want to do>"`, then read its `--help`.

**For a (you) step**, give the user the exact link to open, the exact thing to click or type, what they'll see when it worked, and what to ignore on that screen. Wait, then check the result yourself where a command can show it.

**When a page asks for a card, a trial or an upgrade**, tell the user to stop there, and find the free option. Buying a domain name is the one exception.

## End of a job

1. Finish the pull request: drop "In progress:" from the title and put the preview link in the description.
2. Tick the job's merge step inside the pull request before asking. The tick reaches `main` only if the merge happens.
3. Show the user the preview link and what changed. Merge when they say yes. To scrap it, close the pull request, delete the branch, and tell them the published site never changed.
4. Remove the worktree if you made one, after checking that everything in it is pushed.
5. Tell the user what's done, what's next, and that they can close the chat without losing anything. If the checklist's "Next due" date has passed, mention `maintain-site`.
