---
name: deploy
description: Deploy training tracker changes to GitHub Pages. Runs parallel QA review agents, commits, pushes, opens local preview, and prompts for backlog cleanup. Use after making changes to index.html.
allowed-tools: Bash, Read, Edit, Write, Agent, Glob, Grep
---

Deploy training tracker with commit message: $0

## Context

- **Repo:** this repo's root directory
- **Deploy target:** GitHub Pages (auto-deploys on push to `origin/main`)
- **Key file:** `index.html` (single-page app, all logic in one file)
- **Backlog:** `app-feature-backlog.md` (if present — create one if you start tracking known issues/ideas)

## Step 1: Understand the diff

Run `git diff` and `git diff --cached` in this repo to see all staged and unstaged changes. Also run `git status` to see untracked files. Read the diff carefully -- you need to understand what changed to write good agent prompts.

If there are no changes to deploy, tell Patrick and stop.

## Step 2: Stage changes

Stage the relevant changed files. Prefer adding specific files by name (not `git add -A`). If there are untracked files that look unrelated, ask Patrick before staging them.

## Step 3: Parallel review agents (the team)

Launch THREE review agents in parallel using the Agent tool. Each agent gets:
- The list of changed files
- A focused review mandate
- Instructions to READ the full current file (not just the diff) to check for issues in context

**Agent 1: Code Quality**
```
You are reviewing changes to index.html in this repo.

Check for:
- Duplicate const/let/var declarations in the same scope
- Broken references to variables or functions that were renamed, moved, or deleted
- Template literal syntax errors (especially onclick handlers with dynamic arguments)
- Unclosed brackets, braces, or parentheses near changed code
- Date parsing without 'T00:00:00' suffix (causes UTC shift bugs)
- Any reference to removed/renamed variables (search for old names)

Read the file and search for issues. Report ONLY confirmed problems with line numbers. If everything looks clean, say "No issues found."
```

**Agent 2: View Consistency**
```
You are reviewing changes to index.html in this repo.

The app has several view functions that must stay in sync:
- loadTodaysWorkout()
- renderCalendar()
- renderUpcomingWorkouts()
- updateWeekProgress()
- showDayPreview()

Check: if the changes affect how any data structure is used (DATE_WORKOUTS, DATE_ACTIVITIES, EXTERNAL_ACTIVITIES, SPECIAL_DATES), verify ALL relevant view functions handle it consistently.

Also check: DATE_WORKOUTS must be checked BEFORE travel days in loadTodaysWorkout(). The priority order is: (1) DATE_WORKOUTS, (2) travel/SPECIAL_DATES, (3) DATE_ACTIVITIES, (4) day-of-week.

Read the relevant functions and report ONLY confirmed inconsistencies. If all views are in sync, say "No issues found."
```

**Agent 3: Data Flow**
```
You are reviewing changes to index.html in this repo.

Check:
- Firestore saves: does saveWorkout() / saveExternalActivity() still produce the correct data shape? Are all required fields present?
- localStorage: is autosave (workoutInProgress) still written and restored correctly?
- State management: does resetWorkoutState() still clear everything it needs to? Are state properties initialized in the state object?
- Auth: is the Google Sign-in gate still intact? No way to bypass?

Read the relevant functions and report ONLY confirmed problems. If data flow looks correct, say "No issues found."
```

Wait for all three agents to complete.

## Step 4: Review gate

Summarize the results from all three agents for Patrick:

```
## Deploy Review

**Code Quality:** [result summary]
**View Consistency:** [result summary]
**Data Flow:** [result summary]

**Verdict:** [CLEAR or ISSUES FOUND]
```

If ANY agent found a real issue:
- Show the issues clearly
- Ask Patrick: "Fix these before deploying, or deploy anyway?"
- If he says fix, fix them and re-run the agents

If all clear, proceed to Step 5.

## Step 5: Commit

Create the commit using the message from $0 (or draft one from the diff if none provided). Always end with:

```
Co-Authored-By: Claude <noreply@anthropic.com>
```

Use a HEREDOC for the commit message.

## Step 6: Local preview

Start a local HTTP server and open in the browser (Google SSO requires localhost, not file://):

```bash
python3 -m http.server 8080 &>/dev/null & open "http://localhost:8080/index.html"
```

Tell Patrick: "Preview is open at localhost:8080. Take a look and tell me when you're good to push."

Wait for Patrick's confirmation before proceeding.

## Step 7: Push

```bash
git push origin main
```

Confirm the push succeeded and share the GitHub Pages URL (check `git remote -v` for the exact org/repo, since this may live under your own GitHub account after transfer).

## Step 8: Backlog cleanup

If `app-feature-backlog.md` exists, check if any open items were completed by this deploy and move them to a Done section. If it doesn't exist yet, skip this step — no need to create it preemptively.
