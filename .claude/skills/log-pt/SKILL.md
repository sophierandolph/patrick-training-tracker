---
name: log-pt
description: Log a Personal Training session to Firestore from Patrick's handwritten notes or verbal summary. Reads photos, structures exercises into circuits, cross-references last session for progressions, and writes to the database.
allowed-tools: Bash, Read, Glob, Grep, Agent
---

Log PT session for: $0

## Workflow

### Step 1: Get the session details

Patrick will provide one or more of:
- A photo of handwritten notes (read and transcribe)
- A text/voice summary of exercises
- Corrections to your transcription

If Patrick sends a photo:
1. Read the image. If it's upside down or rotated, use `sips -r [degrees] [input] --out /tmp/pt_rotated.jpg` to fix it, then re-read.
2. Transcribe what you can read and present it grouped by what looks like circuits.
3. **Walk through one exercise at a time.** Confirm each exercise individually before moving to the next — name, weight, reps, sets, movement details. Do not batch confirmation questions across multiple exercises.
4. Skip per-exercise feel ratings if he doesn't recall them. Ask for overall feel at the end.

For each exercise, collect:
- **Name** (use consistent names matching Firestore history for getLastSessionData matching)
- **Sets and reps** (note if reps vary per set)
- **Weight** (note if weight progresses across sets, e.g. "6lb set 1, 7lb sets 2-3")
- **Any notes** (form cues, equipment details, modifications)

Also ask:
- **How did it feel overall?** (1-5 effort scale)
- **Any pain or discomfort notes?** (check the Athlete Profile in CLAUDE.md for any flagged areas first)
- **Anything new or notable?** (new exercise, weight PR, trainer feedback)

### Step 2: Check for existing entry

The session may already have a placeholder entry in Firestore (logged via app with just effort rating).

```python
python3 << 'PYEOF'
import firebase_admin
from firebase_admin import credentials, firestore
try:
    firebase_admin.get_app()
except ValueError:
    cred = credentials.Certificate("~/.config/patrick-training-tracker/service-account.json")
    firebase_admin.initialize_app(cred)

db = firestore.client()
# Replace DATE with actual date
docs = db.collection('workouts').where('date', '==', 'DATE').get()
for doc in docs:
    d = doc.to_dict()
    print(f"DocID: {doc.id}")
    print(f"  workout: {d.get('workout')}")
    print(f"  type: {d.get('type')}")
    print(f"  overallFeel: {d.get('overallFeel')}")
    has_real_exercises = d.get('exercises') and len(d.get('exercises', [])) > 1
    print(f"  has detailed exercises: {has_real_exercises}")
PYEOF
```

If an entry exists with placeholder exercises (e.g., just "PT Session" with 1 exercise), update it.
If no entry exists, create a new one.

### Step 3: Cross-reference last PT session

Fetch the most recent PT session from Firestore to compare weights and flag progressions:

```python
python3 << 'PYEOF'
import firebase_admin
from firebase_admin import credentials, firestore
try:
    firebase_admin.get_app()
except ValueError:
    cred = credentials.Certificate("~/.config/patrick-training-tracker/service-account.json")
    firebase_admin.initialize_app(cred)

db = firestore.client()
# IMPORTANT: don't use order_by with where (requires composite index).
# Fetch all PT docs, filter for ones that actually have a populated exercises array,
# then sort in Python. Many PT docs are app-created stubs with no exercises -- skip those.
all_docs = db.collection('workouts').where('workout', '==', 'Personal Training').get()
detailed = [d.to_dict() for d in all_docs if d.to_dict().get('exercises')]
detailed.sort(key=lambda x: x.get('date',''), reverse=True)
for d in detailed[:3]:
    print(f"\n{d.get('date')} | {d.get('workout')}")
    for ex in d.get('exercises', []):
        sets_str = []
        for s in ex.get('sets', []):
            w = s.get('weight', '')
            r = s.get('reps', '')
            sets_str.append(f"{w}x{r}" if w else f"x{r}")
        print(f"  {ex.get('name')}: {' / '.join(sets_str)}")
PYEOF
```

Compare exercises side by side. Note:
- Weight increases (flag as progression)
- Weight decreases (flag as regression, ask if intentional)
- New exercises not in last session
- Exercises dropped from last session

### Step 4: Confirm with Patrick

Present the structured data back to Patrick before writing:

```
Circuit 1 (3 rounds):
1. Walking Lunges -- 15lb DBs, 16 reps (8/side)
   [Last session: 15lb -- holding]
2. Lat Pulldown -- 75lb x 10
   [Last session: 70lb -- PROGRESSION +5lb]
3. ...

Circuit 2 (3 rounds):
...

Overall feel: 4/5
Notes: ...
```

Wait for Patrick to confirm or correct before writing.

### Step 5: Write to Firestore

```python
python3 << 'PYEOF'
import firebase_admin
from firebase_admin import credentials, firestore
try:
    firebase_admin.get_app()
except ValueError:
    cred = credentials.Certificate("~/.config/patrick-training-tracker/service-account.json")
    firebase_admin.initialize_app(cred)

db = firestore.client()

exercises = [
    # Build exercise list from confirmed data
    # Format:
    # {
    #     "name": "Exercise Name",
    #     "circuit": "Circuit 1",
    #     "sets": [
    #         {"reps": 10, "weight": 75, "feel": 3, "notes": "optional"},
    #     ]
    # },
]

doc_id = 'DATE_Personal_Training'  # or update existing doc ID
doc_ref = db.collection('workouts').document(doc_id)

data = {
    'exercises': exercises,
    'focus': '',       # Build from circuit themes + progression notes
    'notes': '',       # Pain notes, trainer feedback, anything notable
    'duration': 60,    # Ask Patrick or estimate
    'overallFeel': 4,  # From app or ask Patrick
    'intensity': 4,    # App uses this field; mirror overallFeel
}
# `type` handling -- two cases (see Step 2 result):
# (1) UPDATING an existing app stub: do NOT include `type` in the update.
#     The stub's `type === 'External Activity'` is what makes the app's
#     "logged" check pass; overwriting it (e.g. to 'Strength') makes the
#     tile show as unlogged and tempts a re-log that clobbers exercises.
# (2) CREATING a new doc (no app stub existed): you MUST add
#     data['type'] = 'External Activity' before writing. Without it, the
#     tile shows as unlogged in the app even though the data is in
#     Firestore.
if creating_new_doc:
    # The app's "logged" check on activity tiles requires ALL of:
    #   type === 'External Activity'
    #   activityId === 'personal_training'
    # AND the doc must appear in the snapshot listener, which uses
    # .orderBy('timestamp', 'desc') -- Firestore orderBy EXCLUDES docs
    # without that field. So a doc missing `timestamp` is invisible to
    # the app entirely (not just "shown as unlogged" -- not in history).
    from datetime import datetime, timezone
    now = datetime.now(timezone.utc)
    iso_ts = now.strftime('%Y-%m-%dT%H:%M:%S.') + f"{now.microsecond // 1000:03d}Z"
    data['type'] = 'External Activity'
    data['activityId'] = 'personal_training'  # matches EXTERNAL_ACTIVITIES entry id
    data['activityType'] = 'Strength'
    data['location'] = 'Gym'
    data['timestamp'] = iso_ts  # required for snapshot listener to include doc

# Use update() if doc exists, set() with merge if creating new
doc_ref.update(data)  # or doc_ref.set(data, merge=True) for new docs

# READ-AFTER-WRITE VERIFICATION (mandatory).
# Never tell Patrick "saved" until you've read it back and counted.
verify = doc_ref.get().to_dict()
written = verify.get('exercises', [])
assert len(written) == len(exercises), f"FAIL: wrote {len(exercises)} but doc has {len(written)}"
assert verify.get('overallFeel') is not None, "FAIL: overallFeel missing"
assert verify.get('type') == 'External Activity', f"FAIL: type missing or wrong ({verify.get('type')}) -- app won't show as logged"
assert verify.get('activityId') == 'personal_training', f"FAIL: activityId missing -- app tile won't match log"
assert verify.get('timestamp'), f"FAIL: timestamp missing -- app snapshot listener (.orderBy('timestamp')) will exclude doc"
print(f"VERIFIED: {doc_id} has {len(written)} exercises, feel={verify.get('overallFeel')}, type={verify.get('type')}, activityId={verify.get('activityId')}, timestamp={verify.get('timestamp')}")
PYEOF
```

### Step 6: Look-ahead review (agent team)

After writing succeeds, review the next 7 days of planned strength sessions to flag overlaps, fatigue stacking, or injury risks created by this PT session. **Do this in parallel via three Agent calls** — do not synthesize from your own reading alone, the agents are the work.

**Inputs to gather first (one read each):**
- `DATE_WORKOUTS` entries for the next 7 days from `index.html` in this repo (grep for the upcoming dates)
- Active injury flags from the Athlete Profile section of `CLAUDE.md`
- Upcoming events / schedule notes from the same file

**Launch these 3 agents in parallel (single message, 3 Agent tool calls):**

1. **Coach agent (`general-purpose`)** — strength & conditioning lens.
   - Prompt includes: today's PT exercises with weights/reps/feel, the next 7 days of planned strength sessions (full exercise lists), injury flags.
   - Asks: Are there movement-pattern repeats within 48hr? Volume stacking? Should any planned exercise be swapped or reduced? Suggest specific subs from the same movement pattern.

2. **Recovery/load agent (`general-purpose`)** — fatigue management lens.
   - Same inputs.
   - Asks: Does the PT session push the next session into "digging a hole" territory? Keep / modify / swap recommendation per upcoming session.

3. **Injury/prehab agent (`general-purpose`)** — tissue-specific lens.
   - Same inputs + extra emphasis on any tissue flagged in the Athlete Profile.
   - Asks: Did PT load any flagged tissue? Which upcoming exercises should be watched, modified, or swapped?

**Synthesis rules:**
- All 3 agents converge on a change → high confidence, surface as a clear recommendation.
- 2 of 3 converge → surface with the dissent noted briefly.
- Only 1 flags → mention as a watch item, not a recommendation.
- All 3 say "no changes needed" → say so in one line and move on. Don't manufacture concerns.

**Output format (after agents return):**

```
## Look-ahead (next 7 days)

[One-line summary: "All clear" or "X recommended changes"]

[Per-day recommendations only where action is suggested:]

**Wed Apr 8 — Upper Body**
- [Recommendation, e.g., "Reduce shoulder press volume — PT loaded posterior shoulder"]
- Why: [one line]

[Watch items, if any:]
- Right shoulder on overhead work this week (1 agent flagged)
```

Do not auto-edit `index.html`. Surface the recommendations and ask Patrick if he wants the changes applied. If he says yes, make the edits and run `/deploy`.

### Step 7: Summary

After the look-ahead, print a brief wrap-up:
- Exercises logged (count)
- Progressions noted
- Any flags for next session (e.g., "rear fly at 7lb felt good -- try 8lb next time")
- Injury status if mentioned
- Look-ahead headline (e.g., "2 sessions flagged for trim, see above")

## Exercise naming conventions

Use consistent names across sessions so Firestore history matching works (`getLastSessionData()` matches on exact name). When a new exercise appears, check Firestore history first for how similar exercises were named previously, and prefer the existing name over inventing a new one (e.g. don't alternate between "Lat Pulldown" and "LPD").

## Data shape reference

Match the `saveWorkout()` format from the app:
- `date`: 'YYYY-MM-DD'
- `workout`: string (e.g., 'Personal Training')
- `type`: 'Strength'
- `overallFeel`: number 1-5
- `duration`: number (minutes)
- `exercises`: array of { name, circuit, sets: [{ reps, weight, feel, notes }] }
- `focus`: string (session theme / progression notes)
- `notes`: string (pain, trainer feedback, observations)

## Important notes

- Service account key: `~/.config/patrick-training-tracker/service-account.json` (see CLAUDE.md "Firebase setup" for how to create this)
- PT sessions use circuits of 3 exercises, 3 rounds each (default structure) unless Patrick's trainer structures it differently — ask if unsure
- Default reps: 10 per exercise unless noted
- Timed exercises (planks, holds): 30 seconds unless noted
- Feel scale: 1=Easy, 2=Moderate, 3=Hard, 4=Very Hard, 5=Max. Default to 3 if not specified per exercise.
- The "Edit Logged Sets" button in the app is intentionally hidden for PT sessions (no workout definition to re-render from)
- **Doc ID consistency:** Always update the existing `DATE_Personal_Training` doc (created by the app). If no app entry exists, create with that exact ID -- never let Firestore auto-generate.
- **Field names:** App uses `intensity` for the 1-5 effort. Some code paths write `overallFeel`. Write BOTH so nothing breaks.
