# Characters: the twenty exiles, their armour, the people of the town

**The rule in a line:** one calm dark figure, one big idea in the upper third, one small loud colour, a face you could look at from arm's length, and at 100 pixels high nobody takes him for another.

Source of identity: the class as it is in the first game ([`../critics/first_game_heroes.jpg`](../critics/first_game_heroes.jpg)): colours, headgear, weapon, mood. Not the exact armour. If the identity is lost it is rejected, however good it looks.

## Numbers

| | Hero and armour set | Person of the town |
|---|---|---|
| Height | 1.70 to 1.96 m (table below), broad and grounded | 1.55 to 1.95 m |
| Triangles, all six pieces worn, near | 15,000 to 17,500; never over 26,000; far version about 8,600 | 9,000 to 12,600 |
| Paint | 1024 px (the first suits 2048), one sheet of colour, relief, roughness + metal | 1024 px |
| File | 1.4 MB, never over 2.7 | .65 MB |
| Bones | the common body plan of 47 bones (`docs/FORGE.md`), at most four per vertex | the same |
| Lightness of the paint (0 black, 1 white), middle of the sheet | .15 to .30; darkest tenth not under .06, lightest tenth not over .50 | the same |
| Saturation, middle | .20 to .45; only the one loud place above .60 | the same |
| Roughness, middle | .50 to .75; bare steel .35, wet or polished .25, cloth .85, lining .90 | the same |

`paint.py <model>` prints yours beside these. The bands of everything that is in the game: `docs/look/bands.json`.

## The identity cards

What may never be lost when a hero is repainted, re-dressed or re-animated. Look at them: [`../look/heroes_1.jpg`](../look/heroes_1.jpg), [`heroes_2.jpg`](../look/heroes_2.jpg). **Loud** is his one loud colour; the last hex is the light of his magic (`col` in `src/data/classes.js`).

| Class, title | Tall | Head and shoulders: how he is known from above | Cloth, metal, the main colours | Loud | How the body stands and goes | In the hands |
|---|---|---|---|---|---|---|
| **Paladin**, of the Burnt Vow | 1.86 | dark skin, cropped black hair, beard; a torn cream pilgrim's cloak with a round brooch | cream wool, mail, old steel, navy tatters | the gold sun on his shield · `#ffd98a` | upright and slow; mace on the shoulder, shield before him like a church door; at peace the mace on his hip and the shield on his back (being built) | candle-headed mace, kite shield |
| **Ranger**, of the Long Dark | 1.76 | copper-red hair in a long braid; a green fringed cloak over one shoulder | moss wool, brown leather, old rose lining | the red hair · `#9ad06a` | side on to what she hunts, weight on the back foot, bow low and ahead | bow; quiver across the back |
| **Wizard**, Cartographer of Fire | 1.82 | long white hair; a cape of layered map paper in cream | navy robe burnt at the hem, parchment, compass rose | navy against cream · `#ff9a4a` | bent a little forward, walks with his staff | compass staff, map book |
| **Necromancer**, Archivist of the Dead | 1.84 | a bald, corpse-white head, very round; a violet shawl | dull violet-black, strips of parchment with red wax seals | violet · `#9be2b0` | deeply stooped, head held back up to look at you, never hurries | bone wand, skull |
| **Barbarian**, Born in the Pit | 1.96 | a grey fur over both shoulders like a boulder; red hair and beard | bare scarred arms, dark leather | red and teal rags at the hip · `#ff7a5a` | chest first, arms wide, falls into every blow | two axes |
| **Dragoon**, the Falling Star | 1.85 | small red bat's wings behind the shoulders, white feather collar, black hair tied back | slate-blue cloth, brown harness, brass wheels | the red scarf and wings · `#ffa05a` | tall and loose on the balls of his feet, spear upright like a mast | spear, round shield with a dragon |
| **Totem Master**, Carver of Storms | 1.88 | a red band painted over the eyes, long dark braids with beads, a cape of feathers | bark brown, feathers, hide | turquoise cloth · `#7ad8d0` | stands on his pole as much as on his feet; stamps, sweeps, fells | carved mask pole, idol held up |
| **Death Knight**, the Honour Guard | 1.92 | a grey dead face, short black hair, a blue light at the throat, horn thorns on one shoulder | black steel with worn pale edges | a violet tabard · `#8fd0ff` | the sword leads him: it lies back on the shoulder and drags him after it | great sword, frost skull at the belt |
| **Arcane Sorcerer**, Keeper of the Orrery | 1.83 | silver hair inside a ring of seven moons on rods | violet hood, plum coat, brown leather, old gold | violet · `#e08cff` | leans back, one hip out, points as if at the sky | star wand, caged orb |
| **Carrion Witch**, the Crow-Wife | 1.78 | a mane of ash-white hair to the hips, a crow on the shoulder, black feather sleeves | violet rags, black, bone charms | the sick green lantern · `#b4e06a` | bent almost double, crook before her, runs like the dead | crook, hanging lantern |
| **Bard**, the Tragedian | 1.83 | dark curls, a face painted for tragedy, an oxblood cloak over one shoulder | puffed cream sleeves, red and gold striped breeches | oxblood · `#ffb0d8` | always on a stage: hip out, sways, bows with a flourish | lute |
| **Slime Lord**, the Runaway Experiment | 1.86 | a blue see-through skull in a broken band of old gold | a dead man's violet coat, grey rags, brass and leather | the blue of its flesh and its jar · `#6ac8ff` | sags to the right, everything arrives late and slops over | mace near the floor, jar carried like a child |
| **Boomerang Knight**, the Falconer | 1.72 | black hair over the brow, a teal scarf with a new-moon brooch | teal and white feathers in layers, brown leather | teal · `#7ae0d0` | up on the toes like a boxer, one hand always waiting for the catch | two carved boomerangs |
| **Lancer**, Warden of the Gate | 1.95 | plate like a gatehouse, a portcullis on the back, an ochre scarf | old gold, mail, dark iron | ochre cloth · `#ffe08a` | a wall that walks: the shield never leaves his front, the lance is driven, never swung | lance, a castle door for a shield |
| **Dragon Knight**, the Scalesmith | 1.78 | two ribbed horns, a mane of red braids, bare sooty arms | copper scales, brown leather, a dark green tabard | the red scale shield · `#ff6a4a` | tall and fierce over the rim, the sword trails like a tail | fang sword, scale shield |
| **Gunner**, the Powder Master | 1.84 | long black hair, moustache, goggles on the chest, bandolier across | grey coat torn at the hem, brown leather, brass | red scarf and sash · `#ffb05a` | easy in the hips, guns low; shoots from the shoulders | two pistols |
| **Monk**, the Mendicant | 1.80 | a shaved head with six burns, beads like fists | yellow-ochre robe, patched, bone-white sleeves | the ochre itself, a burgundy sash · `#ffc86a` | still as a post, then all of it at once | gold lotus staff, sutra |
| **Rogue**, the Nightblade | 1.70 | short black hair, pale face over a green scarf | brown leather jacket, blue-grey trousers | the green scarf, nothing else · `#ff7a90` | knees lead; one blade out, one turned back along the forearm | two daggers |
| **Ninja**, the Empty Sleeve | 1.78 | a black hood under a forged brow of swept feathers, only the eyes free | ribbed black leather, small dark plates, bare upper arms, steel on forearm and shin | the long red scarf · `#b08cff` | upright, side on, silent; blur, then stillness; no bob at all | katana, scabbard on the back, nunchaku |
| **Vampire**, the Last Communicant | 1.88 | long white hair, white face, a high collar, lace at the throat | a red coat sewn with silver thorns, black tails in rags | arterial red · `#ff4a58` | a gentleman: straight, one hand behind, does not seem to breathe | rapier, silver chalice |

**Colours that are close must differ in shape**: violet belongs to four of them (Necromancer: with parchment and a white skull; Death Knight: one strip on black steel; Arcane Sorcerer: the whole coat and the moons; Carrion Witch: rags under white hair). Do not give violet to a fifth. Red hair belongs to three (Ranger's braid, Barbarian's beard, Dragon Knight's mane between horns).

Paint as measured, averaged over the sheet, most of the surface first (for a repaint: stay within a shade of these): paladin `#443428` `#7c6754` `#99806a` · ranger `#382d1d` `#6f503c` `#956f56` · wizard `#342d2b` `#4d3f33` `#8e7861` · necromancer `#24191f` `#352629` `#8f7a65` · barbarian `#5e4a3d` `#352118` `#8a6450` · dragoon `#3f393d` `#575253` `#8a7e74` · totem_master `#3e3020` `#4e3f2b` `#64513a` · death_knight `#3a342f` `#282420` `#86807a` · arcane_sorcerer `#3c2b2b` `#503c3b` `#a5793e` · carrion_witch `#312229` `#45353a` `#8b8279` · bard `#3c201a` `#532a23` `#9a8068` · slime_lord `#3d2536` `#55423e` `#0f5197` · boomerang_knight `#3e352b` `#5c5041` `#274a4c` · lancer `#5a452f` `#775e40` `#a07f52` · dragon_knight `#40261a` `#60311b` `#86624e` · gunner `#545151` `#3a2a23` `#716a68` · monk `#6c4e2a` `#856231` `#927755` · rogue `#4b382b` `#322821` `#403f41` · ninja `#35343a` `#46464f` `#361f20` · vampire `#3c3233` `#282122` `#5b181b`.

He or she as in this table and in the class's lore line; never swap the sex of a class.

## An armour set

- Nine sets a class today, from plain to splendid; the first is the hero's own. Six pieces each: helm, shoulders, chest, gloves, legs, boots. **Any piece fits any hero**, so it is modelled on the common body plan and cut by `intake.py`.
- **A set is a noun, not an adjective.** *Pipe Organ*, *Whale Jaw*, *Coffin Lid*, *Lightning Rod*: you can say what it is made of and where it came from. Never "Dark Plate of Fury".
- The noun sits on helm and shoulders. Chest and legs are quiet. Gloves and boots carry the second material.
- **Growing rich is told by shape and wear, not by glow**: set 1 rags and one good thing; 3 repaired, patched, somebody's pride; 6 whole and heavy; 9 a monument, gilded and cracked. At most two small places glow, and only on 7 to 9.
- Two sets of one class differ in outline **and** in main colour. Look at the nine side by side (`lineup.js`).
- A mixed outfit must still look like somebody: same family of leather and iron in all sets of a class.

## The people of Herrington Hollow

Their portrait and lines from the first game are the brief (`src/data/hollow.js`). Everyone has **a job they can be seen doing, a home, and something wrong with them** (the healer's own bandage never dries). Ordinary bodies, tired, worn wool and leather, no heroic shoulders, nothing glows. Children are dressed models of children: their bodies are never borrowed, never hurt, never in reach of a fight.

## Faces

Eyes level, equal, looking the same way; eye whites are grey-yellow, never white. A real nose; lips that close, no slot in the mouth; a jaw; ears that are not melted. Pores, dirt, stubble by the hair; no plastic. Hair roughness .75, no blue mirror edges, ash or brown, never pure black. Beard and throat without stains of dye.
Checked at arm's length from the front and both three-quarters (`judge.js`, first row; the hall of heroes in the game). The Paladin's twice: the owner asked for it by name.

## The skin on the bones

What a suit looks like standing says nothing about how it walks. Four things that sent the Paladin back (round 10), true for every body:

- **Everything between knee and ankle hangs on its own shin.** The painted regions (`_REGION`) were made from outside and call the back of a calf "torso"; whoever believes them hangs it on the pelvis, and it stands out like a sail. The weights the model came with know better.
- **Trousers hang on a belt.** Near it they go with the hips, further down more and more with the thigh, along a curve; else the hip opens when the leg goes back.
- **Nobody is hollow.** Where a coat has nothing under it, breeches of 420 triangles are drawn in (`rerig.py line`).
- **Built from the untouched model every time**, never on top of one that has been built already.

The tool is `tools/rig/rerig.py`, its test `rerig.py look <model>`; the way, step by step: [`../briefs/paladin_state.md`](../briefs/paladin_state.md).

## How it is made

```bash
. tools/meshy/env.sh                                  # $PY, $MESHY_RAW in the same command as what follows
# 1 the picture and the sculpt: an entry in tools/meshy/assets.py (route hero | set | folk), prices in docs/FORGE.md
# 2 bring it in: six pieces, skeleton, two distances
$PY tools/meshy/intake.py <name>
# 3 cut skins that grew together (boots and hem, calf and kilt), always last on a new body
tools/forge/part.sh <name>
# 4 the last hand: dye, dirt, scars, bolted-on parts; one recipe per suit in tools/forge/touchbook.py
$PY tools/forge/touch.py <name>
# 5 relief the right way up, then the checks
$PY tools/forge/relief.py --add <name>; $PY tools/forge/relief.py --check; $PY tools/tests/skins.py; $PY tools/tests/paint.py <name>
# 6 look, then the critics
node tools/review/judge.js /tmp/look <class> suit=<set>
```

New sets are made first by **grafting our own parts** (`tools/forge/armourer.py`, `suitbook.py`, `bolts.py`): it costs nothing and the materials already match. Meshy is for what must be exactly itself.

## Right and wrong

| Right | Wrong |
|---|---|
| One horned rim, then quiet leather | Spikes on shoulders, knees, belt and gloves |
| Horns that grow out of a riveted plate, with a visible root | Horns stuck on skin; anything that hovers without a reason you can see |
| Black cloth that is dark brown or dark blue, a sixth lighter at the legs | Legs that vanish into black on a phone |
| A dye that ends at the seam | A dye that fades out over a shoulder; a ruler line across the hem |
| Grime that runs down, rust under rivets, wear at the edges | Even noise all over; the same scratch everywhere |
| Lining: the outside times .4, roughness .9 | Pale blue shiny linings |

## Checklist before the critics see it

- [ ] Told apart from the other nineteen at 100 px, standing, walking, striking, dying (`judge.js`, phone row)
- [ ] The face: front and both three-quarters
- [ ] Walk and run: nothing stretches between the legs, no cloth through the knee, no boots grown into the hem
- [ ] The same from **both** sides at the longest step: the calves are calves, the hip is shut, and one cannot look into him
- [ ] Back view: cloak, straps, no holes, no open mesh
- [ ] What is meant to be round is round on the model: brooch, clasp, buckle and boss have a rim of 24 corners or more, never a round picture on a lump; spokes are eight, never six
- [ ] The six pieces worn by three other heroes (`tools/review/wear.sh`)
- [ ] `paint.py` says nothing, or you know why not
- [ ] Stands between two approved heroes (`lineup.js`) and the eye does not stop on it for the wrong reason
- [ ] Three approvals of 8 or more, on record in `docs/critics/`
