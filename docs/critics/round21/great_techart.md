# Round 21, the Technical Art Lead: the Throne Above and the Grateful

Judged from the studio sheets and the 390x844 game pictures. The four lower rows of the `great_*` sheets (walk and so on) are not judged: code moves them. `paint.py` could not be run on this machine (no numpy, no `/opt/bl/venv`): nothing below rests on its numbers.

### velscour_lord: 8 APPROVE
Works: the best paint of the twelve; plate, gold edge, grey hair and a real face; a lord in half a second, even at phone size.
1. [should] cloak between the shoulder blades, seen from behind and from the side: grey facets of the back plate stab through the red cloth → push the cloak out 2 to 3 cm there, or delete the covered faces of the back.
2. [should] game camera from the front: the hair closes over the face and only a grey cap is left → lift the head 10 to 12 degrees in the sitting pose, and part the front strands by 2 cm.
3. [should] on the chair: red coat on red seat, in red light; the legs merge with the throne (f1 `02_pour`) → darken the seat and back of the chair by a third behind him, or give him a cool rim (`uRimK`) from the left.

### velscour_demon: 6.5 REJECT
Works: horns, pale head and wings make an outline nobody else has; face and shoulder plates are as good as the Lord's.
1. [must] lower half of both wings, sheet rows walk and run: the membrane is drawn out into a bundle of parallel strings between wing tip and hip, with see-through gaps; the same strings show in the game (f2 `04_wings`, right side) → those vertices are weighted to both wing and body: give everything outside the shoulder root to the wing bones only, cut the membrane free of the robe, and measure with `webs.mjs` (under 400 cm²).
2. [must] red cloth under both arms, walk 5 to 8, run 3 to 7, atk2, d_throw: strips hang from forearm to belt like chewing gum whenever an arm rises → weight the strips to chest and spine, not to the forearm; cut the bridge at the elbow.
3. [should] wing fingers at the floor: the last two bones fold back in a sharp hook → straighten the end bones, at most 35 degrees each.
4. [should] red strip at the rear of the robe is a smooth stretched smear beside detailed leather → unwrap that strip again at the density of the skirt, or cover it with the leather panel.

### velscour_alpha: 5.5 REJECT
Works: skull, spine of blades and two red wings are read at once from the game camera; f3 `06_lash` is the clearest picture of the whole fight.
1. [must] collar on the chest, front and side: three or four smooth black bars hang down from it and end in nothing, like table legs → finish them as links or torn straps with ends, or let the real chain hang from them.
2. [must] end of the tail, back view: a straight-edged dark box is stuck on the thin tail, wider than what it hangs on, with an open step → taper it into the last ring, close the gap, share the weights over two rings.
3. [must] body, legs and wings: one blurred cloud pattern over everything, no scale, fold or sinew; next to the Lord and the Demon he is from a cheaper game → bake a proper detail and relief pass (hide creases at joints, tendons on the legs, veins in the membrane) at the density of the skull.
4. [should] wing membranes: evenly saturated red over an area larger than the hero, on a red floor → take saturation down by a third, dark towards the fingers, red only where light comes through.
5. [should] eyes: two faceted red beads on the surface of the skull → sink them into the socket as one small wet light each.
6. [should] horns behind the skull: flat cards with sharp edges → give them at least six sides.

### velscour_omega: 7 REJECT
Works: crown of blades, four arms and the light in the cage; the strongest outline of the four, never mistaken.
1. [must] both legs below the knee: black sticks that end in a cut-off knob, no foot (all standing rows, `rise`, `die`) → model feet, or dead toes drawn to a point with at least 15 cm of form, and lift the black by .06 so that the shin reads.
2. [must] forehead, face picture: a smooth blue-grey wedge between the two lobes of the skull, without paint: it looks like a hole → close the seam and paint it as bone or wound.
3. [should] cage in the chest: the light is one flat pink patch → vary it (hot core, dark rim), and let it light the inside of the ribs.
4. [should] small gold crown on the brow: thin lines that vanish on a phone → make it twice as thick or leave it away.

### velscour_man: 4.5 REJECT
Works: the idea is right: small, in shirt sleeves, after a thing with horns; pale shirt on dark stone is found at once.
1. [must] hair: two flat plates with saw-tooth ends either side of a bald egg, a bare strip on the crown from above; in the last scene two brown boards hang before his face → full cap of long dark-grey hair as on the Lord, in at least 20 strands, none wider than 3 cm.
2. [must] identity: the Lord has a beard, brows and a man's face; this is an earless mask with holes for eyes and a hanging lip. Nobody will know that it is the same man, and the scene rests on that → take the Lord's head (`velscour_lord`) without its crown of plate, paler and more tired.
3. [must] neck and shoulders: a neck like a plank, sleeves set on as two balloons higher than the collar, a hump behind → lower the shoulder tops by 5 to 6 cm, narrow them, add a collar that covers the root of the neck.
4. [must] lying down (`end_*/04`): the hair is drawn out into a fringe of stretched lines from the head → weight all hair to the head bone, with only the lowest third on a hair bone.
5. [should] shirt: coarse crumpled noise, no seam, no button, no fold at the elbow → real folds and a button strip; middle lightness down by about a tenth.

### velscour_lisandra: 8 APPROVE
Works: hat, silver hair, long coat: read from any side; the paint holds even in the face picture.
1. [should] hem of the skirt in the run, pictures 1, 2 and 8: it is pulled into a sharp spike behind and a flat black sheet below → spread the hem weights over both shins and the pelvis (.35 / .35 / .30), and limit the back panel to 50 degrees.
2. [should] game camera: dark purple on dark; only hat and hands are read → lift the coat by .04 and keep the silver hair outside the brim.

### great_stairs: 6.5 REJECT
Works: hat, luggage, banister and candle tell who he is; the best face of the six.
1. [must] coat: brown blotches of the same darkness and size as the wood's floor; in the game (`10_two`, `12_three`) from chest to hem he is a black hole with a candle, and the knee that is to be broken cannot be found → lift the coat by .08 to .10, one hue (plum or bottle green), dark only in the folds, and a pale worn patch with blood on both knees.
2. [must] face picture, throat and shoulders: the chest is open like a box; the neck stands as a flat tongue in front of the collar, with a hard vertical seam → close the collar round the neck, sink the neck 20 cm into it, turn the edges inwards.
3. [should] pale fur at chest and elbows: loose thick strips with cut ends that float on the cloth → make them run round, or fray the ends and sink them by a third.
4. [should] hat brim: about eight straight edges, large in the picture as soon as he bows → 24 segments and a turned edge.

### great_margravine: 7 REJECT
Works: the bell sleeves with their pale edge are the one thing in this fight that shows by itself where it will close; oxblood on orange leaves stands out.
1. [must] hat and skull: the hat hovers a hand's breadth above and in front of the head, with air between (face picture) → lower it until the band cuts the brow, and close its underside.
2. [must] throat: the bodice ends in two straight-cut boards with a grey strip between them, and one looks into the hollow body from above → close bodice and neck, line the inside with dark cloth.
3. [should] veil: a pleated grey sheet that starts in the air behind her, not at the hat → sew its upper edge to the tip or the band of the hat.
4. [should] hands: small and brown in brown sleeves; they lie on the ground as targets and are not seen → pale them by .12, blood to the wrist, one third larger.

### great_earl: 5 REJECT
Works: nightcap, basin and medicine chest are three clear things; sickly green is his alone.
1. [must] shoulders and back from the game camera: open rents with blue-grey undersides and black slits between the plates of the gown (`01_ill`, `04_cough`); it reads as missing polygons, not as torn cloth → close the shell; where a tear is wanted put flesh or lining 5 cm beneath it, and paint its edge.
2. [must] bowed he is one pale lump: cap, collar, sleeve and back have the same colour and value; head and hands cannot be found, and they are what one strikes → gown down by .10, cap yellowed, inner hand and face pale red, a dark band of shadow at the collar.
3. [must] wrist on the side of the basin: the forearm ends in a brown block that lies on the sleeve, with a round black hole beside it → lead the arm through the cuff, close the cuff's inside.
4. [should] basin: an evenly bright yellow disc, the brightest thing in the picture though it does nothing → halve its light, a wet ring and lumps; bright only while it is told.
5. [should] chest on his back: the bottles are flat dark cut-outs → six-sided glass with one highlight each.

### great_sultan: 6 REJECT
Works: turban, deep blue mantle, white edge: the clearest colours of the six; found at once on grey ground.
1. [must] throat and chest: a flat black, unpainted board from chin to belt; it is seen in every upright game picture → shirt or dried ribs, painted, with a real opening.
2. [must] turban: it hovers above the skull, and its rings are split at the front with a gap right through → lower it to the brows, close the rings, hide the joint under the jewel.
3. [must] hands: thin black claws inside black bangles; for nine seconds the open hand is the target and cannot be told from the bangles → hand a third larger, pale palm, gold on the bangles.
4. [should] cushions: half sunk in the hem and into each other, all with the same soft noise → set them on the carpet, piping round the edge, one pattern each.

### great_twin: 8 APPROVE
Works: the ruff is a brilliant target disc; crown as a hand, sabre, navy coat: best outline of the six, holds on bright ground.
1. [should] upper arm, front: a loose white roll with two cut ends floats on the sleeve → run it round the arm, or join it to the edge of the cape.
2. [should] from above the ruff hides the arm that points, and pointing is the whole rule of this fight → cut the ruff's radius by a fifth; pale glove on the pointing hand.
3. [should] crown: its underside is open and it stands a finger above the skull → lower it by 10 to 15 cm, and close it.
4. [should] both brothers are the same to the last stain → another sash colour and the sabre in the other hand.

### great_countess: 6 REJECT
Works: many hands, each with its own thing; fan and cup are good ideas and the skirt is a fine mass.
1. [must] the things in her hands: fan, letter, cup, bell and fork cut into each other and into the sleeves; from the game camera (`06_fan`, `12_three`) it is a heap in which nobody finds "one hand", and that is what the fight asks for → spread the four arms to 40, 80, 100 and 140 degrees, no two things closer than a metre, each hand pale and free of its sleeve.
2. [must] letter: tiny white marks on black; they flicker and turn to noise on a phone → pale paper, six or seven thick lines, one red seal.
3. [must] face picture, shoulders: the same straight-cut bodice and grey tongue of a neck as the Margravine, with open corners at both sides → close it, collar round the neck.
4. [should] fan: the slats have gaps and lie in two planes, brown on a brown dress → one closed fan, bone slats with red cloth.
5. [should] back arms: they start at the waist like pipes stuck on → a shoulder puff over the root.

### the look of the last battle: 5 REJECT
Works: the way of chains towards the chair, the keyhole above it, the red lanes that follow a chain: strong pictures before the first blow (f1 `01_up`, f4 `03_hand`).
Checked: yes, too uniformly violet and pink; yes, banners and numbers bury his face and body; yes, the bubble lies on or against the face (f1 `02`, `04`, `07`, `08`; f2 `08`; f3 `04`).
1. [must] keyhole light on the floor: a filled pink field with a bright edge, the same language and nearly the same hue as the red danger, though it is the place that helps (f1 `03_post`: both side by side) → pale gold or moon white, no outline, soft edge, motes in it. Red belongs to danger alone.
2. [must] his body under fire: Demon, Alpha and Omega turn into flat grey-white plaster (f2 `04`, f3 `04`, f4 `04`, `08`): flash and frost lie on him without a pause → for him cap `uFlash` at .16 as `great/puppet.js` does, `uIce` at .16 as `boot_tree.js` does, at most four flashes a second.
3. [must] the hero's own effects: gold dome, whirl and bent air cover hero, boss and marks (f1 `06`, f2 `08`, f3 `07`, f4 `06`: neither can be found) → in this place the hero's fields at 45 percent opacity, no bending of the picture over the boss, floor marks drawn above every field.
4. [must] middle of the picture, y 170 to 270: name of skill, rule, "He gives way", bubble and numbers on one another and on his head → one line at a time; bubble beside him at shoulder height, never within 60 px of the head; his numbers to the left and right of the body, summed, three at most; no skill names in this fight.
5. [must] colour: floor, sky, door and light are all violet and rose, so that a red man and a red mark have nothing to stand against → floor to cold slate (saturation halved), violet only at the edge of the sky, one cool light from the left on boss and hero.
6. [must] the last scene, `04`: the coat is a stiff board that stands upright behind him, before Lisandra; she cannot be made out, and he lies uncovered while the line says that she covers him. The cloth in `02` and `03` is blank although he is reading it → a coat with 12 by 16 cells laid over chest and hips, her face to us; names on the cloth's side towards the camera; sweep the hero's ice and candles away before the scene begins.

### the look of the world boss fights: 5.5 REJECT
Works: the size is felt at once; red marks on dark ground are clear and in time; the dithered hole in the cloth is the right idea.
Checked: the bubble does lie on the face: Margravine `08`, `10`, Earl `04`, `10`, Sultan `02`, `08`, Twins `05`, Countess `09`. The hero is lost: Stairs `10` to `17`, Margravine `09`, `10`, Earl `14`, Sultan `07` to `15`.
1. [must] the hero: 45 px high, dark, in the lower left under a hem, a toast or the wheel → a quiet pale ring on the floor (1.2 m) and a rim of light on him in these fights, seen through everything; the eye moves so that he stands in the middle at y 400 to 470; the hole in the cloth 3 m wide instead of about 1.5, and also for hands, props and lifted hems.
2. [must] toasts, x 0 to 230, y 480 to 580: finds, vermin and tasks lie exactly where the hero stands and the mark falls, for many seconds → hold them back until he has fallen, or show them as one small line at the top.
3. [must] bubble: it follows the head and so covers it → fixed place under the life bar, two lines at most, or pushed away sideways from the head.
4. [must] "Tap the kneeling one to finish it" stays through most of the Sultan's fight (`04` to `17`), under a giant who kneels: it means one of his men and reads as him → show it only while such a man kneels, for three seconds, on the man himself.
5. [must] what is to be struck does not show itself: knee, hand and head are as dark as the cloth round them → a warm thin rim on parts within reach, brighter while they feel more; put out at once when they do not.
6. [should] Countess and Earl: ten to twenty numbers at once lie over the body → sum them for each part, one number every .4 s.

## Across all of them
1. **His body is bleached by hits** (Demon, Alpha, Omega): cap flash and frost for everything that fills the screen, as the Grateful already have it.
2. **Text and toasts lie on the fight** (all eight bosses): head, hero and mark need a zone that no banner, bubble or toast may enter.
3. **The hero has no mark of his own** below anything larger than 6 m.
4. **Red means two things**: danger, and the light, the walls and the coat of the place beneath his throne.
5. **The six giants are open at the top** (hats that hover, boards for a chest, tongues for necks), and the game camera looks straight in there. One cure in `tools/blend/grateful.py`: close collar and neck, lower the hat, line the inside.
6. **One soft cloud noise as paint** on Alpha, the man and all six giants: at five times the size it is out of focus beside the hero and the ground. Weave, seams and folds as a second repeating detail layer, 40 to 60 cm a tile.
7. **Hands are the targets and are the least visible part** of all six: larger, paler, free of the sleeve.
8. **Pale fur rolls with cut ends** on five of the six: run them round or taper them.
