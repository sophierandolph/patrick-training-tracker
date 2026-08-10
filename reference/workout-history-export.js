    const DATE_WORKOUTS = {

    '2026-05-27': {
      type: 'Recovery',
      name: 'Drive Day — Active Rest',
      duration: '15 min',
      location: 'Blackfoot, ID Rest Area',
      condition: 'Sleeping at Blackfoot ID rest area. No gym.',
      focus: 'Shake out legs from the drive. Gentle only.',
      circuits: [
        {
          name: 'Evening Walk + Stretch',
          simple: true,
          exercises: [
            { id: 'm27_1', name: 'Walk (rest area)', sets: 1, reps: 1, isCardio: true, duration: 900, notes: '15 min easy.', noWeight: true },
            { id: 'm27_2', name: 'Standing Hip Flexor Stretch', sets: 1, reps: 1, isHold: true, holdTime: 45, perSide: true, noWeight: true },
            { id: 'm27_3', name: 'Standing Calf Stretch', sets: 1, reps: 1, isHold: true, holdTime: 30, perSide: true, noWeight: true },
            { id: 'm27_4', name: '90/90 Hip Stretch', sets: 1, reps: 1, isHold: true, holdTime: 60, perSide: true, noWeight: true }
          ]
        }
      ]
    },

    '2026-05-28': {
      type: 'Strength',
      name: 'Upper Body — Return Week, Day 1',
      duration: '55 min',
      location: 'Planet Fitness Idaho Falls',
      condition: "Planet Fitness Idaho Falls. First gym session on the road. Weights at ~80% of PT weights. Being sore before a workout doesn't mean you shouldn't do it — light movement clears metabolic waste and speeds recovery. Start, and your body will thank you by the second circuit.",
      focus: 'Cardio first for full-body blood flow. Pull before push. Start lighter than you think you need to.',
      circuits: [
        {
          name: 'Warm-Up A: Cardio (10 min)',
          simple: true,
          exercises: [
            { id: 'm28_wA1', name: 'Treadmill — Interval Walk/Jog', sets: 1, reps: 1, isCardio: true, duration: 600, notes: '2 min walk → 4× (1 min jog 65% / 1 min walk) → 2 min walk.', noWeight: true }
          ]
        },
        {
          name: 'Warm-Up B: Achilles Tendon Primer',
          simple: true,
          exercises: [
            { id: 'm28_wB1', name: 'Isometric Calf Hold (single leg)', sets: 2, reps: 1, isHold: true, holdTime: 30, perSide: true, noWeight: true, notes: 'Rise to tiptoe on one foot, hold 30 sec without lowering. 2 sets each foot. Loads the Achilles tendon before the slow raises later.' }
          ]
        },
        BLOCK_UB_WARMUP,
        {
          name: 'A. Horizontal Pull + Core (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'm28_a1', name: 'Seated Cable Row', sets: 3, reps: 10, weight: 55, notes: 'Return week target: 55 lb. Full pull, pause, controlled return.' },
            { id: 'm28_a2', name: 'Single Arm DB Row', sets: 3, reps: 10, weight: 30, perSide: true, notes: '30 lb. Row from the lat, not the arm. Brace hard.' },
            { id: 'm28_a3', name: 'Tall-Kneeling Pallof Press', sets: 3, reps: 1, isHold: true, holdTime: 20, perSide: true, weight: 15, notes: 'Cable at chest height. Kneel perpendicular to the anchor. Press out and hold — resist the rotation, not the weight. 20 sec each side. Return week: 15 lb.' }
          ]
        },
        {
          name: 'B. Vertical Pull + Shoulder (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'm28_b1', name: 'Lat Pulldown', sets: 3, reps: 10, weight: 70, notes: 'Return week: 70 lb. Pull to upper chest. Controlled 2-3 sec descent.' },
            { id: 'm28_b2', name: 'Band Pull-Aparts', sets: 3, reps: 15, noWeight: true, notes: 'Arms straight. Squeeze at end range.' },
            { id: 'm28_b3', name: 'Rear Delt Fly', sets: 3, reps: 12, weight: 15, notes: 'Machine reverse pec deck or 15 lb DBs incline chest-supported.' }
          ]
        },
        {
          name: 'C. Push + Core (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'm28_c1', name: 'DB Chest Press', sets: 3, reps: 10, weight: 25, notes: 'Return week: 25 lb DBs. Full ROM.' },
            { id: 'm28_c2', name: 'Lateral Raise', sets: 3, reps: 12, weight: 10, notes: '10 lb. Controlled — no swinging.' },
            { id: 'm28_c3', name: 'Scapular Push-Ups', sets: 3, reps: 10, noWeight: true, notes: 'Plank, arms straight. Sink chest (blades pinch), push floor away (blades spread).' }
          ]
        },
        {
          name: 'D. HSR Calf Raises — Achilles Loading',
          instructions: "Heavy Slow Resistance: 3-sec rise, 3-sec lower. The slow tempo IS the protocol — it loads the Achilles tendon differently than normal speed raises. Don't rush this.",
          exercises: [
            { id: 'm28_d1', name: 'HSR Calf Raise (Double Leg)', sets: 3, reps: 12, noWeight: true, notes: '3 sec up, pause, 3 sec down. Bodyweight. Use a step for full ROM. 60 sec rest between sets.' }
          ]
        },
        BLOCK_UB_COOLDOWN
      ]
    },

    '2026-05-29': {
      type: 'Strength',
      name: 'Lower Body — Return Week, Day 2',
      duration: '60 min',
      location: 'Planet Fitness Bozeman',
      condition: "Planet Fitness Bozeman. Show tonight — keep to ~60 min. Altitude ~4,800 ft: your heart rate will run higher than normal at the same effort. That's just altitude, not a fitness drop.",
      focus: 'Squat and hinge patterns. Leave enough in the tank for a great show.',
      circuits: [
        {
          name: 'Warm-Up A: Cardio (10 min)',
          simple: true,
          exercises: [
            { id: 'm29_wA1', name: 'Treadmill or Stationary Bike', sets: 1, reps: 1, isCardio: true, duration: 600, notes: '10 min easy — 60-65% effort.', noWeight: true }
          ]
        },
        {
          name: 'Warm-Up B: Hip Prehab + Achilles Primer',
          simple: true,
          exercises: [
            { id: 'm29_wB1', name: 'Isometric Calf Hold (single leg)', sets: 2, reps: 1, isHold: true, holdTime: 30, perSide: true, noWeight: true, notes: 'Tendon primer — rise to tiptoe, hold 30 sec, 2 sets each foot.' },
            { id: 'm29_wB2', name: 'Standing Hip Hydrants (band)', sets: 2, reps: 12, perSide: true, noWeight: true },
            { id: 'm29_wB3', name: 'Kickstand RDL (bodyweight)', sets: 1, reps: 8, perSide: true, noWeight: true }
          ]
        },
        {
          name: 'A. Squat Pattern + Core (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'm29_a1', name: 'DB Goblet Squat', sets: 3, reps: 10, weight: 30, notes: 'Return week: 30 lb. Pause 1 sec at bottom.' },
            { id: 'm29_a2', name: 'Box Step-Up', sets: 3, reps: 8, weight: 15, perSide: true, notes: '15 lb DBs. Drive through heel. Controlled return.' },
            { id: 'm29_a3', name: 'Side Plank Hold', sets: 3, reps: 1, isHold: true, holdTime: 30, perSide: true, noWeight: true }
          ]
        },
        {
          name: 'B. Hinge + Lunge (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'm29_b1', name: 'DB Romanian Deadlift', sets: 3, reps: 10, weight: 25, notes: 'Return week: 25 lb each hand. Push hips back, feel hamstrings — not lower back.' },
            { id: 'm29_b2', name: 'DB Reverse Lunge', sets: 3, reps: 8, weight: 20, perSide: true, notes: '20 lb. Step back, knee 1 inch off ground. Front knee over toe.' },
            { id: 'm29_b3', name: 'Tibialis Raise (wall)', sets: 2, reps: 20, noWeight: true, notes: 'Heels 12 inches from wall. Lift toes, lower slowly. Shin health.' }
          ]
        },
        {
          name: 'C. Machine Work (2 rounds)',
          exercises: [
            { id: 'm29_c1', name: 'Leg Press', sets: 2, reps: 12, notes: 'PF leg press — start with a moderate weight (2-3 feel). Full ROM, no knee cave.' },
            { id: 'm29_c2', name: 'Seated Leg Curl', sets: 2, reps: 12, notes: 'Controlled tempo. Hamstring health.' }
          ]
        },
        {
          name: 'D. HSR Calf Raises',
          instructions: '3-sec up, 3-sec down.',
          exercises: [
            { id: 'm29_d1', name: 'HSR Calf Raise (Double Leg)', sets: 3, reps: 12, noWeight: true, notes: 'Bodyweight, slow tempo. Use a step.' }
          ]
        },
        {
          name: 'Cool-Down',
          simple: true,
          exercises: [
            { id: 'm29_cd1', name: 'Figure-4 Hip Stretch', sets: 1, reps: 1, isHold: true, holdTime: 60, perSide: true, noWeight: true },
            { id: 'm29_cd2', name: 'Kneeling Hip Flexor Stretch', sets: 1, reps: 1, isHold: true, holdTime: 45, perSide: true, noWeight: true },
            { id: 'm29_cd3', name: 'Seated Hamstring Stretch', sets: 1, reps: 1, isHold: true, holdTime: 45, perSide: true, noWeight: true }
          ]
        }
      ]
    },

    '2026-05-30': {
      type: 'Strength',
      name: 'Upper Body — Return Week, Day 3',
      duration: '50 min',
      location: 'Planet Fitness Bozeman',
      condition: 'Planet Fitness Bozeman (passing through). 50-55 min max — road day.',
      focus: 'Vertical pull emphasis + rotator cuff. Complete the upper body week.',
      circuits: [
        {
          name: 'Warm-Up A: Cardio (10 min)',
          simple: true,
          exercises: [
            { id: 'm30_wA1', name: 'Stationary Bike', sets: 1, reps: 1, isCardio: true, duration: 600, notes: '10 min easy steady state.', noWeight: true }
          ]
        },
        BLOCK_UB_WARMUP,
        {
          name: 'A. Vertical Pull + Shoulder (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'm30_a1', name: 'Lat Pulldown', sets: 3, reps: 10, weight: 70, notes: 'Same as Thursday. Consistent return-week load.' },
            { id: 'm30_a2', name: 'Band Pull-Aparts', sets: 3, reps: 15, noWeight: true },
            { id: 'm30_a3', name: 'Incline DB T Raise', sets: 3, reps: 10, weight: 15, notes: 'Face down on incline bench. Thumbs up, T shape. Squeeze at top.' }
          ]
        },
        {
          name: 'B. Push + Rotator Cuff (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'm30_b1', name: 'DB Shoulder Press (Seated)', sets: 3, reps: 10, weight: 25, notes: 'Return week: 25 lb. Full overhead range.' },
            { id: 'm30_b2', name: 'External Rotation 90/90 (band)', sets: 3, reps: 12, noWeight: true, notes: 'Band at shoulder height. Goal post, both arms, rotate hands up. Scapula back. Do this every upper body session.' },
            { id: 'm30_b3', name: 'Internal Rotation 90/90 (band)', sets: 3, reps: 12, noWeight: true, notes: 'Turn around. Lighter tension. Hands rotate down.' }
          ]
        },
        {
          name: 'C. Arms + Achilles (2 rounds)',
          exercises: [
            { id: 'm30_c1', name: 'Bicep Curl', sets: 2, reps: 10, weight: 15, notes: '15 lb. Controlled. No swinging.' },
            { id: 'm30_c2', name: 'Cable Tricep Pushdown', sets: 2, reps: 12, weight: 25, notes: 'PF cable, rope or bar.' },
            { id: 'm30_c3', name: 'HSR Calf Raise (Single Leg)', sets: 3, reps: 10, noWeight: true, notes: 'PROGRESSION — single leg today. 3-sec up, 3-sec down. Wall for balance.' }
          ]
        },
        BLOCK_UB_COOLDOWN
      ]
    },

    '2026-05-31': {
      type: 'Recovery',
      name: 'Missouri Headwaters — Active Rest',
      duration: '30-45 min',
      location: 'Missouri Headwaters State Park',
      condition: 'Missouri Headwaters State Park. No gym. Three gym days in a row — rest is part of the plan.',
      focus: "Move gently. Let the week's work absorb.",
      circuits: [
        {
          name: 'Option A: Trail Walk (preferred)',
          simple: true,
          exercises: [
            { id: 'm31_1', name: 'Trail Walk — Missouri Headwaters', sets: 1, reps: 1, isCardio: true, duration: 2700, notes: '30-45 min easy.', noWeight: true }
          ]
        },
        {
          name: 'Option B: Band Circuit',
          simple: true,
          exercises: [
            { id: 'm31_2', name: 'Standing Hip Hydrants (band)', sets: 2, reps: 15, perSide: true, noWeight: true },
            { id: 'm31_3', name: 'Band Pull-Aparts', sets: 2, reps: 15, noWeight: true },
            { id: 'm31_4', name: 'External Rotation (band)', sets: 2, reps: 12, perSide: true, noWeight: true },
            { id: 'm31_5', name: 'Tibialis Raise', sets: 2, reps: 20, noWeight: true }
          ]
        }
      ]
    },

    '2026-06-03': {
      type: 'Strength',
      name: 'Full Body — Day 1',
      duration: '65 min',
      location: 'Livingston, MT',
      condition: 'Full gym available — barbell, KB, cable. Livingston is ~4,500 ft elevation: HR runs higher than expected at any given pace. Work by feel, not pace.',
      focus: 'Posterior chain as anchor. Rotational and anti-extension core. Standing push.',
      circuits: [
        {
          name: 'Warm-Up: Cardio + Activation (15 min)',
          simple: true,
          exercises: [
            { id: 'p_fb3_w1', name: 'Treadmill — Interval Walk/Jog', sets: 1, reps: 1, isCardio: true, duration: 600, notes: '2 min easy walk → 4× (1 min moderate push / 1 min walk) → 2 min easy. Work by effort, not pace — elevation makes HR run higher than normal.', noWeight: true },
            { id: 'p_fb3_w2', name: 'Copenhagen Adductor Hold (bench)', sets: 2, reps: 1, isHold: true, holdTime: 20, perSide: true, noWeight: true, notes: 'Side plank, top foot resting on bench. 20 sec each side. Adductor activation.' },
            { id: 'p_fb3_w3', name: 'Standing Hip Hydrants (band)', sets: 2, reps: 10, perSide: true, noWeight: true, notes: 'Mini band above knees. Kick leg out to side, controlled return. Hip abductor activation.' },
            { id: 'p_fb3_w4', name: 'Band Pull-Aparts', sets: 2, reps: 15, noWeight: true, notes: 'Arms straight at chest height. Pull apart fully, hold 1 sec. Shoulder blade activation.' },
            { id: 'p_fb3_w5', name: 'Face Pulls (band or cable)', sets: 2, reps: 12, noWeight: true, notes: 'Band or cable at face height. Pull to face, finish in goal post position. Squeeze shoulder blades at end range.' }
          ]
        },
        {
          name: 'Perturbation: Single-Leg Bench Sit-to-Stand',
          simple: true,
          exercises: [
            { id: 'p_fb3_p1', name: 'Single-Leg Bench Sit-to-Stand', sets: 3, reps: 5, perSide: true, noWeight: true, notes: 'Sit all the way down on bench, lift one foot, drive through the heel to stand on one leg. Slow controlled descent back down. Single-leg stability work — focus on control, not speed.' }
          ]
        },
        {
          name: 'A. Posterior Chain + Anti-Extension (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_fb3_a1', name: 'Barbell Romanian Deadlift', sets: 3, reps: 10, weight: 105, notes: 'Calibrate on set 1 — start at 95-105 lb. Hinge from the hips, soft knee bend, bar traces the legs down and back. Feel the hamstrings fully load at the bottom. No rounding at the low back.' },
            { id: 'p_fb3_a2', name: 'Hardstyle Dead Bug', sets: 3, reps: 8, perSide: true, noWeight: true, notes: 'Lower back PRESSED into the floor — actively pressed flat, not just neutral. Opposite arm and leg extend slow and long. Stop the rep the moment the low back lifts.' }
          ]
        },
        {
          name: 'B. Squat Pattern + Anti-Rotation (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_fb3_b1', name: 'KB Goblet Squat', sets: 3, reps: 10, weight: 35, notes: 'Start at 35 lb KB. Chest up, elbows inside knees at bottom. 1 sec pause at bottom.' },
            { id: 'p_fb3_b2', name: 'Cable Pallof Press (hold)', sets: 3, reps: 1, isHold: true, holdTime: 20, perSide: true, weight: 15, notes: 'Cable at chest height, stand perpendicular to the anchor. Hands clasped at chest, press out and hold 20 sec — resist the rotation pulling you toward the machine. Switch sides.' }
          ]
        },
        {
          name: 'C. Pull + Standing Push (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_fb3_c1', name: 'Bent-Over Barbell Row', sets: 3, reps: 10, weight: 85, notes: 'Start at 80-85 lb. Hip hinge to about 45°, row bar to lower sternum. Squeeze shoulder blades at the top. Full stretch at bottom.' },
            { id: 'p_fb3_c2', name: 'Landmine Press', sets: 3, reps: 10, perSide: true, weight: 20, notes: 'Wedge one end of a barbell in a corner or landmine attachment. Add 15-20 lb to the free end. Stagger stance, hold the free end at shoulder height, press up and out at a 45° angle. Each arm.' }
          ]
        },
        {
          name: 'Finisher: Achilles + Shin Prehab',
          simple: true,
          exercises: [
            { id: 'p_fb3_f1', name: 'HSR Calf Raise (Single Leg)', sets: 3, reps: 10, perSide: true, noWeight: true, notes: '3-sec rise, pause at top, 3-sec lower. Use a step edge for full ROM. Wall for balance. Tendon loading — the slow tempo is what drives adaptation.' },
            { id: 'p_fb3_f2', name: 'Tibialis Raise (wall)', sets: 2, reps: 20, noWeight: true, notes: 'Back against wall, heels about 12 inches out. Lift toes to maximum, lower slowly. Both feet at once.' }
          ]
        },
        {
          name: 'Cool-Down',
          simple: true,
          exercises: [
            { id: 'p_fb3_cd1', name: 'Figure-4 Hip Stretch', sets: 1, reps: 1, isHold: true, holdTime: 60, perSide: true, noWeight: true },
            { id: 'p_fb3_cd2', name: 'Kneeling Hip Flexor Stretch', sets: 1, reps: 1, isHold: true, holdTime: 45, perSide: true, noWeight: true },
            { id: 'p_fb3_cd3', name: 'Cross-Body Shoulder Stretch', sets: 1, reps: 1, isHold: true, holdTime: 30, perSide: true, noWeight: true }
          ]
        }
      ]
    },

    '2026-06-05': {
      type: 'Strength',
      name: 'Upper Body',
      duration: '60 min',
      location: 'Planet Fitness',
      condition: 'Standard PF. Cable row starts steady at 85 — no ramp this time.',
      focus: 'Horizontal + vertical pull. Standing cable press. Rotational core. Shoulder health throughout.',
      circuits: [
        {
          name: 'Warm-Up: Cardio + Shoulder Activation (15 min)',
          simple: true,
          exercises: [
            { id: 'p_ub5_w1', name: 'Stationary Bike or Treadmill', sets: 1, reps: 1, isCardio: true, duration: 600, notes: '10 min. Bike: steady 65% effort. Treadmill: 2 min walk, 4× (1 min jog / 1 min walk), 2 min walk.', noWeight: true },
            { id: 'p_ub5_w2', name: 'Band Pull-Aparts', sets: 2, reps: 15, noWeight: true, notes: 'Arms straight, band at chest height. Pull apart fully, hold 1 sec.' },
            { id: 'p_ub5_w3', name: 'External Rotation (band, elbow at side)', sets: 2, reps: 12, perSide: true, noWeight: true, notes: 'Elbow at 90° pinned to side. Rotate forearm away from body. Feel the back of the shoulder engage.' },
            { id: 'p_ub5_w4', name: 'Rear Delt Fly (light DB)', sets: 2, reps: 15, weight: 7, notes: 'Hinge forward 45°. Arms out to sides, thumbs up. 7 lb — scapular health, not strength.' }
          ]
        },
        {
          name: 'Core: Anti-Extension (before loading)',
          simple: true,
          exercises: [
            { id: 'p_ub5_core1', name: 'Hardstyle Dead Bug', sets: 3, reps: 8, perSide: true, noWeight: true, notes: 'Lower back pressed into the floor — actively flat, not neutral. Opposite arm and leg extend slow and long. Stop the rep the moment the low back lifts. Form degrades fast when fatigued, so this goes here while fresh.' }
          ]
        },
        {
          name: 'A. Horizontal Pull + Rotational Core (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_ub5_a1', name: 'Seated Cable Row', sets: 3, reps: 10, weight: 85, notes: 'Ramped to 85 last session — start here steady for all 3 sets. Full pull to lower chest, pause, controlled return.' },
            { id: 'p_ub5_a2', name: 'Cable Woodchop (High to Low)', sets: 3, reps: 10, perSide: true, weight: 20, notes: 'Cable set high. Rotate from the hips — not just the arms. Pull diagonally down and across the body. Both sides.' }
          ]
        },
        {
          name: 'B. DB Row + Curl (3 rounds, 60 sec rest)',
          exercises: [
            { id: 'p_ub5_b1', name: 'Single-Arm DB Row', sets: 3, reps: 10, perSide: true, weight: 35, notes: 'Up from 30 lb last session. Row from the lat — elbow drives to hip pocket. Brace hard, no hip rotation. Full stretch at the bottom.' },
            { id: 'p_ub5_b2', name: 'Bicep Curl (DB)', sets: 3, reps: 10, weight: 20, notes: 'Both arms. Full ROM. Same DB zone.' }
          ]
        },
        {
          name: 'C. Lat Pulldown + Tricep Pushdown (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_ub5_c1', name: 'Lat Pulldown', sets: 3, reps: 10, weight: 90, notes: 'Up from 85 lb. Pull to upper chest, front only. Controlled 3-sec descent.' },
            { id: 'p_ub5_c2', name: 'Tricep Pushdown (cable)', sets: 3, reps: 12, weight: 27, notes: 'Same cable machine as pulldown. Elbows pinned at sides, full extension at bottom.' }
          ]
        },
        {
          name: 'D. Standing Cable Press + Face Pulls (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_ub5_d1', name: 'Standing Single-Arm Cable Press', sets: 3, reps: 10, perSide: true, weight: 25, notes: 'Cable at chest height. Stagger stance, press forward to full arm extension, controlled return. Trunk stabilizes throughout. Each arm.' },
            { id: 'p_ub5_d2', name: 'Face Pulls', sets: 3, reps: 12, weight: 15, notes: 'Rope attachment, cable at face height. Pull to face, finish in goal post position. Squeeze shoulder blades at end range. Swap rope from the press — same cable tower.' }
          ]
        },
        {
          name: 'Cool-Down',
          simple: true,
          exercises: [
            { id: 'p_ub5_cd1', name: 'Cross-Body Shoulder Stretch', sets: 1, reps: 1, isHold: true, holdTime: 30, perSide: true, noWeight: true },
            { id: 'p_ub5_cd2', name: 'Chest Opener', sets: 1, reps: 1, isHold: true, holdTime: 30, noWeight: true },
            { id: 'p_ub5_cd3', name: 'Thread the Needle', sets: 1, reps: 1, isHold: true, holdTime: 30, perSide: true, noWeight: true }
          ]
        }
      ]
    },

    '2026-06-07': {
      type: 'Strength',
      name: 'Lower Body',
      duration: '65 min',
      location: 'Planet Fitness',
      condition: 'Standard PF — machines and DBs. Start at the weights that felt manageable last session, not where you opened.',
      focus: 'Posterior chain anchor. Single-leg stability. Adductor strength. Calf and shin prehab.',
      circuits: [
        {
          name: 'Warm-Up: Cardio + Hip Activation (15 min)',
          simple: true,
          exercises: [
            { id: 'p_lb7_w1', name: 'Treadmill — Interval Walk/Jog', sets: 1, reps: 1, isCardio: true, duration: 600, notes: '2 min easy walk → 4× (1 min push / 1 min walk) → 2 min easy. Gets full blood flow to legs before loading.', noWeight: true },
            { id: 'p_lb7_w2', name: 'Glute Bridge (double leg)', sets: 2, reps: 15, noWeight: true, notes: 'Feet flat, drive hips up, squeeze glutes at top, hold 1 sec. Posterior chain activation.' },
            { id: 'p_lb7_w3', name: 'Standing Hip Hydrants (band)', sets: 2, reps: 10, perSide: true, noWeight: true, notes: 'Mini band above knees. Kick leg out to side, controlled. Glute med activation.' }
          ]
        },
        {
          name: 'Perturbation: Single-Leg Bench Sit-to-Stand',
          simple: true,
          exercises: [
            { id: 'p_lb7_p1', name: 'Single-Leg Bench Sit-to-Stand', sets: 3, reps: 5, perSide: true, noWeight: true, notes: 'Sit fully on bench, lift one foot, drive through the heel to stand. Slow controlled descent. Do this while neurally fresh, before loading.' }
          ]
        },
        {
          name: 'A. Posterior Chain — Hinge + Lunge (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_lb7_a1', name: 'DB Romanian Deadlift', sets: 3, reps: 10, weight: 30, notes: 'Up from 25 lb. Push hips back, soft knee bend. Feel the hamstring pull taut at the bottom. No low back rounding.' },
            { id: 'p_lb7_a2', name: 'DB Reverse Lunge', sets: 3, reps: 10, perSide: true, weight: 20, notes: 'Hold at 20 lb, adding reps (8→10) before bumping weight. Step back, back knee hovers 1 inch above floor. Front knee tracks over toes.' }
          ]
        },
        {
          name: 'B. Machine Legs (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_lb7_b1', name: 'Leg Press', sets: 3, reps: 12, notes: 'Start at 130 lb — where you finished last session. Build from a clean set. Full ROM, no knee cave.' },
            { id: 'p_lb7_b2', name: 'Seated Leg Curl', sets: 3, reps: 12, notes: 'Start at 50 lb — where you settled last session. 2-sec pull, 2-sec return.' }
          ]
        },
        {
          name: 'C. Squat Pattern + Adductor (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_lb7_c1', name: 'DB Goblet Squat', sets: 3, reps: 10, weight: 35, notes: 'Up from 30 lb. Chest up, elbows inside knees, 1 sec pause at bottom.' },
            { id: 'p_lb7_c2', name: 'Copenhagen Adductor Hold (bench)', sets: 3, reps: 1, isHold: true, holdTime: 25, perSide: true, noWeight: true, notes: 'Side plank with top foot on bench. 25 sec each side. This is the adductor strength work.' }
          ]
        },
        {
          name: 'Finisher: Adductor Machine + Achilles + Shin',
          simple: true,
          exercises: [
            { id: 'p_lb7_f1', name: 'Hip Adductor Machine', sets: 3, reps: 15, notes: 'Start light — find a weight where the last 3 reps feel like a 3-4. Controlled tempo, no slamming the stack.' },
            { id: 'p_lb7_f2', name: 'HSR Calf Raise (Single Leg)', sets: 3, reps: 10, perSide: true, noWeight: true, notes: '3-sec rise, 3-sec lower. On a step if available, or floor edge. Full ROM. Tendon loading protocol.' },
            { id: 'p_lb7_f3', name: 'Tibialis Raise (wall)', sets: 2, reps: 20, noWeight: true, notes: 'Back against wall, heels ~12 inches out. Lift toes to max, lower slowly. Both feet.' }
          ]
        },
        {
          name: 'Cool-Down',
          simple: true,
          exercises: [
            { id: 'p_lb7_cd1', name: 'Figure-4 Hip Stretch', sets: 1, reps: 1, isHold: true, holdTime: 60, perSide: true, noWeight: true },
            { id: 'p_lb7_cd2', name: 'Kneeling Hip Flexor Stretch', sets: 1, reps: 1, isHold: true, holdTime: 45, perSide: true, noWeight: true },
            { id: 'p_lb7_cd3', name: 'Seated Hamstring Stretch', sets: 1, reps: 1, isHold: true, holdTime: 45, perSide: true, noWeight: true }
          ]
        }
      ]
    },

    '2026-06-10': {
      type: 'Strength',
      name: 'Full Body',
      duration: '65 min',
      location: 'Planet Fitness — Billings',
      condition: 'First session of the festival block. Zone 2 in before lifting — especially important after bus sitting.',
      focus: 'Full body. Posterior chain, upper pull, adductors, calf and shin prehab.',
      circuits: [
        {
          name: 'Warm-Up: Zone 2 Cardio (8 min)',
          simple: true,
          exercises: [
            { id: 'p_lb10_w1', name: 'Treadmill — Zone 2 Walk/Jog', sets: 1, reps: 1, isCardio: true, duration: 480, notes: 'Brisk walk or easy jog at conversational pace. Steady, no spikes. Gets blood moving through full body after sitting.', noWeight: true }
          ]
        },
        {
          name: 'Shoulder Activation + Lower Primer (8 min)',
          simple: true,
          exercises: [
            { id: 'p_lb10_w2', name: 'Band Pull-Aparts', sets: 1, reps: 15, noWeight: true, notes: 'Band at chest height. Squeeze shoulder blades together at full pull.' },
            { id: 'p_lb10_w3', name: 'Bodyweight Y-T-W', sets: 1, reps: 10, noWeight: true, notes: 'Hinge forward 45 degrees. Slow and controlled through each position.' },
            { id: 'p_lb10_w4', name: 'Glute Bridge (double leg)', sets: 1, reps: 15, noWeight: true, notes: 'Feet flat, drive hips up, squeeze glutes at top, hold 1 sec.' },
            { id: 'p_lb10_w5', name: 'Standing Hip Hydrants (band)', sets: 1, reps: 10, perSide: true, noWeight: true, notes: 'Mini band above knees. Controlled kick out to side.' }
          ]
        },
        {
          name: 'A. Machine Legs — Leg Press + Leg Curl (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_lb10_a1', name: 'Leg Press', sets: 3, reps: 12, notes: 'Start at 130 lb. Build to 150 lb if sets 1-2 feel easy. Full ROM, knees track over toes.' },
            { id: 'p_lb10_a2', name: 'Seated Leg Curl', sets: 3, reps: 12, notes: '50 lb. 2-sec pull, 2-sec return. Adjacent machines — swap straight across.' }
          ]
        },
        {
          name: 'B. Posterior Chain — Hinge + Lunge (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_lb10_b1', name: 'DB Romanian Deadlift', sets: 3, reps: 10, weight: 30, notes: '30 lb each hand. Push hips back, soft knee bend. Feel hamstring pull taut at the bottom.' },
            { id: 'p_lb10_b2', name: 'DB Reverse Lunge', sets: 3, reps: 10, perSide: true, weight: 20, notes: '20 lb, 10 reps. Back knee hovers 1 inch above floor. Controlled descent.' }
          ]
        },
        {
          name: 'C. Cable Pull — Lat Pulldown + Face Pulls (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_lb10_c1', name: 'Lat Pulldown', sets: 3, reps: 10, notes: '85 lb. Pull elbows toward back pockets, squeeze lat at the bottom, 1-sec hold.' },
            { id: 'p_lb10_c2', name: 'Face Pulls', sets: 3, reps: 12, notes: '25 lb — first time logging this. Elbows high, pull hands to temples, squeeze between blades.' }
          ]
        },
        {
          name: 'Finisher: Adductor + Achilles + Shin',
          simple: true,
          exercises: [
            { id: 'p_lb10_f1', name: 'Copenhagen Adductor Hold (bench)', sets: 3, reps: 1, isHold: true, holdTime: 25, perSide: true, noWeight: true, notes: 'Side plank, top foot on bench. 25 sec each side.' },
            { id: 'p_lb10_f2', name: 'HSR Calf Raise (Single Leg)', sets: 3, reps: 10, perSide: true, noWeight: true, notes: '3-sec rise, 3-sec lower. Step edge if available. Full ROM.' },
            { id: 'p_lb10_f3', name: 'Tibialis Raise (wall)', sets: 2, reps: 20, noWeight: true, notes: 'Back against wall, heels ~12 inches out. Lift toes to max, lower slowly.' }
          ]
        },
        {
          name: 'Cool-Down',
          simple: true,
          exercises: [
            { id: 'p_lb10_cd1', name: 'Figure-4 Hip Stretch', sets: 1, reps: 1, isHold: true, holdTime: 60, perSide: true, noWeight: true },
            { id: 'p_lb10_cd2', name: 'Cross-Body Shoulder Stretch', sets: 1, reps: 1, isHold: true, holdTime: 30, perSide: true, noWeight: true },
            { id: 'p_lb10_cd3', name: 'Kneeling Hip Flexor Stretch', sets: 1, reps: 1, isHold: true, holdTime: 45, perSide: true, noWeight: true }
          ]
        }
      ]
    },

    '2026-06-17': {
      type: 'Strength',
      name: 'Lower Body — Campbell County',
      duration: '75 min',
      location: 'Campbell County Rec Center — Gillette, WY',
      condition: 'Full gym — barbell, cable, machines. First time at this facility.',
      focus: 'Posterior chain + single-leg stability + adductor strength.',
      circuits: [
        {
          name: 'Warm-Up: Cardio + Hip Activation (15 min)',
          simple: true,
          exercises: [
            { id: 'p_cc17_w1', name: 'Stationary Bike — Zone 2, 8 min', sets: 1, reps: 1, noWeight: true, notes: 'Conversational pace. RPM 80-90, light resistance.' },
            { id: 'p_cc17_w2', name: 'Standing Hip Hydrants (band)', sets: 2, reps: 12, perSide: true, noWeight: true, notes: 'Mini band above knees. Controlled kick.' },
            { id: 'p_cc17_w3', name: 'Glute Bridge (double leg)', sets: 2, reps: 15, noWeight: true, notes: 'Drive hips up, squeeze at top, hold 1 sec.' },
            { id: 'p_cc17_w4', name: 'Kickstand RDL (bodyweight)', sets: 1, reps: 10, perSide: true, noWeight: true, notes: '90% weight on working leg. Feel hamstring load up before adding barbell.' },
            { id: 'p_cc17_w5', name: 'Band Pull-Aparts', sets: 1, reps: 15, noWeight: true, notes: 'Shoulder activation.' }
          ]
        },
        {
          name: 'Perturbation: Single-Leg Bench Sit-to-Stand',
          simple: true,
          exercises: [
            { id: 'p_cc17_p1', name: 'Single-Leg Bench Sit-to-Stand', sets: 3, reps: 5, perSide: true, noWeight: true, notes: 'Sit fully on bench, lift one foot, drive through the heel to stand. Slow controlled descent. Do while neurally fresh, before loading.' }
          ]
        },
        {
          name: 'A. Hip Thrust + Single Leg + Adductor (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_cc17_a1', name: 'Barbell Hip Thrust', sets: 3, reps: 10, weight: 95, notes: 'First session here — start at 95 lb and build if sets 1-2 feel easy. Upper back on bench, barbell across hip crease (pad it). Drive hips up to a straight plank. Squeeze glutes hard at top, hold 1 sec.' },
            { id: 'p_cc17_a2', name: 'DB Bulgarian Split Squat', sets: 3, reps: 8, perSide: true, weight: 25, notes: '25 lb. Rear foot on bench. Front shin stays vertical. Drive through front heel.' },
            { id: 'p_cc17_a3', name: 'Copenhagen Adductor Hold (bench)', sets: 3, reps: 1, isHold: true, holdTime: 25, perSide: true, noWeight: true, notes: '25 sec each side. Adductor anchor.' }
          ]
        },
        {
          name: 'B. Hinge + Squat + Rotate (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_cc17_b1', name: 'Barbell Romanian Deadlift', sets: 3, reps: 10, weight: 95, notes: '95 lb. Hips back, hamstring pulls taut at bottom. No low back rounding.' },
            { id: 'p_cc17_b2', name: 'DB Goblet Squat', sets: 3, reps: 10, weight: 45, notes: '45 lb. Chest up, elbows inside knees, 1 sec pause at bottom.' },
            { id: 'p_cc17_b3', name: 'Half-Kneeling Med Ball Rotation', sets: 3, reps: 10, perSide: true, noWeight: true, notes: 'Back knee down. Drive with ribcage toward back hip, hold at far end. Obliques squeeze like a fist.' }
          ]
        },
        {
          name: 'C. Machine Legs + Shoulder Work (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_cc17_c1', name: 'Leg Press', sets: 3, reps: 12, weight: 150, notes: '150 lb. Build if sets 1-2 feel easy. Full ROM, knees track over toes.' },
            { id: 'p_cc17_c2', name: 'Seated Leg Curl', sets: 3, reps: 12, weight: 55, notes: '55 lb. 2-sec pull, 2-sec return.' },
            { id: 'p_cc17_c3', name: 'Face Pulls', sets: 3, reps: 12, weight: 30, notes: '30 lb. Last set to fatigue. Elbows high, hands to temples.' }
          ]
        },
        {
          name: 'Finisher: Calf + Shin',
          simple: true,
          exercises: [
            { id: 'p_cc17_f1', name: 'HSR Calf Raise (Single Leg)', sets: 3, reps: 10, perSide: true, noWeight: true, notes: '3-sec rise, 3-sec lower. Full stretch and rise. Use a step edge if available.' },
            { id: 'p_cc17_f2', name: 'Tibialis Raise (wall)', sets: 2, reps: 20, noWeight: true, notes: 'Toes to max, lower slowly.' }
          ]
        },
        {
          name: 'Cool-Down',
          simple: true,
          exercises: [
            { id: 'p_cc17_cd1', name: 'Figure-4 Hip Stretch', sets: 1, reps: 1, isHold: true, holdTime: 60, perSide: true, noWeight: true },
            { id: 'p_cc17_cd2', name: 'Kneeling Hip Flexor Stretch', sets: 1, reps: 1, isHold: true, holdTime: 45, perSide: true, noWeight: true },
            { id: 'p_cc17_cd3', name: 'Seated Hamstring Stretch', sets: 1, reps: 1, isHold: true, holdTime: 45, perSide: true, noWeight: true }
          ]
        }
      ]
    },

    '2026-06-19': {
      type: 'Strength',
      name: 'Upper Body — Planet Fitness Laramie',
      duration: '50 min',
      location: 'Planet Fitness, Laramie WY',
      condition: 'Travel day + Ruffed Up Duck gig tonight. Accumulation day — RPE 7 cap, leave 2 reps in reserve everywhere. No PRs today.',
      circuits: [
        {
          name: 'Warm-Up (10 min)',
          simple: true,
          exercises: [
            { id: 'pp19_w1', name: 'Stationary Bike — Zone 2, 10 min', sets: 1, reps: 1, noWeight: true, isCardio: true, duration: 600, notes: 'Easy conversational pace.' },
            { id: 'pp19_w2', name: 'Band Pull-Aparts', sets: 1, reps: 15, noWeight: true, notes: 'Squeeze shoulder blades at end of each rep.' },
            { id: 'pp19_w3', name: 'Bodyweight Y-T-W', sets: 1, reps: 10, noWeight: true, notes: 'Hinge forward, controlled tempo through each position.' },
            { id: 'pp19_w4', name: 'Wall Angels', sets: 1, reps: 10, noWeight: true, notes: 'Back and arms flat to wall the whole way.' }
          ]
        },
        {
          name: 'Elbow ISOs',
          simple: true,
          exercises: [
            { id: 'pp19_e1', name: 'Straight Arm ISO — 30 sec each side', sets: 2, reps: 1, perSide: true, noWeight: true, isHold: true, holdTime: 30, notes: '30-50% effort. Back of hand into opposite palm.' },
            { id: 'pp19_e2', name: 'Reverse Curl ISO — 30 sec', sets: 2, reps: 1, noWeight: true, isHold: true, holdTime: 30, notes: 'Underhand grip, resist extension. Steady pressure.' },
            { id: 'pp19_e3', name: 'Wrist Pronation/Supination', sets: 2, reps: 10, noWeight: true, notes: '3 sec each way.' },
            { id: 'pp19_e4', name: 'Wrist Deviations', sets: 2, reps: 10, noWeight: true, notes: 'Full range, no pain.' }
          ]
        },
        {
          name: 'Pull — Superset A',
          exercises: [
            { id: 'pp19_a1', name: 'Seated Cable Row', sets: 3, reps: 10, weight: 85, notes: '85 lb. Neutral grip. Squeeze shoulder blades at finish. Controlled return.' },
            { id: 'pp19_a2', name: 'Lat Pulldown', sets: 3, reps: 10, weight: 90, notes: '90 lb. Front only, controlled tempo, loose grip. Pull to collarbone, no swinging.' }
          ]
        },
        {
          name: 'Push + Rear Delt — Superset B',
          exercises: [
            { id: 'pp19_b1', name: 'DB Chest Press', sets: 3, reps: 10, weight: 25, notes: '25 lb. Controlled lowering. Hold at 25 — don\'t jump weight yet.' },
            { id: 'pp19_b2', name: 'DB Rear Delt Fly', sets: 3, reps: 12, weight: 15, notes: '15 lb. Slight bend in elbows, squeeze rear delt at top.' }
          ]
        },
        {
          name: 'Rear Delt Machine',
          simple: true,
          exercises: [
            { id: 'pp19_c1', name: 'Reverse Pec Deck', sets: 3, reps: 12, weight: 50, notes: '50 lb. Adjust seat so handles are at shoulder height. Lead with elbows, controlled return.' }
          ]
        },
        {
          name: 'Rotational Core — Superset C',
          exercises: [
            { id: 'pp19_d1', name: 'Pallof Press', sets: 2, reps: 10, perSide: true, notes: '15 lb. Anti-rotation — brace and resist the cable. Slow press out, hold 1 sec, return.' },
            { id: 'pp19_d2', name: 'Cable Woodchop', sets: 2, reps: 10, perSide: true, notes: 'High-to-low diagonal. Rotate through hips and thoracic spine — arms follow, don\'t lead.' }
          ]
        },
        {
          name: 'Finisher (5 min)',
          simple: true,
          exercises: [
            { id: 'pp19_f1', name: 'Copenhagen Adductor Hold', sets: 3, reps: 1, perSide: true, noWeight: true, isHold: true, holdTime: 30, notes: '30 sec each side. Foot on bench, squeeze inner thigh isometrically.' },
            { id: 'pp19_f2', name: 'HSR Calf Raise (Single Leg)', sets: 2, reps: 10, perSide: true, noWeight: true, notes: '3-sec rise, 3-sec lower. Use a step edge if available.' },
            { id: 'pp19_f3', name: 'Tibialis Raise (wall)', sets: 2, reps: 20, noWeight: true, notes: 'Heels on floor, back to wall. Toes to max dorsiflexion, lower slowly.' }
          ]
        },
        BLOCK_UB_COOLDOWN
      ]
    },

    '2026-06-24': {
      type: 'Strength',
      name: 'Upper Body — PF Nashville',
      duration: '65 min',
      location: 'Planet Fitness — Nashville, TN',
      condition: 'Nashville day, Commodore Grille Open Mic 6PM. Morning gym. Upper body only — sprint session yesterday means lower body needs rest.',
      focus: 'Vertical pull + horizontal pull + push.',
      circuits: [
        {
          name: 'Warm-Up: Zone 2 + Shoulder Activation (10 min)',
          simple: true,
          exercises: [
            { id: 'p_pf24_w1', name: 'Stationary Bike — Zone 2, 8 min', sets: 1, reps: 1, noWeight: true, notes: 'Conversational pace. RPM 80-90, light resistance.' },
            { id: 'p_pf24_w2', name: 'Band Pull-Aparts', sets: 1, reps: 15, noWeight: true, notes: 'Squeeze blades at full pull.' },
            { id: 'p_pf24_w3', name: 'Arm Circles', sets: 1, reps: 20, noWeight: true, notes: '10 forward, 10 backward. Big and slow.' }
          ]
        },
        {
          name: 'Elbow Prehab (8 min)',
          simple: true,
          exercises: [
            { id: 'p_pf24_e1', name: 'Straight Arm ISO — 30 sec hold each side', sets: 2, reps: 1, perSide: true, weight: 7.5, notes: 'Outer forearm.' },
            { id: 'p_pf24_e2', name: 'Reverse Curl ISO — 30 sec hold', sets: 2, reps: 1, weight: 7.5, notes: 'Top of forearm.' },
            { id: 'p_pf24_e3', name: 'Wrist Pronation/Supination', sets: 2, reps: 10, noWeight: true, notes: '3 sec each.' },
            { id: 'p_pf24_e4', name: 'Wrist Deviations', sets: 2, reps: 10, weight: 5, notes: 'Up-two-three, down-two-three.' }
          ]
        },
        {
          name: 'A. Vertical Pull (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_pf24_a1', name: 'Lat Pulldown', sets: 3, reps: 10, weight: 100, notes: '100 lb. Pull elbows to back pockets, 1-sec squeeze at bottom.' },
            { id: 'p_pf24_a2', name: 'Face Pulls', sets: 3, reps: 12, weight: 30, notes: '30 lb. Last set to fatigue. Elbows high, hands to temples, squeeze between blades.' }
          ]
        },
        {
          name: 'B. Horizontal Pull (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_pf24_b1', name: 'Seated Cable Row', sets: 3, reps: 10, weight: 110, notes: '110 lb. Elbows track back, squeeze blades at end, 1-sec hold.' },
            { id: 'p_pf24_b2', name: 'External Rotation (band, elbow at side)', sets: 3, reps: 12, noWeight: true, notes: 'Last set to fatigue. Elbow pinned, rotate forearm out.' }
          ]
        },
        {
          name: 'C. Push (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_pf24_c1', name: 'DB Bench Press', sets: 3, reps: 10, weight: 50, notes: '50 lb. Full ROM, elbows at 45 deg to body.' },
            { id: 'p_pf24_c2', name: 'Lateral Raise Combo', sets: 3, reps: 10, weight: 10, notes: '10 lb. Front raise to T, lateral raise to T. Controlled.' }
          ]
        },
        {
          name: 'Finisher: Arms + Adductor + Calf',
          simple: true,
          exercises: [
            { id: 'p_pf24_f1', name: 'Bicep Curl', sets: 2, reps: 10, weight: 25, notes: '25 lb. Controlled.' },
            { id: 'p_pf24_f2', name: 'Cable Tricep Extension', sets: 2, reps: 12, weight: 25, notes: '25 lb. Elbows pinned.' },
            { id: 'p_pf24_f3', name: 'Copenhagen Adductor Hold (bench)', sets: 3, reps: 1, isHold: true, holdTime: 25, perSide: true, noWeight: true, notes: '25 sec each side.' },
            { id: 'p_pf24_f4', name: 'HSR Calf Raise (Single Leg)', sets: 2, reps: 10, perSide: true, noWeight: true, notes: '3-sec rise, 3-sec lower.' }
          ]
        },
        {
          name: 'Cool-Down',
          simple: true,
          exercises: [
            { id: 'p_pf24_cd1', name: 'Cross-Body Shoulder Stretch', sets: 1, reps: 1, isHold: true, holdTime: 30, perSide: true, noWeight: true },
            { id: 'p_pf24_cd2', name: 'Chest Opener', sets: 1, reps: 1, isHold: true, holdTime: 30, noWeight: true, notes: 'Arms clasped behind back.' },
            { id: 'p_pf24_cd3', name: 'Thread the Needle', sets: 1, reps: 1, isHold: true, holdTime: 30, perSide: true, noWeight: true }
          ]
        }
      ]
    },

    '2026-06-25': {
      type: 'Strength',
      name: 'Lower Body — PF Nashville',
      duration: '65 min',
      location: 'Planet Fitness — Nashville, TN',
      condition: 'Back-to-back gym days — lower body today, upper body yesterday. Consolidate weights, no PRs needed.',
      focus: 'Machine legs + hinge + squat + adductor strength.',
      circuits: [
        {
          name: 'Warm-Up: Cardio + Hip Activation (15 min)',
          simple: true,
          exercises: [
            { id: 'p_pf25_w1', name: 'Stationary Bike — Zone 2, 8 min', sets: 1, reps: 1, noWeight: true, notes: 'Conversational pace. RPM 80-90, light resistance.' },
            { id: 'p_pf25_w2', name: 'Glute Bridge (double leg)', sets: 2, reps: 15, noWeight: true, notes: 'Drive hips, squeeze at top.' },
            { id: 'p_pf25_w3', name: 'Standing Hip Hydrants (band)', sets: 2, reps: 10, perSide: true, noWeight: true, notes: 'Mini band above knees.' },
            { id: 'p_pf25_w4', name: 'Band Pull-Aparts', sets: 1, reps: 15, noWeight: true, notes: 'Shoulder activation.' }
          ]
        },
        {
          name: 'Perturbation: Single-Leg Bench Sit-to-Stand',
          simple: true,
          exercises: [
            { id: 'p_pf25_p1', name: 'Single-Leg Bench Sit-to-Stand', sets: 3, reps: 5, perSide: true, noWeight: true, notes: 'Sit fully on bench, lift one foot, drive through the heel to stand. Slow controlled descent. Do while neurally fresh, before loading.' }
          ]
        },
        {
          name: 'A. Machine Legs — Leg Press + Leg Curl (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_pf25_a1', name: 'Leg Press', sets: 3, reps: 12, weight: 150, notes: '150 lb. Full ROM, knees track over toes.' },
            { id: 'p_pf25_a2', name: 'Seated Leg Curl', sets: 3, reps: 12, weight: 60, notes: '60 lb. 2-sec pull, 2-sec return.' }
          ]
        },
        {
          name: 'B. Hinge + Squat (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_pf25_b1', name: 'DB Romanian Deadlift', sets: 3, reps: 10, weight: 50, notes: '50 lb. Consolidate. Hamstring pulls taut at bottom.' },
            { id: 'p_pf25_b2', name: 'DB Goblet Squat', sets: 3, reps: 10, weight: 50, notes: '50 lb. Chest up, elbows inside knees, 1-sec pause at bottom.' }
          ]
        },
        {
          name: 'C. Lunge + Core (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_pf25_c1', name: 'DB Reverse Lunge', sets: 3, reps: 10, perSide: true, weight: 25, notes: '25 lb × 10 reps each side.' },
            { id: 'p_pf25_c2', name: 'Pallof Press', sets: 3, reps: 10, perSide: true, weight: 20, notes: '20 lb. Press out to full extension, hold 1 sec. Core resists rotation.' }
          ]
        },
        {
          name: 'Finisher: Adductor + Calf + Shin',
          simple: true,
          exercises: [
            { id: 'p_pf25_f1', name: 'Copenhagen Adductor Hold (bench)', sets: 3, reps: 1, isHold: true, holdTime: 20, perSide: true, noWeight: true, notes: '20 sec each side — back-to-back gym days, slight drop.' },
            { id: 'p_pf25_f2', name: 'HSR Calf Raise (Single Leg)', sets: 3, reps: 10, perSide: true, noWeight: true, notes: '3-sec rise, 3-sec lower.' },
            { id: 'p_pf25_f3', name: 'Tibialis Raise (wall)', sets: 2, reps: 20, noWeight: true, notes: 'Toes to max, lower slowly.' }
          ]
        },
        {
          name: 'Cool-Down',
          simple: true,
          exercises: [
            { id: 'p_pf25_cd1', name: 'Figure-4 Hip Stretch', sets: 1, reps: 1, isHold: true, holdTime: 60, perSide: true, noWeight: true },
            { id: 'p_pf25_cd2', name: 'Kneeling Hip Flexor Stretch', sets: 1, reps: 1, isHold: true, holdTime: 45, perSide: true, noWeight: true },
            { id: 'p_pf25_cd3', name: 'Seated Hamstring Stretch', sets: 1, reps: 1, isHold: true, holdTime: 45, perSide: true, noWeight: true }
          ]
        }
      ]
    },

    '2026-06-29': {
      type: 'Strength',
      name: 'Upper Body — YMCA Avery',
      duration: '60 min',
      location: 'YMCA Avery, Linville NC',
      condition: 'Mirrors Sophie\'s Jun 29 upper body. YMCA has cables + barbells — no equipment substitutions needed. Weights based on Jun 24 PF session (Lat Pulldown 100, Cable Row 110, DB Bench 50).',
      focus: 'Pull volume + push form. Same flow as Sophie.',
      circuits: [
        {
          name: 'Warm-Up (12 min)',
          simple: true,
          exercises: [
            { id: 'p_ub629_w1', name: 'Stationary Bike — Zone 2, 10 min', sets: 1, reps: 1, noWeight: true, notes: 'Conversational pace.', isCardio: true, duration: 600 },
            { id: 'p_ub629_w2', name: 'Band Pull-Aparts', sets: 2, reps: 15, noWeight: true, notes: 'Squeeze blades at full pull.' },
            { id: 'p_ub629_w3', name: 'Arm Circles', sets: 1, reps: 20, noWeight: true, notes: '10 forward, 10 backward.' }
          ]
        },
        {
          name: 'Elbow Prehab (8 min)',
          exercises: [
            { id: 'p_ub629_e1', name: 'Straight Arm ISO — 30 sec each side', sets: 2, reps: 1, perSide: true, weight: 7.5, notes: 'Outer forearm.' },
            { id: 'p_ub629_e2', name: 'Reverse Curl ISO — 30 sec', sets: 2, reps: 1, weight: 7.5 },
            { id: 'p_ub629_e3', name: 'Wrist Pronation/Supination', sets: 2, reps: 10, noWeight: true, notes: '3 sec each way.' },
            { id: 'p_ub629_e4', name: 'Wrist Deviations', sets: 2, reps: 10, weight: 5, notes: 'Up-two-three, down-two-three.' }
          ]
        },
        {
          name: 'A. Vertical Pull + Face Pulls (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_ub629_a1', name: 'Lat Pulldown', sets: 3, reps: 10, weight: 100, notes: '100 lb — same as Jun 24. Consolidate. Pull elbows to back pockets, 1-sec squeeze.' },
            { id: 'p_ub629_a2', name: 'Face Pulls', sets: 3, reps: 12, weight: 30, notes: '30 lb — Jun 24 weight. Elbows high, hands to temples, squeeze between blades.' }
          ]
        },
        {
          name: 'B. Horizontal Pull + Triceps (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_ub629_b1', name: 'Seated Cable Row', sets: 3, reps: 10, weight: 110, notes: '110 lb — Jun 24 weight. Elbows track back, 1-sec hold at end, squeeze blades.' },
            { id: 'p_ub629_b2', name: 'Cable Tricep Extension', sets: 3, reps: 12, weight: 30, notes: '30 lb — bumped from 25 (finisher) to main circuit. Both at cable stack.' }
          ]
        },
        {
          name: 'C. Push + Lateral Raise (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_ub629_c1', name: 'DB Bench Press', sets: 3, reps: 10, weight: 50, notes: '50 lb — Jun 24 weight. Elbows at 45° to body, controlled descent, full ROM.' },
            { id: 'p_ub629_c2', name: 'Lateral Raise Combo', sets: 3, reps: 10, weight: 10, notes: '10 lb. Front raise to T then lateral raise to T.' }
          ]
        },
        {
          name: 'Finisher: Bicep + Adductors + Achilles',
          exercises: [
            { id: 'p_ub629_f1', name: 'Bicep Curl', sets: 2, reps: 10, weight: 25, notes: '25 lb — Jun 24 weight. Controlled, full ROM.' },
            { id: 'p_ub629_f2', name: 'Copenhagen Adductor Hold (bench)', sets: 3, reps: 1, isHold: true, holdTime: 25, perSide: true, noWeight: true, notes: '25 sec each side.' },
            { id: 'p_ub629_f3', name: 'HSR Calf Raise (Single Leg)', sets: 2, reps: 10, perSide: true, noWeight: true, notes: '3-sec rise, 3-sec lower. Post-workout only.' }
          ]
        },
        {
          name: 'Cool-Down',
          simple: true,
          exercises: [
            { id: 'p_ub629_cd1', name: 'Cross-Body Shoulder Stretch', sets: 1, reps: 1, isHold: true, holdTime: 30, perSide: true, noWeight: true },
            { id: 'p_ub629_cd2', name: 'Chest Opener', sets: 1, reps: 1, isHold: true, holdTime: 30, noWeight: true, notes: 'Arms clasped behind back.' },
            { id: 'p_ub629_cd3', name: 'Thread the Needle', sets: 1, reps: 1, isHold: true, holdTime: 30, perSide: true, noWeight: true }
          ]
        }
      ]
    },

    '2026-07-01': {
      type: 'Strength',
      name: 'Lower Body — YMCA Avery',
      duration: '65 min',
      location: 'YMCA Avery, Linville NC',
      condition: 'Mirrors Sophie\'s Jul 1 lower body. First barbell session at YMCA — hip thrust and RDL new on barbell for Patrick, so start conservative. Weights based on Jun 25 PF session (Goblet Squat 50, RDL 50, Reverse Lunge 25).',
      focus: 'Posterior chain: barbell hip thrust + RDL. Unilateral: Bulgarian split squat.',
      circuits: [
        {
          name: 'Warm-Up: Bike + Hip Activation (15 min)',
          simple: true,
          exercises: [
            { id: 'p_lb701_w1', name: 'Stationary Bike — Zone 2, 8 min', sets: 1, reps: 1, noWeight: true, notes: 'Easy Zone 2.', isCardio: true, duration: 480 },
            { id: 'p_lb701_w2', name: 'Glute Bridge (double leg)', sets: 2, reps: 15, noWeight: true, notes: 'Drive hips up, squeeze at top, hold 1 sec.' },
            { id: 'p_lb701_w3', name: 'Standing Hip Hydrants (band)', sets: 2, reps: 12, perSide: true, noWeight: true, notes: 'Loop band above knees.' },
            { id: 'p_lb701_w4', name: 'Kickstand RDL (bodyweight)', sets: 1, reps: 10, perSide: true, noWeight: true, notes: 'Pattern primer before the bar.' }
          ]
        },
        {
          name: 'Perturbation: Single-Leg Bench Sit-to-Stand',
          simple: true,
          exercises: [
            { id: 'p_lb701_p1', name: 'Single-Leg Bench Sit-to-Stand', sets: 3, reps: 5, perSide: true, noWeight: true, notes: 'Sit fully, one foot lifts, drive through heel to stand. Slow controlled descent.' }
          ]
        },
        {
          name: 'A. Hip Thrust + Copenhagen (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_lb701_a1', name: 'Barbell Hip Thrust', sets: 3, reps: 10, weight: 115, notes: '115 lb — first barbell hip thrust session, start conservative. Upper back on bench, bar over hip crease, drive to full extension, squeeze glutes at top. Adjust up if easy.' },
            { id: 'p_lb701_a2', name: 'Copenhagen Adductor Hold (bench)', sets: 3, reps: 1, isHold: true, holdTime: 25, perSide: true, noWeight: true, notes: '25 sec each side.' }
          ]
        },
        {
          name: 'B. Hinge + Split Squat (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_lb701_b1', name: 'Barbell Romanian Deadlift', sets: 3, reps: 10, weight: 105, notes: '105 lb — DB RDL was 50 on Jun 25. Barbell first time; start here. Hamstring pulls taut at bottom, hip crease drives up on return.' },
            { id: 'p_lb701_b2', name: 'DB Bulgarian Split Squat', sets: 3, reps: 8, perSide: true, weight: 35, notes: '35 lb each hand — reverse lunge was 25 on Jun 25, split squat is harder, start slightly heavier DB. Rear foot on bench.' }
          ]
        },
        {
          name: 'C. Squat + Lunge with Rotation (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_lb701_c1', name: 'DB Goblet Squat', sets: 3, reps: 10, weight: 50, notes: '50 lb — Jun 25 weight. Chest up, 1-sec pause at bottom.' },
            { id: 'p_lb701_c2', name: 'DB Reverse Lunge + Rotation', sets: 3, reps: 10, perSide: true, weight: 20, notes: '20 lb held at chest. Step back into lunge, rotate toward front leg at bottom, return to center before standing.' }
          ]
        },
        {
          name: 'Finisher: Achilles + Shin',
          simple: true,
          exercises: [
            { id: 'p_lb701_f1', name: 'HSR Calf Raise (Single Leg)', sets: 3, reps: 10, perSide: true, noWeight: true, notes: '3-sec rise, 3-sec lower. Post-workout only.' },
            { id: 'p_lb701_f2', name: 'Tibialis Raise (wall)', sets: 2, reps: 20, noWeight: true, notes: 'Toes to max dorsiflexion, lower slowly.' }
          ]
        },
        {
          name: 'Cool-Down',
          simple: true,
          exercises: [
            { id: 'p_lb701_cd1', name: 'Figure-4 Hip Stretch', sets: 1, reps: 1, isHold: true, holdTime: 60, perSide: true, noWeight: true },
            { id: 'p_lb701_cd2', name: 'Kneeling Hip Flexor Stretch', sets: 1, reps: 1, isHold: true, holdTime: 45, perSide: true, noWeight: true },
            { id: 'p_lb701_cd3', name: '90/90 Hip Stretch', sets: 1, reps: 1, isHold: true, holdTime: 60, perSide: true, noWeight: true }
          ]
        }
      ]
    },

    '2026-07-03': {
      type: 'Strength',
      name: 'Full Body — YMCA Avery',
      duration: '60 min',
      location: 'YMCA Avery, Linville NC',
      condition: 'Mirrors Sophie\'s Jul 3 full body. Haley-style: 3 circuits × 3 rounds, each pairs lower + upper + core. 48+ hrs since Jun 29 upper, 48+ hrs since Jul 1 lower.',
      focus: '3-in-1 circuits. Each round hits the full body — take the 90 sec rest.',
      circuits: [
        {
          name: 'Warm-Up (10 min)',
          simple: true,
          exercises: [
            { id: 'p_fb703_w1', name: 'Stationary Bike — Zone 2, 8 min', sets: 1, reps: 1, noWeight: true, isCardio: true, duration: 480 },
            { id: 'p_fb703_w2', name: 'Band Pull-Aparts', sets: 2, reps: 15, noWeight: true, notes: 'Squeeze blades.' },
            { id: 'p_fb703_w3', name: 'Arm Circles', sets: 1, reps: 20, noWeight: true, notes: '10 forward, 10 backward.' }
          ]
        },
        {
          name: 'Elbow Prehab (8 min)',
          exercises: [
            { id: 'p_fb703_e1', name: 'Straight Arm ISO — 30 sec each side', sets: 2, reps: 1, perSide: true, weight: 7.5, notes: 'Outer forearm.' },
            { id: 'p_fb703_e2', name: 'Reverse Curl ISO — 30 sec', sets: 2, reps: 1, weight: 7.5 },
            { id: 'p_fb703_e3', name: 'Wrist Pronation/Supination', sets: 2, reps: 10, noWeight: true, notes: '3 sec each way.' },
            { id: 'p_fb703_e4', name: 'Wrist Deviations', sets: 2, reps: 10, weight: 5, notes: 'Up-two-three, down-two-three.' }
          ]
        },
        {
          name: 'A. Squat + Lat Pull + Copenhagen (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_fb703_a1', name: 'DB Goblet Squat', sets: 3, reps: 10, weight: 50, notes: '50 lb — Jun 25 weight. Chest up, 1-sec pause at bottom.' },
            { id: 'p_fb703_a2', name: 'Lat Pulldown', sets: 3, reps: 10, weight: 100, notes: '100 lb — Jun 24 weight. Pull elbows to back pockets, 1-sec squeeze.' },
            { id: 'p_fb703_a3', name: 'Copenhagen Adductor Hold (bench)', sets: 3, reps: 1, isHold: true, holdTime: 25, perSide: true, noWeight: true, notes: '25 sec each side.' }
          ]
        },
        {
          name: 'B. Single-Leg Hinge + Press + Pallof (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_fb703_b1', name: 'Single-Leg RDL', sets: 3, reps: 8, perSide: true, weight: 30, notes: '30 lb (one DB, opposite hand to standing leg). DB RDL was 50 on Jun 25; single-leg is harder, start at 30.' },
            { id: 'p_fb703_b2', name: 'DB Bench Press', sets: 3, reps: 10, weight: 50, notes: '50 lb — Jun 24 weight. Full ROM, elbows at 45°.' },
            { id: 'p_fb703_b3', name: 'Pallof Press', sets: 3, reps: 10, perSide: true, weight: 20, notes: '20 lb — Jun 25 weight. Press to full extension, hold 1 sec, return. Hips stay square.' }
          ]
        },
        {
          name: 'C. Lunge + Row + Side Plank (3 rounds, 90 sec rest)',
          exercises: [
            { id: 'p_fb703_c1', name: 'DB Reverse Lunge + Rotation', sets: 3, reps: 8, perSide: true, weight: 20, notes: '20 lb at chest. Step back into lunge, rotate toward front leg at bottom, return to center before standing.' },
            { id: 'p_fb703_c2', name: 'Seated Cable Row', sets: 3, reps: 10, weight: 110, notes: '110 lb — Jun 24 weight. Elbows track back, 1-sec hold at end.' },
            { id: 'p_fb703_c3', name: 'Side Plank', sets: 3, reps: 1, isHold: true, holdTime: 30, perSide: true, noWeight: true, notes: '30 sec each side. Hip stacked, don\'t let it sag.' }
          ]
        },
        {
          name: 'Finisher: Shoulders + Arms + Achilles',
          exercises: [
            { id: 'p_fb703_f1', name: 'Face Pulls', sets: 2, reps: 12, weight: 30, notes: '30 lb. Elbows high, goal post finish, squeeze blades.' },
            { id: 'p_fb703_f2', name: 'Cable Tricep Extension', sets: 2, reps: 12, weight: 30, notes: '30 lb. Elbows pinned.' },
            { id: 'p_fb703_f3', name: 'Bicep Curl', sets: 2, reps: 10, weight: 25, notes: '25 lb. Controlled, full ROM.' },
            { id: 'p_fb703_f4', name: 'HSR Calf Raise (Single Leg)', sets: 2, reps: 10, perSide: true, noWeight: true, notes: '3-sec rise, 3-sec lower. Post-workout only.' }
          ]
        },
        {
          name: 'Cool-Down',
          simple: true,
          exercises: [
            { id: 'p_fb703_cd1', name: 'Figure-4 Hip Stretch', sets: 1, reps: 1, isHold: true, holdTime: 60, perSide: true, noWeight: true },
            { id: 'p_fb703_cd2', name: 'Cross-Body Shoulder Stretch', sets: 1, reps: 1, isHold: true, holdTime: 30, perSide: true, noWeight: true },
            { id: 'p_fb703_cd3', name: 'Kneeling Hip Flexor Stretch', sets: 1, reps: 1, isHold: true, holdTime: 45, perSide: true, noWeight: true }
          ]
        }
      ]
    }

    }