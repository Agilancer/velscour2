# The paint of the foes: brief for the painter

**27 December 2026: the first land is done** (ten foes, listed in [`painter_state.md`](painter_state.md)), seen only by its maker. Go on with Gallows Road, then the Weeping Orchard.

**Why:** critics' round 2 on the first 22 foes, now with whole models ([artist](../critics/foes/round2_artist.md): 4 of 22, [technical lead](../critics/foes/round2_techart.md): 6 of 22). What is left is paint, for the most part, and most of it is one mistake made eight times.

**Read first:** [`style/enemies.md`](../style/enemies.md), [`style/light_and_colour.md`](../style/light_and_colour.md), [`painter_state.md`](painter_state.md) (how the twenty heroes were painted, with which tools), both verdicts.

**What is not yours:** weights and loose pieces (`tools/forge/hold.py`, `part.sh`: done for these 22), clips and grips ([`foes_motion.md`](foes_motion.md)).

## In this order

1. **Blood with a cause.** Hook Pallbearer, Hookjaw, Flayed Watchman, Third Pallbearer, Graft Man, Root Crawler, Press Brute, the Orchard Under the Skin (a little: Red Bailiff). Away with the soft raspberry clouds; one or two places where something happened, #6b0a08 to #2a0605, hard edge, runs of 20 to 40 cm that follow gravity in the pose they stand in, roughness .25 only in the middle. **Not less gore: better gore.** Write one tool that lays it on all eight from a list of places.
2. **One calm ground.** One colour over 60 to 70% of a body, a second over 20 to 30%, one loud spot under 10%. Moss only on faces that look up, #4a5236, saturation .2, its edge broken over 4 cm. The four of the orchard and the Rope Piper wear a soldier's camouflage now; four of the temple are one tan.
3. **What is metal and what is not.** On the Bell Acolyte 2% of the skin is pale rag that is painted as metal: that is the blue-white the critics see (measured: those strips have metal 1 and a front face; it is not the inside of the cloth). Look for the same on every body where the sheet shows steel-blue on cloth: metal only where bell, plate or hook is.
4. **Legs and boots** one to two steps lighter in the middle tones (15 to 30%), worn edges, mud to the ankle: nine foes have black legs in their deeds.
5. **Faces that one finds from above:** sockets a third larger and nearly black, the face .10 to .15 lighter than what is round it.
6. **Nothing glows without fire**, no bone lighter than .45, bone roughness .7 and up.
7. Then the blocks of the verdicts, foe by foe, "must" before "should".
8. **Real holes** (they are in the sculpt): the Root Crawler's back, the Lintel God's right calf, the Mourner's right elbow, the Wax Priest's cope: `graft.py` or a patch of their own cloth.
9. Look-alikes to pull apart by colour: Hook Pallbearer and Hookjaw, Red Bailiff and Flayed Watchman, Graft Man and Root Crawler.

After painting on a model with `ownfar` in its extras: `resheet.py --again <names>`, or the far levels keep the old paint. After every rewritten file: `relief.py --add <names>`. Measure with `paint.py <name>`, look with `judge.js`, both critics again when a land is through.
