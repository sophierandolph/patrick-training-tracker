# Patrick's Training Tracker

A single-page workout tracking app (`index.html`) with Google sign-in, Firestore-backed logging, and an optional AI coach chat. Forked from Sophie Randolph's training tracker on 2026-08-09 so Patrick can run and own his own instance — separate Firebase project, separate hosting, separate AI coach key. Nothing in this repo talks to Sophie's infrastructure once setup below is complete.

**If you're Patrick's Claude reading this for the first time:** the app currently has placeholder config values (`REPLACE_WITH_...`) in a few places. It will not work until you complete "First-time setup" below. Do that before anything else.

## What's already in the app

- 16 workout sessions from May 27 – Jul 3, 2026, carried over as real history (see `reference/workout-history-summary.md` for a readable version, `reference/workout-history-export.js` for the raw data already loaded into `index.html`). These were originally designed to mirror Sophie's sessions at Patrick's own weights.
- 3 completed-session logs in `reference/firestore-logged-sessions.json` — a backup of what little made it into Firestore under the old shared setup (see "Known history" below for why there's only 3).
- The full app UI: calendar view, workout logging, readiness tracking, fuel logging, an AI coach chat panel.

## First-time setup (do this before anything else)

### 1. Firebase project

Patrick needs his own Firebase project — it's free at this scale.

1. Go to https://console.firebase.google.com → Create a project. Any name is fine (e.g. "patrick-training-tracker").
2. In the project, go to **Build > Firestore Database** → Create database → start in production mode, pick a region.
3. Go to **Build > Authentication** → Sign-in method → enable **Google** as a provider.
4. Go to **Project settings** (gear icon) → General → scroll to "Your apps" → click the `</>` web icon → register an app (any nickname) → it'll show a `firebaseConfig` object.
5. Copy those values into `index.html`, replacing the `REPLACE_WITH_YOUR_...` placeholders near the top of the file (search for `firebaseConfig`).
6. In `index.html`, also replace `REPLACE_WITH_YOUR_EMAIL@gmail.com` in `ALLOWED_EMAILS` with Patrick's actual Google account email — this is the only account allowed to sign in.
7. Deploy the security rules: Firestore Database → Rules tab → paste in the contents of `firestore.rules` from this repo (after replacing its `REPLACE_WITH_YOUR_EMAIL@gmail.com` too) → Publish.

**Don't skip step 7.** Sophie's original setup had this exact gap — the rules never got updated when Patrick's collections were added, so his workout logs silently failed to save for months. Nothing enforces that the rules match the app's `ALLOWED_EMAILS` except doing it by hand.

### 2. Service account (for Claude's Firestore access)

Claude needs its own credentials to read/write Firestore directly (for `log-pt` and `plan-workouts`) — separate from Patrick's browser login.

1. Firebase Console → Project settings → Service accounts tab → "Generate new private key" → downloads a JSON file.
2. Save it to `~/.config/patrick-training-tracker/service-account.json` (create the folder if needed).
3. Lock down permissions: `chmod 600 ~/.config/patrick-training-tracker/service-account.json`
4. This file is a credential — never commit it to git, never paste its contents into a conversation. It's already covered by `.gitignore` if you put it outside this repo (which the path above does).

### 3. GitHub Pages hosting

This repo is public (required for free GitHub Pages) and lives at `github.com/sophierandolph/patrick-training-tracker` as of the initial push — Sophie created it since Patrick's independent setup was still in progress. GitHub Pages auto-deploys on push to `main`.

If/when Patrick wants it under his own GitHub account: transfer the repo (GitHub repo Settings → Transfer ownership) or have Patrick fork it, then update `ALLOWED_ORIGINS` in `worker.js` and `DEFAULT_WORKER_URL`'s host in `index.html` to match the new Pages URL, and redeploy the Worker.

### 4. Cloudflare Worker (only needed for the AI coach chat feature)

The in-app coach chat proxies through a small Cloudflare Worker so the Anthropic API key never sits in client-side code. Skip this section entirely if Patrick doesn't want the AI coach — the rest of the app works fine without it.

1. `npx wrangler login` (from this repo directory) — needs a free Cloudflare account.
2. `npx wrangler deploy worker.js --name patrick-training-coach`
3. `npx wrangler secret put ANTHROPIC_API_KEY` — paste in Patrick's own Anthropic API key (from https://console.anthropic.com — he'll need his own account/billing; this is a separate cost from Claude Code itself, pay-per-use and small at this volume).
4. Wrangler will print the deployed Worker URL (something like `https://patrick-training-coach.<subdomain>.workers.dev/`). Put that into `DEFAULT_WORKER_URL` in `index.html`, replacing the placeholder.
5. Confirm `ALLOWED_ORIGINS` in `worker.js` matches wherever the app is actually hosted (see step 3), then redeploy if you changed it.

### 5. Local preview

Google Sign-In requires `http://localhost`, not `file://`. To preview locally:
```bash
python3 -m http.server 8080
```
then open `http://localhost:8080/index.html`. On localhost the app skips the sign-in gate entirely for convenience.

## Data storage model

Everything lives in Firestore, in Patrick's own project, under these collections:
- `workouts` — one doc per logged session (planned workout + what was actually done: exercises, sets, reps, weight, feel)
- `userData` — daily state (readiness, sleep, etc.) — doc ID `dailyState`
- `coachSessions` — AI coach conversation history, keyed by date
- `fuelLogs` — nutrition/fuel tracking, keyed by date
- `oura` — Oura Ring biometric data, if he gets one and wants to sync it

The planned workouts themselves (the prescription — what circuits/exercises/weights are scheduled for a given date) live as hardcoded JS objects in `index.html`'s `DATE_WORKOUTS` constant, not in Firestore. Firestore only holds what was actually logged. This means new workout plans are added by editing `index.html` and deploying (see `/plan-workouts` and `/deploy` skills below) — not through any Firestore write.

## Login flow

Google Sign-In, gated to a single allowed email (set in both `index.html`'s `ALLOWED_EMAILS` and `firestore.rules`' `isOwner()` check). Anyone else who opens the URL gets a sign-in screen but can't read or write any data — the app is public, the data isn't.

## Skills available in this repo

- **`/plan-workouts`** — design a block of workouts (asks about goals/constraints, checks Firestore history, runs a coach-agent review, writes `DATE_WORKOUTS` entries into `index.html`)
- **`/log-pt`** — log a personal training session from notes or a photo, cross-references the last session for progressions
- **`/deploy`** — commit + QA review + push changes to `index.html` live

Run `reference/customization-questions.md` with Patrick before the first real `/plan-workouts` — it's a list of questions to fill in his actual profile, goals, and constraints, since right now the app still has some generic/carried-over defaults from Sophie's version.

## Known history (context, not action items)

The 3 docs in `reference/firestore-logged-sessions.json` are basically everything that made it into Sophie's shared Firestore project before this fork — and even those were backfilled by Sophie from her own notes, not logged live by Patrick through the app. That's the missing-rules bug described in "First-time setup" step 1 — his real-time logging was silently failing the whole time. Once this instance is set up correctly, that shouldn't happen again; just worth knowing the pre-fork history is thin for a reason that had nothing to do with his actual training.
