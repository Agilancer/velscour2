# Foes, round 1, first sitting: the Technical Art Lead

### hymn_husk: 8 APPROVE
Works: clean skin in every deed, a head thrown back and ribs that read as pale bars even at phone size; the best paint of the congregation.
1. [should] thighs and loincloth: cloth and skin share one hue and one value, so the hips read as one lump from the game camera → darken the cloth alone by a third and shift it to cold grey-brown, leave the skin.
2. [should] shins and feet: the same red-brown as the rags, the lower half goes to one tone at 120 px → take the red out below the knee (saturation -30%), keep it for neck and ribcage.
3. [should] rear rag in walk (0.0 s) and run: its inside turns pale blue-grey against the dark leg → inside of the cloth = outside times .4, roughness .9.

### black_tongue: 6 REJECT
Works: the humped rag back with one red stripe is a clear shape from behind; the skin holds in walk and run.
1. [must] chin to belly: the tongue, the whole idea of him, lies flat on the chest as a dark red strip between dark red rags; nobody sees it at game distance → paint it blue-black (about #14101a), roughness .25, half as wide again, and turn its bones 20 to 30 degrees forward so that it hangs clear of the chest and shows against the pale cloth.
2. [must] crown and brow, face view: torn single-sided shards, flat facets that shine blue-white, and one looks through the crown into the empty skull → close the top of the skull with a cap (dark, dry, roughness .85), give the crown 1 to 2 cm of thickness and smoothed normals, roughness .6 and one iron colour instead of the skin's spots.
3. [must] standing, seen by the game camera from the front: the head sinks under the hump, one sees a headless bundle with a round red hole (the open crown) → raise neck and head 25 to 30 degrees in the stance and at the end of atk and hurt, so that crown and face stand above the shoulder line.
4. [should] paint of cloth, face and shins: the same brown blots of the same size over all three, mush at 120 px → smooth the blots on the cloth (contrast -40%), keep them on the skin only.
5. [should] hands and forearms, back view: blue-white slivers of inside faces between the fingers → double-sided faces with the inside darkened to .4.

### mandible_chanter: 5 REJECT
Works: the upturned mouth of teeth is the best idea of the land, read in a quarter of a second from the front and three-quarters.
1. [must] between the legs, in the stance, walk (4th and 5th picture), run (2nd and 3rd), atk and hurt: a large flat dark triangle is stretched from the crotch to the left shin and stands there like a sheet of cardboard, seen even at phone size → find the skirt faces whose corners hang on both legs, delete the longest, and weight the rest to one thigh only (or to the skirt bones); any edge that grows to more than 2.5 times its rest length in the walk goes.
2. [must] left side of the head: the cheek ends in an open box, one looks into a flat grey inside; it sticks out like a tin lid in cast, hurt and rise → close the hole with a cap, draw the corner in by 6 to 8 cm, paint the inside dark red (#2a0806, roughness .5).
3. [must] bells at both wrists: dark cubes of a few triangles, some hang in the air with no cord → 12 sides or more, a lip and a clapper, brass with roughness .45, a cord mesh that ends inside the sleeve, all on the bone of the forearm.
4. [should] skull and jaw: coarse blurred spots, larger than on the arms → give the head twice the texture space or paint a finer bone grain over it.
5. [should] inside of the skirt, back view and thighs: pale grey-blue flat faces → inside = outside times .4, roughness .9.

### wax_priest: 6 REJECT
Works: pale running wax above, near-black rags below, five candles as a crown: the clearest light-dark division of the land, from every side.
1. [must] between the legs in walk (1st, 2nd, 8th picture) and run (1st, 2nd, 3rd, 7th, 8th): a dark web of a few long triangles is stretched from the rear thigh to the front shin, smeared stripes on it → cut the faces that hang on both shins, weight what is left of the inner robe to hips and skirt bones only.
2. [must] front hem in atk (.76 to 1.04 s), hurt (all) and the game camera from the front: a plank of the robe has come off and stands alone beside the left shin, shreds hang free in the air under the belly → that piece is on the shin bone while its upper edge is on nothing: weight it to the front skirt bones, or join it to the hem and delete loose islands under 40 triangles.
3. [should] candles, face view: four-sided blocks with hard corners beside a well-modelled face → 10 to 12 sides, a sagging rim, wax run over the foot of each.
4. [should] flames: solid pale needles that do not shine, at phone size they are not there → emissive flame (1 .52 .20) on each wick and one CANDLE lamp of p 6 on him; the wax round the wick lit from within (emissive .15).
5. [should] mouth: flat blue-grey facets inside → inside #1c0805, roughness .5.
6. [should] standing, seen from the front by the game camera, and in hurt: candles tip away and he becomes a straw heap → keep the head 20 degrees higher in the stance.

### bell_acolyte: 5 REJECT
Works: seen from the front by the game camera the fan of ribs with a bell on each tip is a unique outline.
1. [must] left foot, walk and run (whenever it is in front): calf, ankle and heel are one flat wedge from the knee to the sole, like a trouser leg of cardboard → a faulty decimation has bridged calf and heel: delete those faces, rebuild the ankle from the good right leg by mirroring, 10 sides or more, then weights 50/50 at the joint.
2. [must] back and shoulders, face view and back view: ribs and collar are torn open shells with paper-thin edges, dark and blue-white insides show through everywhere → close or thicken the ribs (tubes of 6 to 8 sides), delete loose shards, double-sided inside darkened to .4.
3. [must] game camera, side and back: a brown heap; bells, ribs, hair and rags have one colour and one value, and nobody sees a ringer → bells to one brass tone (#8a6a30, metal 1, roughness .4 with dark insides), ribs to bone two steps lighter, rags one step darker and colder. `paint.py` says the same: its darks are too pale.
4. [should] face: head and hair sit under the shoulder bones with a stretched wood-grain texture over the brow, and he has no face at game distance → move the head 10 cm forward out of the collar and paint the face lighter than the hair.
5. [should] bells: faceted, six to eight sides with mirror-like flecks → 14 sides, smoothed normals.

### cantilever_hand: 7.5 REJECT
Works: the best model so far: pale man, brick arm, one red rag; the outline names him at once and the paint is dense and calm.
1. [must] atk, .91 to 1.24 s, the held end of his one great blow: the brick forearm goes straight through his own right thigh and shin and the fist lands behind his own foot → turn the shoulder 25 to 30 degrees outwards and forward in the last three keys so that the fist lands half a metre in front of the right foot, or step the right leg back.
2. [should] walk (7th, 8th picture): the shin passes through the hanging hand → open the shoulder 10 to 12 degrees sideways over the whole cycle.
3. [should] whole: brick and skin are close in warmth under warm light → brick a step darker (-15%) with paler mortar, so that the arm stands off from the leg behind it on a phone.
4. [should] fingers of the brick hand: in the walk they are a tail of crumbs → close the fist half way, thumb out, in stance and walk.

### wicker_porter: 7 REJECT
Works: a round red load in a pale lattice on short legs: at phone size nobody in the land can be taken for him, and one knows at once that he will burst.
1. [must] atk (.21 to .36 s), hurt (.18 s), rise (.07 to .44 s): the cage is woven wood but stretches like rubber: a web of lattice is pulled from belly to armpit on both sides as the arms go up → all cage and load vertices to spine and chest only (upper arm weight 0), let the arms come out through a gap in the lattice, blend 4 cm of shoulder skin at most.
2. [should] left foot, walk (5th picture) and run (1st): heel and sole are one square block, the toes a thin peg → mirror the good right foot over, 40 triangles more.
3. [should] face view: neck and nape are a smeared, stretched texture, slivers of pale inside faces between the bars → repaint the neck strip, inside darkened to .4.
4. [should] skull: the same bone colour, spots and brightness as the lattice; from the front he has no head at 120 px → skull a third lighter and without spots, or lattice a step darker and browner.
5. [should] fuse, .81 to 2.51 s: the load neither swells nor shines while it is lit → scale the load bone to 1.12 and raise a dull red emissive through the bars.

### mourner: 5.5 REJECT
Works: the opened back with the pale spine is a strong picture from behind, and the long dark hair is the calm mass she needs.
1. [must] both elbows, standing and at the start of atk and scream: the bent arm collapses into large white paper triangles that stick out like fins, 10 cm and more → 3 loops at the elbow, weights over 6 cm on both sides instead of one hard step, paint the stretched pale patch again; if the fold stays over 130 degrees, open the arms by 30.
2. [must] spine and shoulder spikes, face view and game camera: vertebrae are folded single triangles, open behind, with blurred streaks → 5 to 7 real vertebrae as closed forms of 40 to 60 triangles each, bone paint with dark creases.
3. [must] standing, seen from the front at phone size: no arms, no face, no hands, a bundle of straw; she cannot be told from a heap of rags in half a second → hands out of the body's outline and pale, hair two steps darker than the dress, dress paint calmer (contrast -40%).
4. [should] shins and feet: the left calf runs into the heel as one tube with a pale fold at the back (walk, 6th and 7th picture) → restore ankle and heel, mirror from the good foot.
5. [should] hair: blue-white slits between the strands from every side → inside faces to the hair colour times .4, roughness .75, no light from behind on them.

### inward_crown: 8 APPROVE
Works: an elite one sees coming: a gaping crown of teeth, a red mantle nobody else wears, long pale hands; walk, run on all fours and leap are three different outlines, the skin holds in all of them.
1. [should] left foot in walk, run and atk: a dark flat wedge with a needle for toes → mirror the good right foot.
2. [should] crown, face view: some spikes end in an open square tube with a white inside → close the ends to points, inside darkened to .4.
3. [should] run: a stiff dark rag stands between the hind legs like a fifth limb → weight it to hips and skirt bones instead of the left thigh, or cut it to half its length.
4. [should] whole paint: saturation .57, bone as orange as skin → take saturation out of the bone (-30%), keep the mantle, so that the red is the only colour.
5. [should] left shoulder, front view: a broken red thread hangs dotted in the air → delete the loose strand.

### lintel_god: 6 REJECT
Works: a man under a beam of church arches, with columns for arms: one idea, huge, understood from the front at any size.
1. [must] the lintel, everywhere: it is stone and bends like rubber: an S-curve in the stance, a hood round the shoulders in the walk (1st, 2nd, 8th picture), a sagging boat in stagger, rise and from the game camera → every vertex of the lintel to one single bone (upper chest) at weight 1, the arms pass beneath it; straighten the mesh itself in the rest pose.
2. [must] right shin and foot, stance, walk, game camera from behind: the calf is missing, a thin stick goes into the front of the ankle and the heel stands behind it as an open boot shell with a step; a spike sticks out at the back of the knee → rebuild knee to ankle (or mirror the good left leg), remove the spur, close the shell.
3. [must] every deed: legs, cloth and belly sink to blue-black, only the beam and one arm can be read, in his own arena light he is a slab on nothing → lift the middle tones of legs and skirt by 20%, roughness from .91 to about .8 so that the rim light catches the shins; `paint.py` calls the surface chalky.
4. [should] beam top: masonry smeared across the middle (face view) and fine cracks all over, noise at game distance; the relief is over the band of its kind → halve the normal strength on the masonry, keep the deep joints, repaint the stretched middle third.
5. [should] back hem: a clump like a third foot hangs between the legs → delete it or make it cloth again.
6. [should] die, end: beam and body lie flat as one soft carpet → the beam keeps its thickness and lies at an angle on top of him (comes with point 1).

### hook_pallbearer: 6.5 REJECT
Works: broad pale slabs over black boots, dense clean mesh, no torn faces in any deed; as a heavy he has the right mass for the road.
1. [must] right hand, walk, run, rise, start of atk2: the fingers hang open and straight down while the staff runs through the back of the hand at the wrist, nobody holds it → move the staff's anchor 6 to 8 cm down into the palm, close four fingers and the thumb round it (grip pose at least 60 degrees per joint), in all clips.
2. [must] rise, .26 to .44 s: the staff's end lies on the floor away from the hand, the rest has gone through the ground → keep the staff above the floor plane: tilt it up 40 degrees until the hand is .5 m high.
3. [should] blood: a dozen bright flat red spots of one size with soft edges, sprayed on like marker paint, confetti at phone size → three large ones (chest, right arm, hook), dark #4a0805 with a wet edge, running downwards; take the rest off.
4. [should] mask, plates, skin and cloth: one grey, from the front the head cannot be found in the lump → mask two steps lighter and its eye slits black, plates darker and rustier than the skin.
5. [should] hook and lantern: thin and as grey-brown as the ground, the name-giving weapon is lost → hook 1.4 times larger, dark iron with a bright worn edge, the lantern a real small light.

### rope_piper: 8 APPROVE
Works: sack head with a pale face side, bone pipes down the chest, stick legs under a short coat: thin above fat, and the only green in the land; the skin holds in every deed.
1. [should] moss: hard-edged dark green islands of equal size on hood, sleeves and feet look like camouflage cloth → let it start at the shoulders and seams and fade downwards, greener on top faces only, saturation -25%.
2. [should] neck at the back in the walk: a small blue-white patch where one looks into the collar → inside of the hood to .4 of the outside, roughness .9.
3. [should] rise, .07 to .44 s: the coat is a smooth black ball → the inside of the coat is seen: darkened brown instead of black, and close the hem faces.
4. [should] rope: he is a rope piper and there is no rope on him that can be read at phone size → a noose as thick as his wrist round the neck, hanging to the belt, pale hemp.

### hookjaw: 7.5 REJECT
Works: the best thief's outline of the road: squatting, long pale arms, black boots; clean skin at 90-degree knees, a real face with a real bite.
1. [must] right hand, all clips, worst in atk (.66 to .96 s) and run (6th, 7th picture): the bone spike stands on the outer edge of an open hand like a thorn, nobody holds it, in the blow it points at the sky → seat the grip in the palm (move 5 to 7 cm inwards), close the fingers at least 60 degrees per joint, and turn it so that the point leads the blow.
2. [should] the spike: a pale thread at 120 px although it is what hurts → twice as thick, 1.3 times as long, one real hook at the end, bone with dark roots.
3. [should] arms and back: many small red spots on pale spots, busy at phone size → one large wound on the back, forearms calm (contrast -30%).
4. [should] shins and boots: pure black under his own body in the deeds → lift the middle tones by 15%, a worn grey edge on the toecaps.

### red_bailiff: 7.5 REJECT
Works: hat, collar, pistol: the one human outline of the road, dense and clean mesh, good leather and rust, no skin fault in any deed.
1. [must] volley, .72 to 1.22 s: the arm is stretched at the enemy and the pistol points straight up at the sky, while three balls fly forward → turn hand and weapon 80 to 90 degrees about the wrist so that the barrel runs along the forearm, from .56 s on, and hold it for .3 s after the shot.
2. [should] skirt flap between the legs, every picture: a pale blue patch in a red man → this is inside cloth without paint: outside times .4, roughness .9.
3. [should] colour: hat, face shadow, breastplate, legs and boots are the same dark red, at phone size a single red figure without a face → coat and hat stay red, breastplate to black iron, boots to brown, the face a step lighter.
4. [should] writ: the free hand points and holds nothing, the pistol is hidden behind the other → a pale sheet of paper with a red seal in the left hand from .3 s on.

### flayed_watchman: 6.5 REJECT
Works: lance and lantern give an outline nobody else has; boots, belt and rag are well cut, the skin holds in kneeling and lunge.
1. [must] whole body: the same loud red on skull, coat, skin and skirt, white scraps between: nothing says what is skin and what is flesh, and he stands on the same road as the Red Bailiff → raw flesh only on head, one shoulder and arms (dark red, darker in the creases, roughness .3), the coat to cold grey-black cloth, tendons and skull bone pale; loudest colour from .86 to under .75, the whole a step lighter (.15 to .20).
2. [must] head: a smooth red ball like a bathing cap, no eye, no mouth, from the game camera a berry → paint and model sockets, bared teeth, a strip of skull bone; 10% larger.
3. [must] mesh: 22,943 triangles, 21,000 is the most for a foe (`paint.py` reports it as a fault) → take 2,000 to 3,000 out of coat folds and boots, not out of head and hands.
4. [should] lantern: flat yellow patches that light nothing, black in toll although it is the moment of the lantern → emissive glass, one lamp of p 14, r 5, on it, brighter from .6 to 1.4 s in toll.
5. [should] rise, .07 to 1.19 s: the lance is stuck half its length through the floor → hold it flat to the ground until he kneels.

### third_pallbearer: 6.5 REJECT
Works: a head above everything, a wooden giant with plates, ropes and a gibbet cage on his back; the helmet with the red mouth is worth looking at, the skin holds in all deeds.
1. [must] cage, walk and run: it lies level above the shoulders, in the run one sees air between bars and back, its chain stands out as a straight rod and ends in nothing → a yoke or two straps over the shoulders, cage 15 to 20 cm lower, never more than 30 degrees from the spine; the chain falls over his shoulder in 4 to 5 bends, or away with it.
2. [must] right hand, stance (side), walk, run, call 1.52 to 2.09 s: fingers hang open and straight, the grip comes out beside the thumb; in nooses 1.17 to 1.61 s the sword stands upright on an open hand. In crows 1.22 s the same hand is a proper fist → take that fist and that anchor into every clip.
3. [should] legs: plain dark tights without detail under a richly made top, pure black in the deeds → the wood grain and wrappings of the arms, middle tones +25%.
4. [should] cage at game distance: bars, dead man and his back have one brown, a tangle of lines → bars dark iron and a third thicker, the dead man pale bone.
5. [should] sword: a rusty plank with a square end in the colour of the forearm → bright worn edge, dark middle.
6. [should] die 2.42 s: he lies, and the sword stands upright out of his hand → let it fall with the arm and stay flat on the floor.

### graft_man: 8 APPROVE
Works: beak skull, a little tree on the back, hands down to the ground: named in half a second from every side; skin clean in the deep knees and in the lunge.
1. [should] paint, all limbs: green, bone and red spots of one size, camouflage at phone size → limbs one bark tone, moss only on top faces and shoulders, skull and hands clean bone.
2. [should] pot, back view and run: clean, yellow and shiny, the brightest place on him; in the run its dents look like a small face with a headband → fired clay, a third darker, roughness .8, dirt from the rim down.
3. [should] pot, front and side: it leans on the back with one side and nothing holds it → sink it 5 cm, 4 or 5 finger-thick roots over shoulder and ribs.
4. [should] red: a dozen flat bright spots → two or three large dark ones, at the graft and on the finger tips.
5. [should] upper back in run (2nd, 3rd picture): pale blue shine → roughness .8.

### root_crawler: 5 REJECT
Works: the only foe of the orchard that lives on the floor; low, wide and fast is right, and the skull has a good face.
1. [must] back, seen from behind and in walk (7th, 8th picture): the shirt is torn into flat shards with black holes that stand off the body; in run (2nd, 3rd) a small green lump flies free above the back → close the back with a real surface (spine, ribs, roots across it), delete every loose island.
2. [must] paint: hard dark green, cream and red patches all over skull, jacket and limbs: a soldier's camouflage jacket → one body colour (wet earth and root brown), bone only at skull and forearms, moss only along the spine, one dark red wound.
3. [must] neck and shoulders, walk, run and face view: a large white-blue patch, the brightest place on him → inside of the collar to .4 of the outside, roughness .9.
4. [should] face view: a flat many-cornered green plate stands out behind the cheek like an ear → delete it or bend it into the collar.
5. [should] left foot, walk (4th, 5th) and roots 0.53 s: a thin black blade without toes beside a good right foot → mirror the right one.
6. [should] run: the skull drags along the floor → neck up 25 degrees, 15 cm of air under the jaw.

### thorn_midwife: 8 APPROVE
Works: rose head and petal skirt, two red shapes on a thin brown body: the easiest foe of the orchard to name on a phone; thorns and bark are clean, no skin fault in any deed, also not at the narrow waist.
1. [should] roses and petals from the game camera: they wash out to salmon pink → base colour a third darker and deeper (#6e0a12), roughness .7, so that they stay blood red under the lamp.
2. [should] top of the head and back of the skirt: dark green patches lie over roses and petals as if sprayed on, and take the red away where the camera looks → green only on real leaves, between the flowers.
3. [should] face: well made, but hidden by the flowers from the game camera; in the stance she looks at the floor → head up 15 degrees, brow and cheekbones 20% paler.
4. [should] chest: green, yellow and cream spots of one size, mush at 120 px → one bark tone, the yellow-green only in one bud.
5. [should] feet: black against the brown shins, worst from behind → the colour of the shins.

### press_brute: 7 REJECT
Works: a pale wolf's head on a huge hunched body, long arms, hooked axe: heavy at once, and like nobody else in the orchard; fur, tail and joints hold.
1. [must] right hand, stance (front), walk, run: all five fingers stretched out, the axe grows out of the root of the thumb → handle through the middle of the palm, fingers closed around it in every clip; if the grip cannot be animated, lock the finger bones to one fist pose while he holds the axe.
2. [must] hurt 0.07 to 0.18 s: the axe lies across his own face and its head covers the muzzle; he shows this at every blow taken → turn the wrist outwards 60 degrees or keep the arm below the chin.
3. [should] red: flat bright patches with a hard edge on arms, shoulder, back and thigh, 8 to 10 of one size → one large stain from muzzle to chest and wet fore-arms, dark (#4a0805) with a soft lower edge; the rest fur.
4. [should] legs: black to the hip in every deed, no knee to be seen; the measuring tool also calls him darker than his kind (0.15 of .17 to .35) → middle tones of the legs +30%, a brown rim on shin and foot.
5. [should] teeth on the shoulders: pure white, they glow under the game camera → old bone (#b09a70), roughness .7.
6. [should] walk, 7th picture: the axe head lies in his own shin → arm 15 degrees further out.

### pruner: 8 APPROVE
Works: hood, short cape and the bone scythe: the shape is read before he strikes; ragged hem, bare legs and the ember in the hood are good; the fist closes round the shaft.
1. [should] walk and run: the lower shaft runs between his legs and through the front cloth, he rides it → shaft 25 degrees outwards, or the right hand 20 cm further down.
2. [should] hurt 0.07 to 0.39 s: the right hand hangs open while the scythe lies above the fore-arm → keep the fist closed.
3. [should] hood and cape: dark green blots on cream, at phone size holes instead of moss → softer edge, half the contrast, only along the seams.
4. [should] orange at both cuffs, belt and eye, brighter than the blade → cuffs and belt a third darker (rust), the ember only in the hood.
5. [should] atk 0.53 to 1.14 s and run: the inside of the skirt shines blue-black → outside times .4, roughness .9.

### orchard_skin: 5 REJECT
Works: the idea and the outline: a ram's horns, a fell of leaves, a dead tree growing out of the neck; larger and wilder than anything in his land.
1. [must] right leg, charge 1.42 to 1.95 s and birth 1.62 to 2.22 s: the shin is torn off the thigh, a foot with an open black end hangs in the air beside him → weights at the knee: bridge thigh and calf over at least three rings, no fur piece bound to one bone only; close the leg under the fur so that no hole can open.
2. [must] charge 1.42 to 1.95 s and die 3.64 to 4.22 s: head, horns and the whole tree sink into the floor, at the end only one fruit and a twig look out → keep the root 60 to 80 cm higher in the dive; in die he falls on his side, the tree lies on the floor or breaks.
3. [must] whole body, game camera and phone: bone, dark green and red spots of one size on tree, horns, fur and legs, a heap of confetti in which neither head nor arms are found → three calm masses: fur dark brown, tree and horns pale bone, red only in the open chest; moss only on the tree.
4. [must] head: the face hangs grey in grey fur, no eye, no mouth, in no view does he look at you → muzzle and brow 50% paler than the fur, two eyes with a lamp's colour, head up 25 degrees in stance and walk.
5. [should] left shoulder, walk and run: a taut blue-white strip stretched from the open flower to the collar → delete these faces or bind both ends to the shoulder bone.
6. [should] legs and arms: black in all deeds → middle tones +25%.

## Across all of them
1. **Weapons are not held** (hook_pallbearer, hookjaw, third_pallbearer, press_brute; red_bailiff aims at the sky): fingers open, the shaft at the wrist or the thumb → one fist pose per hand size, laid over every clip of whoever carries something, the anchor in the middle of the palm; then a check with a picture of the hand in stance, walk, atk and hurt.
2. **Torn, single and bridging faces from the thinning of the mesh** (mandible_chanter, wax_priest: webs between the legs; bell_acolyte, black_tongue, mourner, root_crawler: open shells and shards; orchard_skin: a strip at the shoulder, a leg that opens) → a tool that goes through walk, run and atk, cuts faces whose edge grows more than 2.5 times, closes holes and deletes loose islands below 1% of the surface.
3. **Paint in blots of one size**: brown in the temple, bright red on the road and on the press_brute, green, bone and red camouflage in the orchard; at 120 px all of it is mush → three large masses per body, moss only on faces that look up, blood in two or three dark stains that run downwards.
4. **Weapons and loads ignore body and floor** (cantilever_hand, press_brute, pruner: through or across the own body; hook_pallbearer, flayed_watchman, orchard_skin: through the floor) → a test per clip: lowest point not below -5 cm, prop not inside the body.
5. **Hard things bend, or hover** (lintel_god's beam, wicker_porter's cage bend; the third_pallbearer's cage hovers) → one bone, weight 1, and a strap, yoke or root one can see.
6. **One foot is a flat wedge or a clog** (black_tongue, bell_acolyte, wicker_porter, mourner, inward_crown, lintel_god, root_crawler) → mirror the good foot.
7. **Legs go black in the deeds, insides of cloth shine blue-white** (legs: third_pallbearer, press_brute, orchard_skin, lintel_god; cloth: hymn_husk, black_tongue, mandible_chanter, mourner, rope_piper, red_bailiff, root_crawler) → middle tones of the legs +20 to 30%; back faces times .4, roughness .9, in the shader for all at once.
8. **Bent stances hide the head from the game camera** (black_tongue, wax_priest, bell_acolyte, mourner, hook_pallbearer, orchard_skin) → head up 20 to 25 degrees in stance and walk, the face the palest place of the body.
