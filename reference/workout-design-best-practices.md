# Workout Design Best Practices

Patterns learned the hard way while building and running Sophie's version of this app (the one this repo is forked from). They're app-specific gotchas plus general programming principles — both worth keeping since the app enforces almost none of them automatically.

## App data-model gotchas (these cause silent bugs if missed)

**`perSide: true` on every unilateral exercise.**
Without it, `reps: 8` on a single-leg RDL or Bulgarian split squat logs as 8 total reps, not 8 per leg. Any exercise with "each side," "each leg," "each arm," or single-limb loading in the name needs this flag. Easy to miss — do a pass after writing each circuit and ask "is this done one side at a time?"

**Never use `simple: true` on a circuit with weighted exercises.**
`simple: true` renders every exercise in that circuit as a tap-to-complete checkbox — no way to log weight, reps, or feel. Correct for bodyweight mobility, cardio intervals, and timed holds. Wrong for anything where the actual weight matters (main lifts, accessories, weighted prehab). When in doubt, omit `simple` entirely — the full logging modal is always safe.

**Timed/continuous drills: embed duration in the exercise name.**
`isCardio: true, duration: X` and `isHold: true, holdTime: X` don't reliably surface in the UI — they can render as blank or "Nonex1". Put the actual time or distance directly in the exercise name: "Farmer Carry — 40m", "Plank Hold — 45 sec", "Bike — 10 min Zone 2". Belt-and-suspenders: set the field AND name it.

**Reused blocks (warmups, cooldowns, prehab circuits) should be named constants, not copy-pasted inline.**
If the same 4-exercise cooldown shows up after every conditioning session, define it once (e.g. `BLOCK_COOLDOWN`) and reference it, rather than retyping it into every `DATE_WORKOUTS` entry. Keeps the data clean and stops drift between copies.

**Read-after-write on every Firestore write.**
After any `set()`/`update()` to a workout doc, `.get()` it back and assert the field counts and required scalars are actually there before telling Patrick "saved." A write that silently fails (bad doc ID, missing required field, out-of-context session) is worse than no write, because it looks done.

## General programming principles

**Deload by cutting volume, not dropping weight.**
When a session needs to be easier (deload week, taper, banked fatigue), the default lever is fewer rounds/sets — not lighter weight on the same reps. Dropping weight below what's already been hit tends to feel like a wasted session; cutting a round preserves the intensity feel while cutting total fatigue. Only drop weight below a proven working weight if there's an actual reason (new injury, a trainer recalibration, an explicit ask).

**Progression rules:**
- Last session: Easy on all sets → bump weight by the smallest available increment
- Last session: Hard or worse on 2+ sets → hold weight, don't push
- Brand-new exercise → start conservative, note "first session" so next time has a real baseline
- Deload week → cut rounds ~40-50%, hold weight rather than reducing it

**Superset/pairing rules for public gyms.**
Pair exercises that are physically near each other (same cable tower, same DB rack, adjacent machines) — don't design a circuit that has someone walking across the gym floor between exercises. Cap circuits at 2 exercises if training solo with limited equipment access at busy hours; 3 is fine if the gym is quiet or the equipment is dedicated. Bands and other accessory tools belong in warmup activation or a dedicated finisher — don't weave them into the main lifting sets, it creates awkward setup/teardown mid-circuit.

**Don't duplicate an exercise across warmup and main circuit without a clear reason.**
If the same movement shows up in both, either the two instances serve genuinely different purposes (light activation primer vs. real working sets — and the notes should say so explicitly) or it should only appear once. An unexplained duplicate reads as a mistake.

**Location realism is a real design step, not an afterthought.**
Before finalizing any session — even a "simple" recovery day — check: what does each exercise actually need, are exercises grouped so there's no unnecessary back-and-forth, does the sequence make sense for the actual facility. Apply this to every session, not just the complex ones; skipping it on "easy" days is exactly when it gets missed.

**Name the intent on intentionally light days.**
If a workout is deliberately short or easy (taper day, connector day between two harder sessions, deload), say so explicitly in the `condition` field — "Intentionally light to protect Friday's session," not just the surrounding logistics. A short workout with no stated reason reads as a mistake, not a plan.

**Plan every day in a range — no silent gaps.**
Rest and recovery days get a real `DATE_WORKOUTS` entry too, not just an absence. An explicit recovery entry ("Recovery — mobility + walk, 20 min") is a coaching decision; a missing entry just looks unplanned.

**Full design process every time, even for "simple" sessions.**
Don't skip the checklist (location realism, exercise sequencing, progression logic) just because a session looks straightforward. A short recovery day still deserves the same pass as a full strength session — that's usually exactly where corners get cut and mistakes slip through.
