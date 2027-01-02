# Weapons, shields, off-hands, items, relics

**The rule in a line:** everything one can hold was something else first (a nail, a bell, a gate, a jaw), and one sees it from the game camera.

## Numbers

| | Value |
|---|---|
| Triangles | 3,000 to 5,300 near; a shield to 8,000 |
| Paint | 512 px (768 for what a hero starts with); .2 MB, most .3 |
| Lightness, middle of the sheet | .20 to .50; steel never white, blade edge a thin lighter line only |
| Roughness, middle | .35 to .60 |
| Size | 15% bigger than life: mace .85 m, sword 1.05, great sword 1.55, staff 1.8, spear 2.1, dagger .42, kite shield .95 high, tower shield 1.26 |
| Thickness | nothing thinner than 1.4 cm across the flat: on a phone a thinner line is one grey pixel. `STOUT` in `src/data/hands.js` makes them stouter in the hand |
| Origin | upright, the grip at 0,0,0; blade along +Y, edge to −X; a shield faces +Z, its grip at 0,0,0 |

## Where the hand is

The origin of a model is not always where a hand belongs. `HILT` in `src/data/hands.js` says it for every sword, mace and axe; `node tools/review/hilts.mjs <out> kinds=sword side=1` shows each in the fist of its owner.

| Weapon | The leading hand | The other hand |
|---|---|---|
| Sword, one hand | right under the guard, thumb and first finger touch it; grip and pommel are seen below the fist | |
| Great sword | right under the guard | below the first, clear of the pommel |
| Katana | two centimetres under the guard | at the end of the grip |
| Rapier, dagger | right under the guard | |
| Mace, axe | low on the haft, a hand's breadth clear of the knob | |
| Never | the fist on the pommel or round the knob | |

A new sword: measure where its guard begins, take 5.5 cm off, write it into `HILT`, then run `ward.mjs` for whoever carries a shield with it, and look.

## Design

1. **What was it?** *The nail that crucified him. The bell that would not stop. The door of the house.* If the name says it, the shape shows it (`gravebell_mace`, `portcullis_shield`, `whalejaw`).
2. **One idea at the far end** (head of the mace, boss of the shield, tip of the staff); the haft is quiet: wood, leather, wire.
3. **Told apart by outline** from the other weapons of its kind: put them side by side with `tools/review/rack.js`.
4. Which hand fits which class is `KIT_HANDS` in `src/data/hands.js`. A class's weapons belong to one family; its materials are the class's (`SKILLS.md`).
5. A better one is **more itself**, not more spiky: worn → mended → whole → a relic of somebody. Glow only from Legendary up, one small place, in the class's hue.

6. **Rings and amulets** (`JEWELS` in `src/data/items.js`, seven of each, plainest first; sculpted for nothing in `tools/forge/models/jewels.py`) were something else too: a coffin nail, a knuckle bound with wire, a gaoler's key, somebody's teeth; a noose, wolf's fangs, a cracked bell, a saint's finger, a coffin whose lid has moved. Built a third of a metre high, so that they show on a phone's floor; wires and links at least 4 mm thick at that size. Bone is yellow and dirty, never white. A new one: a function in that file, its name in `JEWELS`, then `node tools/review/icons.js things`.

Shields have a back, a strap and a grip, and one sees them. Off-hands: *float* over the palm (skull, orb, tome), *hang* (lantern), *cup* (chalice). What floats is at most 10 cm late and never before the head.

## Worn: one piece for another

1. A new piece **takes the place** of the old one. Nothing of the old one is seen under it, beside it or through it.
2. **A helmet hides the hero's own hair, all of it** (the owner, 31 December 2026 and 1 January 2027). None falls out behind. Hair, locks or a plume that are sculpted into a helmet belong to that helmet and stay ("If it's sculpted into it, it's fine"), and never turn up with another one. A helmet is worn as it was sculpted, in mixed gear too: `tools/forge/original.py`; no backs or domes are made up for it.
3. A bare head stands free: no chin guard, no muzzle, no collar before the mouth on a breastplate.
4. Any six pieces of six suits close: nobody is looked through at the neck, the arm, the waist or the calf.
5. **The breastplate lies over the skirt**, the skirt is tied at the waist under it. No wasp waist, no ruled edge.
6. **Nothing floats.** What is worn on the back touches the back; a rag that touches nothing is taken off.
7. **One object, one piece.** An organ, a belfry, a fan, a pair of wings belongs to the chest as a whole, never a third of it to the shoulders.
8. **A boot is a boot, a glove is a glove**: closed all round, the same left and right, no rags of a coat on it. If it cannot be cut clean it is cast from a sister suit's (`tools/forge/recast.py`).
9. **Nothing that hangs in front reaches below mid shin**: in the step it stands out before the foot like a board. A boot's shaft is closed all round the calf.
10. It is looked at in eight mixes, from eight sides and from above (`tools/review/mixes.js`), and tested (`tools/tests/afloat.py`, `pieces.py`).

## Stowed: where it is when nobody fights

The owner: "Make sure when he's not in combat, he's stowing his weapon on his hip and his shield on his back." The Paladin is the first who does it; how it is done, word for word for the next hero: [`../briefs/paladin_state.md`](../briefs/paladin_state.md).

1. **Whoever is at peace has his hands free.** What he fights with hangs on him, where one would really carry it. It is never gone: one sees it from the game's camera.
2. **Drawn when an enemy is near**, put away when the last one is down and nobody is coming.
3. **Drawing never holds up a blow.** If the foe is there first, the weapon is in the hand and the blow falls when it would have fallen.
4. **It hangs on something**: a loop, a hook, a strap that is there on the model. It lies against him and goes with hip and back; it does not stand in the thigh, the cloak or the floor, neither standing nor running.
5. Look at what the place carries already: a portcullis on the Lancer's back, wings on the Dragoon's, a quiver on the Ranger's.

| Who | Weapon | Shield | State |
|---|---|---|---|
| Paladin | on the left hip, head behind the thigh, left hand on the grip | on the back, face outwards, rim at the nape, foot to his right | done, `stowed.mjs` |
| the other nineteen | one line for each, before it is built. Whoever leans on what he holds (staff, pole, crook) is a question of its own | | not begun |

## Rarity, the same everywhere

| | Colour | How many lines | From level |
|---|---|---|---|
| Common | `#d8d4cc` | 1 | 1 |
| Uncommon | `#4fd65a` | 2 | 1 |
| Rare | `#4f8dff` | 3 | 1 |
| Epic | `#b45cff` | 4 | 3 |
| Legendary | `#ff9a2a` | 5 | 5 |
| Mythic | `#ff4058` | 6 | 12 |
| Abyssal | `#20e0ff` | 7 | 20 |

Nothing else in the world uses these seven as a beam or a flat light on the floor. On the floor: a beam of light in the colour, a label, its own sound from Epic up; what is below what is worn is picked up without a word.

## Items, sets, relics

- **A name** is a feeling + a thing + a tail: *Cruel Hauberk of the Ninth Bell* (`BEFORE`, `WORD`, `TAIL` in `items.js`). New words must fit all three places.
- **A suit's gift** (`src/data/suits.js`): two pieces a new verb, four a converter, six a rule changed; within 15% of a good mixed outfit.
- **A relic** (`src/data/relics.js`) changes *how a skill works*, in one sentence a player can repeat to a friend, and has one line of story.
- Numbers come from `AFFIX` and `scale.js`. A level 25 rare beats a level 10 mythic.
- Every powerful thing says its price.

## How it is made

```bash
$PY tools/forge/graft.py ...           # cut and join from the weapons there are: costs nothing, try it first
$PY tools/forge/touchthing.py <name>   # paint, soot, wire, blood on the head
. tools/meshy/env.sh; $PY tools/tests/paint.py w_<name>
node tools/review/rack.js /tmp/rack.jpg <kind>;  node tools/review/icons.js      # beside its kin; its photograph for the bag
node tools/tests/grips.js                                                        # in the palm in every clip, both hands where there are two
```
Then: `hands.js` (which list), `items.js` (its name), critics.

## Checklist

- [ ] From the game camera on a phone one can say what it is
- [ ] Stands next to its kin and is not one of them
- [ ] Head, grip, back and underside are all painted
- [ ] In the hand: standing, walking, the three blows, the guard
- [ ] Stowed, on hip or back: standing, walking, running, from behind and from both sides, over the widest suit of the class
- [ ] It has its skeleton (`node tools/tests/bones.mjs`); steel and wood never bend (`rigid.mjs`), and what hangs on it swings, comes to rest and goes through nothing (`node tools/review/sway.mjs`)
- [ ] The icon is taken from the model, on the dark ground, lit like the others
