# Customization Questions — Ask Patrick These First

This app was forked from Sophie's training tracker, so a lot of the defaults in `index.html` and the skills are still generic or copied from her setup. Before designing any real workouts, Patrick's Claude should walk through these questions and use the answers to fill in:
- The `ATHLETE PROFILE` block in `index.html` (`COACH_CONTEXT`, search for `REPLACE this profile`)
- The Athlete Profile section of `CLAUDE.md`
- Anything below marked "affects the app" also needs a code change, not just a note

Ask these conversationally, not as a form dump — a few at a time, in whatever order makes sense for the conversation.

## Goals & training background

1. What are you training for right now — general fitness, a specific event, strength goals, something else?
2. How long have you been doing structured strength training? (You started Feb 2026 per the carried-over history — still accurate?)
3. How many days a week do you want to train, and are there fixed days that don't work (work schedule, standing commitments)?
4. Any sports or activities you're training to support (handball, other)?

## Equipment & location

5. Where are you training — home gym, commercial gym (which chain/location), hotel gyms while traveling, a mix?
6. What equipment do you actually have consistent access to? (barbell, dumbbells, cables, machines, bands, bodyweight only)
7. Does your equipment access change with travel or season? If so, when should Claude ask before designing a block vs. just assume the default?

## Injury history & constraints

8. Any current injuries, old injuries that still flare up, or areas you're cautious with?
9. Any exercises you've been told to avoid or modify (by a doctor, PT, past experience)?
10. Do you have any known biomechanical quirks worth flagging (leg length difference, previous surgery, mobility restriction)?

## Personal Training

11. You mentioned PT is likely resuming — do you have a start date, or is it still open? Once it starts, `log-pt` will need real sessions to cross-reference, so the first session or two won't have history to compare against.
12. Is your trainer designing the PT sessions, or do you want Claude proposing exercises for you to bring to the trainer?

## Cueing & communication style

13. Do you learn better from visual cues ("imagine reaching overhead") or kinesthetic/verbal cues ("drive through the heel, chest up")? (This mattered for Sophie because of aphantasia — worth checking rather than assuming it applies to you too.)
14. Any preference on how detailed workout notes/cues should be — minimal, or spell everything out?

## Nutrition / fuel logging (if you plan to use that feature)

15. Any food allergies or dietary restrictions worth knowing about before Claude ever suggests fuel/nutrition content?
16. Do you want to actively use the fuel logging feature, or skip it?

## AI Coach feature

17. Do you want the in-app AI coach chat enabled? It needs its own Anthropic API key and a small always-on cost (pennies per conversation) — see CLAUDE.md "Cloudflare Worker setup." If you'd rather skip it for now, that's easy to leave disabled.

## Technical comfort (affects how much hand-holding the setup steps need)

18. Have you used git/GitHub before, or is this new? (Just changes how much Claude should explain each step vs. move fast.)
19. Do you want to review every workout plan before it's written to the app, or are you comfortable with Claude just designing and deploying once it knows your patterns?

---

Once these are answered, update `index.html`'s `COACH_CONTEXT` block and `CLAUDE.md`'s Athlete Profile section together so they stay in sync — the app's AI coach reads from the former, Claude reads from the latter.
