# Round 47, the dead household, first look: the Technical Art Lead

Twenty-one sheets, every fault below seen on an enlarged crop. `paint.py`: 0 faults, but its remarks repeat (see the end). Rows and moments are those of `moves/`.

### house_binder: 7 REJECT
Works: hood, book shoulders and the long arms; read at once at phone size.
1. [must] back, side view and atk2 .90 to 1.32: the bundle touches the cloak with one edge only and sticks out like a box on a stick, with air between it and him → `load:chest` z -.30 → about -.20, and turn it until its broad side lies flat on the back; the rope of `lash` round it.
2. [should] atk .92: the tears in the cloak open into big black holes → fewer tears, or the inside of the cloth painted dark brown.

### house_captain: 6.5 REJECT
Works: iron, a red cloth and a crown; the clearest guard of the house, and the best armour paint.
1. [must] lance, everywhere; worst atk .82 to 1.19 and cast .89 to 1.31: the fist is on the cone, above the hand guard; guard, handle and pommel stick out a metre behind his shoulder → `w_gate_lance` has its zero at its own handle already (y -.43 to 2.08), and `pole(..., .42)` pushes the hand about a metre up from there: k .42 → 0. Then look whether the longer point in front still clears the floor in atk2 and dieF.

### house_clockmaker: 8 APPROVE
Works: big bone skull, red apron, thin joints; nobody else in the house has this outline.
1. [should] looks row 1, back: the little arm at his hip comes through the cloak and lies on it like a third hand → bring it 4 cm in, or cut it off under the cloak.
2. [should] dieB 1.93: the mace hangs over the floor with its shadow below it → turn the hand down until the head lies.

### house_distiller: 6.5 REJECT
Works: glass beak, green flask, swinging jar; the green says "poison" from afar.
1. [must] right hand, everywhere (looks front, cast .43, .61): the ladle is upside down. The fist closes round the bowl, embers shine through the fingers, and a bare stick stands up → as at `dead_smelter`: turn (90, 0, 0) → (-90, 0, 0) and `('grip', .16)` → `('grip', .67)` for a length of .95.
2. [should] whole figure: hood, coat, skin and boots are one dusty pink → amount of WINE .26 → .12 on skin and leather, only the coat stays wine.

### house_duchess: 8 APPROVE
Works: white hair, thorn crown, red skirt; reads in half a second, runs well.
1. [should] right hand, looks front and side: the fist is on the blade, basket and handle hang free below it → `grip(..., at=.12)` → the plain word 'grip' (the rapier's zero is at its handle already).
2. [should] blade: a hair on the phone, gone in cast .77 → 1.6 times as wide, edge lighter.

### house_feast: 8 APPROVE
Works: mountain of flesh, small crowned head, red apron; weight in every row.
1. [should] crown from the game camera: a flat mottled yellow lid, brighter than the face → a third darker, soot in the middle.
2. [should] cleaver: dark red on dark red apron → a bare pale edge.

### house_framer: 8 APPROVE
Works: the frame is the best outline of the whole house, and stays stiff in every deed.
1. [should] dieF 1.67, 1.93: chest and frame stand off the floor on nothing → turn the frame flat at the end, chest 10 cm down.

### house_glass: 8 APPROVE
Works: pale splinter crown over a dark cloak, she floats; told from the other Duchess at once.
1. [should] right hand: the fist is round the guard, the whole handle hangs below → `at=.12` → plain 'grip'.
2. [should] from behind on the phone: a black cloak on a dark floor, nothing of glass → lift the darks of the cloak by .05 and give its hem a silver edge.

### house_greatwork: 8.5 APPROVE
Works: one arm gold, one arm raw; the idea is there at 60 pixels.
1. [should] atk2 .22, .37: the red arm burns out to orange against the lamp → its loudest colour .51 → .44.

### house_indexer: 7.5 REJECT
Works: skull between two fans of paper, the feather, the big blue book.
1. [must] shoulder fans, cast .23 to .90 and atk2 .22, .38: the sheets hang on the upper arm and are drawn out into a stalk with a tuft on top like a palm; it is his own deed and his whole outline → both fans to 100% on `chest` (`hold.py`), shared with no arm.
2. [should] book: the bluest thing in the house → saturation down by a third, corners rubbed brown.

### house_jarmother: 7 REJECT
Works: jug on the head, green nails, huge arms.
1. [must] hips: the two jars bought for them are inside the belly; from the front she carries none, and on the corpse one shines blue through the skin (dieS 1.67, 1.93) → `hips` x ±.24 → about ±.36, z .10 → .16, until two thirds of each stand clear of the body.
2. [should] back view: the strap is three loose stubs, one across the glass → `lash` 1 cm further out, so that it runs through.

### house_keeper: 8 APPROVE
Works: antlers, ribs, a maul as big as a head; the heaviest swing here.
1. [should] from above: the moss has hard edges and reads as army camouflage → soft rim of 3 to 4 cm, `moss` .22 → .12, only in folds and on top.
2. [should] nothing on him is a chain, and a chain is what he throws → one round the left forearm.

### house_kennelmaster: 8 APPROVE
Works: dog skull with green eyes, low and broad; whom he belongs to is clear.
1. [should] shins and feet: nearly black, no form (looks side) → lift by .06, dust on the toes.
2. [should] atk .68, .84: black splits across the back → the inside of the cloth brown.

### house_lector: 8 APPROVE
Works: verdigris coat, thorn collar, thin legs; the only green one, so easy to find.
1. [should] book: the orange band is the loudest thing on him and is bone dry on a drowned man → `mould` over it too, saturation halved, lower edge dark and wet.

### house_marshal: 8.5 APPROVE
Works: plume, gold on black iron, the executioner's blade; rightly held under the guard; not to be taken for the Captain.
1. [should] cast 1.32, 1.62: head so far back that helmet and plume are gone → head 15 degrees forward.

### house_matron: 8 APPROVE
Works: white hair and amber eggs over a violet body; told from everybody.
1. [should] crook, side view: three splinters hang in the air beside the feathers → drop pieces that touch nothing (`tied`).
2. [should] crook, walk and run: the hand is in the hook, 1.7 m of stick drag behind → `at=.8` → about .35.

### house_painter: 7 REJECT
Works: one great eye for a head, brush in the hand, gold shoulders.
1. [must] pot, everywhere: seven lemon balls float in a ring below it with air between, the brightest dots on him at phone size (looks front, side; cast 1.15) → they are the coals of `v_carcass_pot`: take only its biggest piece (`part='big'`), and put dark red paint in it with one run down the side.
2. [should] skirt, left side from the game camera: a black triangle as big as a hand → close it, or show the leg behind it.

### house_quartermaster: 6 REJECT
Works: a chest like a cupboard, keys on the breast, head sunk in the collar.
1. [must] both knees, looks back; walk moments 2 to 5; atk2 .08 to .55; cast .09: the inner halves of the knee plates hang on the other leg. They tear off, leave a gap, and in the walk become a brown sheet from knee to knee → the plates are taken for a skirt: `legs=1.6` in his recipe, as at `dead_sergeant`; then every point below the hip only on `thigh`/`shin` of its own side. `webs.mjs` under 400 cm².
2. [should] mace: a teaspoon in that fist → head 1.6 times as thick.

### house_regulator: 6.5 REJECT
Works: clock face, cog halo, slim black iron; a good cousin to the Clockmaker, not a copy.
1. [must] staff, everywhere: the fist is inside the compass ring, fingers through the star; walking he drags 1.8 m of stick, and in atk .82 to 1.20 it stands out behind him while the ring is hidden in his hand → `w_compass_staff` has its zero near its middle already (y -.82 to .98): `pole(..., .46)` → k 0. The ring then stands above the fist and goes first in the thrust.
2. [should] legs from behind: black on dark → edges of the plates lighter by .06.

### house_starreader: 8 APPROVE
Works: horns, blindfold, violet cloak, one pink star; the caster is clear at once.
1. [should] cast .92 to 1.33: the star is behind the head in his own deed → wrist 40 degrees outward, so that it stands above the horns.

### house_striker: 8 APPROVE
Works: a bell for a head and two barrels for fists; the biggest outline of the house.
1. [should] dieB and dieF 1.93: the great fists stand up in the air on the corpse → forearms down to the floor by 1.6 s.
2. [should] from above: moss in hard flecks turns to confetti on the phone → as at the Keeper, `moss` .14 → .07 with a soft rim.

## Across all of them
1. **Hand too far up the weapon** (Captain, Regulator [must]; Duchess, Glass, Matron). Every `w_...` model has its zero in its own handle. `pole(k)` and `grip(at)` add their distance on top. For these k = 0 and the plain word 'grip' (`at=0` breaks the recipe: the pair is then read as a place).
2. **Bought parts not looked at after they were put on** (Binder, Distiller, Jar Mother, Painter, Matron): sunk, upside down, standing off or in loose pieces. One enlarged picture of each part from two sides before the sheets are made.
3. **Stiff things on soft bones** (Quartermaster's knees, Indexer's fans): `hold.py`, then `webs.mjs`.
4. **Relief .04 to .07 on all, its kind has .01 to .02; darks .13 to .15 on nineteen, kind .17 to .23** (`paint.py`): fine glitter on iron and leather at phone size, and black legs → strength of the relief by half, darks up by .03.
5. **Moss with a hard edge** (Keeper, Striker): camouflage → a soft rim, half as much.
