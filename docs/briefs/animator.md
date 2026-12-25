# Brief for an animator: a body language of its own for every hero

Used for rounds two and three; good for the next one. Change the names, the paths and the work list.


You are a veteran game animator. Three separate critics rejected all twenty heroes; the shared faults of the ENGINE are being fixed by the main session
(done already: bodies lie on the floor and go limp at the end of every `die*` clip, weapons drop from dead hands, off-hand things sit in the palm, both hands
stay on a great sword, a haft no longer crosses the face while standing or walking, quieter edge light). What is left is yours: **the motion itself**.

Read first: CLAUDE.md; docs/critics/round3/heroes_animator.md (whole of "across all" at the end, and every entry of your ten heroes: these notes are your work list);
your heroes' entries in heroes_artist.md and heroes_techart.md only for points about motion or stance; src/anim/heroes.js; src/anim/cuts.js; the head of src/anim/rig.js (channels) and its `foot`, `gait`, `update`.

## What to write
ONE file, yours alone: `src/anim/own_a.js` or `src/anim/own_b.js` (given in your task). `OWN_X = { class: { stance, runPose, gait, moves, clips, tempo, grip2 } }`, merged last into HEROES.
For EACH of your ten heroes:
- `clips.swing1, swing2, swing3`: three different blows that belong to this body and this weapon, no clip shared with any other class, also not a mirrored or retimed twin.
  Anticipation -> strike -> contact -> a MOVING hold and recovery: at 0.03 s he is still leaving the stance; no two of the eight sampled moments in the same pose; hips and front foot take part (kL/kR, root);
  the weapon stops ahead of the front foot, never behind his own back or between his own feet; head up. The event ('hit', 'cast' or 'throw') stays between .12 and .42 s, total length .38 to .95 s (light weapons quick, heavy ones slow).
  Keep the event kind the style uses now (a blow says 'hit', a wand or gun or lute 'cast'), since cast.js times the damage by it.
- `clips.cast, throw, guard, hurt` (+ hurt2, hurtB/L/R if you like): their own as well. A shield guards with the shield, a staff with the staff, a rapier parries, a fist slips aside.
- `clips.die`: a fall of its own: which part gives first, how the weight goes over, how he lies (side, back, belly, curled, against his weapon). Must have an event ['…', 'fall'] when the body lands, `hold: true, full: true`; name starts with `die`.
  Recorded falls (fall('set/name', from, to, at)) may be used with a different recording, stretch, mirror ('~set/name') or added `keys`; make sure no two heroes of the twenty have the same.
- stance / walk / run: carriage of its own (what leads: chin, chest, hip, knees; how wide; how high the hands), shorter steps where the critic calls the walk a lunge (`gait.stride`, `gait.walk`, moves.keep / add / rest), weapon carried clear of the face, shield arm not pumping.
  Two heroes must be told apart by their outline alone at 100 pixels.
Recorded motion lives in assets/motion/*.bin (names: tools/motion or the CUTS table); hand-written keys over a recording (`keys` in cut/take, `lay`) are the best of both. A clip a skill uses (src/skills/gestures.js) may be the raw material, but not the same cut with the same settings.

## Look at it, again and again
`node tools/review/judge.js <outdir> <class>... clips=swing1,swing2,swing3` (rows: looks, game camera, walk, run, then each deed as eight moments with times). Then Read the jpg. All rows: leave `clips=` out. No walk rows needed? They are always drawn.
Use /tmp/anim_a or /tmp/anim_b as outdir. At most TWO browsers at a time (the machine is shared), wrap in `timeout 170`. One class costs about 40 s.
Judge like the critics: is there weight, is the silhouette readable at phone size, does anything float, freeze, cross the face, pass through the body? Redo until you would approve it yourself. A rig problem you cannot solve in your file: write it down for the report, do not edit rig.js, arms.js, body.js, heroes.js or cuts.js (new entries for the CUTS table: add them at the END of the table only if really needed, and check git diff that nobody else changed that line).

## Before you report
`node tools/tests/syntax.mjs` (0 faults), `node tools/tests/unique.mjs --all` (0), and `node tools/tests/play.js class=<one of yours> secs=30 shots=20 size=390x844` for two of them (0 errors).
Do NOT commit, push, or touch GLB files, skills or gestures. Plain JavaScript, compact style as in the neighbouring files, numbers rounded; comments say what the body does, in plain words. Never write any AI model's name into a file.
Report in under 250 words: per hero one line (what is his alone now), what you could not solve, test results. Save the final sheets in your outdir.
