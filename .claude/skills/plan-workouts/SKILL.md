---
name: plan-workouts
description: Design weekly workout plans for Patrick's training tracker. Fetches recent history from Firestore, asks Patrick for constraints and goals, runs a coach agent review, then builds DATE_WORKOUTS entries and inserts them into index.html.
allowed-tools: Bash, Read, Edit, Write, Agent, Glob, Grep
---

Plan workouts for: $0

## First time only

If `reference/customization-questions.md` still has unanswered questions, or `CLAUDE.md`'s Athlete Profile section still has `[FILL IN]` placeholders, walk through those with Patrick before designing anything. Everything below assumes you already know his goals, equipment access, schedule, and injury history.

## Pre-Planning Checklist (MANDATORY)

Before designing ANY new workouts, complete every step:

### Step 1: Gather data (run in parallel)

1. **Fetch recent Firestore history** (last 28 days -- need 4 weeks for variety tracking and volume baselines):
```python
python3 << 'PYEOF'
import firebase_admin
from firebase_admin import credentials, firestore
from datetime import datetime, timedelta
try:
    firebase_admin.get_app()
except ValueError:
    cred = credentials.Certificate("~/.config/patrick-training-tracker/service-account.json")
    firebase_admin.initialize_app(cred)

db = firestore.client()
cutoff = (datetime.now() - timedelta(days=28)).strftime('%Y-%m-%d')
docs = db.collection('workouts').where('date', '>=', cutoff).order_by('date', direction=firestore.Query.DESCENDING).get()
for doc in docs:
    d = doc.to_dict()
    date = d.get('date', '?')
    name = d.get('workout', d.get('type', '?'))
    feel = d.get('overallFeel', '')
    focus = d.get('focus', '')
    notes = d.get('notes', '')
    print(f'{date} | {name} | feel: {feel}')
    if focus: print(f'  focus: {focus}')
    if notes: print(f'  notes: {notes}')
    for ex in d.get('exercises', []):
        sets_str = []
        for s in ex.get('sets', []):
            w = s.get('weight', '')
            r = s.get('reps', '')
            f = s.get('feel', '')
            sets_str.append(f'{w}x{r}({f})' if f else f'{w}x{r}')
        if sets_str: print(f'    {ex.get("name", "?")}: {" / ".join(sets_str)}')
    print()
PYEOF
```

2. **Read the design reference:** `reference/workout-design-best-practices.md` in this repo — covers app-specific gotchas (perSide, simple:true, deload rules) and general programming principles Sophie's tracker was built around.

3. **Check what's already planned** -- read current `DATE_WORKOUTS` entries in `index.html` to see the last planned date and avoid gaps or overlaps.

4. **Read Patrick's history export** (first time only, or if useful context) -- `reference/workout-history-summary.md` and `reference/workout-history-export.js` have his pre-app workout history (through Jul 2026), originally designed to mirror Sophie's sessions at his own weights.

### Step 2: Analyze the data

Before asking Patrick anything, build these internal analyses from the Firestore history:

**A. Injury/discomfort scan:**
Search all `notes` and `focus` fields from the last 28 days for keywords: pain, tight, sore, discomfort, tweak, strain, careful. Cross-reference against the Athlete Profile in CLAUDE.md. Surface any flags prominently. If something is mentioned 2+ times, it's a pattern that MUST influence the plan.

**B. Exercise variety audit:**
For each exercise that appears in 4+ of the last 4 weeks with the same weight and rep scheme, flag it as stale. Suggest a swap or variation. Don't swap for the sake of it -- only when the movement pattern and weight have plateaued AND feel ratings aren't improving.

**C. Weekly volume summary:**
Count weekly sets per muscle group from the last 2-3 weeks (push, pull, legs, core, other). Flag any group that's clearly underprogrammed or overprogrammed relative to Patrick's stated goals.

### Step 3: Ask Patrick

Before designing, ask about:
1. **Date range** -- which dates need workouts?
2. **Schedule constraints** -- any travel, events, conflicts for the period?
3. **How he's feeling** -- any soreness, injuries, energy level?
4. **Inspiration** -- any videos, exercises, or drills he wants to try?
5. **Goals for the block** -- strength, conditioning, hypertrophy, general fitness?
6. **Gym/equipment access** for the period, if it's changed

Also share with him:
- Any injury/discomfort flags from Step 2A
- Any staleness flags from Step 2B
- Volume summary from Step 2C if anything looks off

Do NOT proceed to design until Patrick answers.

### Step 4: Design the workouts

**Key principles (full detail in `reference/workout-design-best-practices.md`):**
- Plan every day in the range -- no gaps. Rest/recovery days get an explicit `DATE_WORKOUTS` entry, not silence.
- Progress weights based on Firestore history (last session's working weights + feel)
- Every unilateral exercise needs `perSide: true`
- Never use `simple: true` on a circuit that has weighted exercises
- Deload by cutting rounds/volume, not dropping weight below what's already been hit
- Timed/continuous drills get duration embedded in the exercise name, not just `isCardio`/`isHold` fields
- Don't duplicate the same exercise in warmup and main circuit without a clearly different purpose
- Check location realism — does this gym/space actually have the equipment listed?
- On any intentionally light/short day, say why in the `condition` field (e.g. "Connector day — intentionally light to protect Friday's session")

**DATE_WORKOUTS format:**
```javascript
'YYYY-MM-DD': {
    type: 'Upper Body',  // or 'Lower Body', 'Full Body', 'Conditioning', 'Recovery', 'Rest Day'
    name: 'Upper Body -- Week N',
    duration: '55 min',
    location: 'Gym name',
    condition: 'Equipment/context notes',  // optional
    focus: 'What to focus on this session',
    circuits: [
        {
            name: 'Warm-Up',
            exercises: [
                { name: 'Exercise Name', sets: 1, reps: 15, notes: 'Cue or instruction' }
            ]
        },
        {
            name: 'Circuit A: Description',
            rounds: 3,
            rest: '90 sec between rounds',
            exercises: [
                { name: 'Exercise Name', sets: 3, reps: 10, weight: 60, notes: 'Last: 55 lb, felt Easy. Try 60.' },
                { name: 'Unilateral Exercise', sets: 3, reps: 12, perSide: true, notes: 'Bodyweight' }
            ]
        },
        {
            name: 'Cool-Down',
            exercises: [
                { name: 'Stretch Name', isHold: true, holdTime: 30, perSide: true }
            ]
        }
    ]
}
```

**Multi-workout days:**
```javascript
'YYYY-MM-DD': [
    { type: 'Recovery', name: 'Morning Mobility', circuits: [...] },
    { type: 'Upper Body', name: 'Upper Body -- Week N', circuits: [...] }
]
```

**Progression rules:**
- If last session feel was "Easy" on all sets: bump weight by smallest increment
- If last session feel was "Hard" or worse on 2+ sets: hold weight or drop
- If exercise is new: start conservative, note "first session" in notes
- Deload weeks: cut rounds/volume ~40-50%, hold weight

### Step 5: Coach agent review

**BEFORE showing Patrick the plan**, spin up a coach agent (`subagent_type: general-purpose`) with the following prompt. Pass it the full proposed plan + the data from Steps 1-2 + the Athlete Profile from CLAUDE.md.

```
You are a strength and conditioning coach reviewing a weekly training plan for [paste Athlete Profile from CLAUDE.md here].

Review the proposed plan and check:

1. Progressive overload logic -- are weight progressions justified by the last session's feel data? Flag jumps >10% or missed progressions on all-Easy sessions.
2. Recovery spacing -- adequate recovery between sessions targeting the same muscle groups? (Minimum 48 hours for heavy work on the same group.)
3. Weekly volume balance -- count total sets per muscle group. Flag anything clearly under- or over-programmed. Check push:pull ratio is roughly balanced.
4. Injury/prehab coverage -- does the plan address any flagged injury areas from the Athlete Profile?
5. Exercise selection -- any exercises that need modification notes for Patrick's specific constraints (equipment, injury history, experience level)?
6. Location realism -- for each workout, check the specified location against the exercises. Flag anything that can't realistically be done there.
7. Red flags -- any injury/discomfort patterns from recent history that the plan doesn't adequately address?

Return:
- PASS or NEEDS REVISION
- List of specific issues (if any), each with a concrete fix
- One overall comment on plan quality
```

If the coach agent returns NEEDS REVISION, fix the issues before proceeding. If minor, fix inline. If structural (recovery spacing, volume imbalance), redesign the affected days.

### Step 6: Present the plan

Show Patrick a week-at-a-glance summary table:

| Day | Date | Workout | Focus | Est. Duration | Notes |
|-----|------|---------|-------|---------------|-------|
| Mon | Mar 23 | Upper Body | Push progression | 55 min | Cable row → single-arm (variety swap) |
| Tue | Mar 24 | Recovery | Mobility | 20 min | |
| ... | ... | ... | ... | ... | ... |

Every day in the range should appear in this table.

Also include:
- **Volume summary:** sets per muscle group
- **Progression notes:** which exercises are going up, holding, or swapping
- **Injury accommodations:** what adjustments were made for any flagged discomfort
- **Coach agent verdict:** PASS or summary of what was revised

Wait for Patrick's approval or adjustments.

### Step 7: Insert into index.html

Once approved:

1. Find the `DATE_WORKOUTS` object in `index.html`
2. Add entries for EVERY day in the planned range -- training days, recovery days, all of them.
3. Keep entries sorted chronologically

### Step 8: Deploy

Use `/deploy "Add workouts for [date range]"` to run the full deploy process (parallel QA agents, commit, preview, push).
