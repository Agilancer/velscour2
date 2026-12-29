# Twenty heroes and what they carry: how each stands, goes and strikes

The owner, 27 December 2026: "Go do research on how people use the weapons in this game in real life and apply it to how they swing." "None of the characters should be crouching like that." "The hand shouldn't be gripping at the lowest spot on the sword." "Be sure to look at everyone from at least 8 directions; make it 9, look from above too."

More was read on 29 December 2026, on every kind of weapon and on how a blow is animated: [`../research/weapons_in_motion.md`](../research/weapons_in_motion.md). These are the rules that came out of the reading and the looking. The numbers behind the stand, the walk and the run stand in [`src/anim/bearing.js`](../../src/anim/bearing.js), where the hand is in `HILT` ([gear](../style/gear.md#where-the-hand-is)), how a deed is made in [`motion_method.md`](motion_method.md), how it is checked in [`deeds_check.md`](deeds_check.md).
**[R]** was read on a page named at the end. **[L]** was seen by looking (videos of the games, our own pictures from nine sides). **[K]** is common knowledge of the craft for which no page was found that says it; treat it as a good guess. What has no mark was decided by the pictures.

## What holds for everybody

1. **Upright is not limp.** Breastbone up, chin level, weight on both legs, the hips over the feet. A fighter's knees are unlocked, not bent: in the picture the hips are no more than a hand's breadth lower than in a man at attention. [L]
2. **The back foot points half outwards (about 45 degrees) and stands behind, the front foot looks at the foe**; he does not stand on the balls of his feet. [R1]
3. **The blow comes from the floor**: foot, hip, chest, arm, weapon, in that order. A cut goes with a passing step, the foot lands when the blow lands. [R1] A thrust is the other way round: point first, then arm, body, foot last. [R4, R6]
4. **One movement, drawn through.** The weapon does not stop at the foe; it goes on 30 to 60 degrees and the way out of one blow is the way into the next. [R1, R9]
5. **The grip is supple and closes at the moment of the hit.** The haft lies across the fingers, not in the fist like a hammer; the leading hand is right under the guard. [R2]
6. **At the hit the business end is before him, at the foe.** In our pictures this was the fault most often found: the arm was right and the weapon pointed behind him. `aim` in `act()` cures it. [L]
7. **Fast in, slow out.** Fastest at two thirds of the way; the strong picture is held after the hit, not before it. [R9]
8. **A shield works.** It goes out with the weapon and parts from it only when the hand is safe. It is never a plate on an elbow. [R1]
9. An upper arm hangs down his side when he stands or walks. Nobody spreads his arms like wings. [L]

## Steel

| Hero | Stand and walk | Run | Grip | Blows | Never |
|---|---|---|---|---|---|
| **Paladin**, mace and kite shield | shield before breast and belly, left foot ahead; mace drawn back over the right shoulder, elbow down, ready to fall [K] | the same, a little lower, trunk forward 10 to 12 degrees | low on the haft, a hand clear of the knob | across, back across, down with the whole man; up from beside the boot; a long low step; **the shield itself**; over the shoulder down to the left | the shield behind him while he strikes; a mace drawn like a cut: it is heavy at the end and lands [K] |
| **Dragon Knight**, sword and scale shield | side on, shield out ahead of her, sword low and to the side, point outwards | shield before her, sword trailing low | right under the guard, pommel seen below the fist | down from the right, back across, flat across, the great one from above, a leap | crouching in the walk (the owner's own example) |
| **Lancer**, lance and tower shield | the shield is a door and stands before him, upright; the lance couched under the right arm, level [K] | the door stays upright and before him although he leans | one hand at the hand guard, the butt under the arm | thrust with the long step; the door in the face; from above; over the door; the boot | the shield leaning on his nose or lying flat; the lance through the shield |
| **Dragoon**, spear and round shield | spear upright beside him, butt a hand over the ground [R4: at rest the butt stands on the ground] | haft level along the forearm | in the middle, where it balances; under the arm the haft lies along the forearm, thumb on top; overarm the fist is at head height, elbow bent at a right angle [R4] | short thrust, sweep, **overarm stab**, **long thrust: point first, then the body, the foot last**, the talon | the point behind him at the stab |
| **Death Knight**, great sword 1.55 m | *vom Tag*: both fists before the right breast, blade slanting up and back over the shoulder [R3] | the slab trails low at his right side, both hands on it | leading hand under the guard, the other below it clear of the pommel [R3] | down from above, flat across, from the left shoulder, the spinning one, the felling blow | one hand off a two-hander in the middle of a blow; quick little cuts: it weighs 2 to 4 kg [R3] and takes its time |

## Hafts, clubs, axes

| Hero | Stand and walk | Run | Grip | Blows | Never |
|---|---|---|---|---|---|
| **Barbarian**, two axes | both hang heavy, heads forward, chest open; in Diablo 4 he stands and walks tall and strikes in quick turns, right, left [L] | axes half raised, elbows bent | low on the haft [R5: 70 to 80 cm haft for one hand] | right and left in turn, hook with the beard [R5], both crosswise from above | both arms doing the same without the hips |
| **Totem Master**, club 1.8 m and idol | the club stands beside him like a post, the idol before his breast | the club over his shoulder | two hands a forearm apart for the great blows | down like a post driven in, flat across, from above, **as one splits wood**, the ram | bent double under his furs |
| **Monk**, staff 1.75 m and sutra | staff upright beside him, one step of the staff for every other step of his | level along his forearm, the lotus foremost | back hand at the butt, front hand 30 to 46 cm above it [R7] | spin, thrust with the front foot [R7], two kicks: standing foot flat, hips over it | blows that rise more than they fall: a staff strikes mainly downward [R7] |
| **Slime Lord**, mace and jar | a stout man with his jar on the crook of his arm, the mace beside his knee | jar hugged, mace out for balance | low on the haft | across, backhand, from above, the slosh, the drop | sitting down in the middle of a blow |
| **Carrion Witch**, crook and lantern | goes on her crook as on a stick, holds the lantern out to see by; old, not folded | crook level, lantern behind | the hand at the height of her breast | crook thrust out from above, the lantern in their faces, down with both hands, the gathering, the claw | the hook behind her when she casts |

## Those who cast

What a magic weapon does nobody has measured. The rule is the picture: the head of the staff leads, the eyes go with it, the other hand answers. [L]

| Hero | Stand and walk | Run | Blows (all of them casts) | Never |
|---|---|---|---|---|
| **Wizard**, staff 1.8 m and book | staff planted like a third leg, the open book before his breast, where a man reads | staff carried slanting, book shut to the body | thrust of the star with both arms, flick from the wrist, two hands and the star down, hauled up from the ground | the butt at the foe; the staff across his own face |
| **Necromancer**, wand and skull | tall and gaunt, not bent; the wand low before him, the skull on the other palm as if they talked | wand low, skull held close | straight arm from the shoulder; from inside outwards; skull and wand lifted and then pointed at the ground they stand on; only the inch; over the grave | both arms up without a reason |
| **Arcane Sorcerer**, star rod and orb | rod low and forward, orb over the other palm at the height of the heart | the same, narrower | push from behind the orb, a stab, arms opened, the high note, the tutti | leaning back from the hips |
| **Bard**, lute and drum | the lute against the ribs, left hand on the neck, right hand at the strings | lute on the arm, neck up | five strums, the body in each | swinging the lute like an axe |

## Those who shoot, throw and stab

| Hero | Stand and walk | Run | Grip | Blows | Never |
|---|---|---|---|---|---|
| **Ranger**, bow 1.5 m | bow low before her at an angle, the string hand free at her side | bow level beside her | the bow in the web of the hand, not clenched [K] | feet open or in line; draw in one movement to the jaw; at the release the string hand goes straight back; bow arm and string arm stay up in a T till the arrow is there [R8] | the bow lying flat like a tray; the bow dropped with the shot |
| **Gunner**, two pistols | right one up beside the shoulder, left one low: both loaded, both safe | the same, trunk forward | the wrist straight behind the barrel [K] | the leg behind stands back at about 45 degrees, front knee just unlocked, trunk a little forward [R10]; **level at the shot, the recoil lifts it afterwards**; both together; one to the side; boot and shot | barrels at the sky while they fire |
| **Boomerang Knight**, two boomerangs | one ready beside the hip, the other low before her | elbows at her side | pinched at one end [R11] | cuts in the hand; thrown standing nearly upright, 20 to 30 degrees outwards, never flat [R11] | both behind her at the throw |
| **Rogue**, two daggers | light, upright, side on, one dagger ahead and one at the breast | arms low, points down and back | forward grip for reach; point down only for the hard stab from above [R12] | long stab with the whole side behind it; backhand; out of the cross to both sides; one, two; both fangs | creeping; blows from the elbow alone |
| **Vampire**, rapier 1.1 m and chalice | sword foot ahead, three quarters of the weight on the back leg [R6]; rapier low and forward; the cup before his breast | the cup stays level | under the guard | **lunge: arm first, then the hinge of the hips, then the back leg straightens** [R6]; a cut from above through to the left; turn; two cuts | a foot left hanging in the air; the cup poured out |
| **Ninja**, katana 1.09 m and nunchaku | see [`ninja_state.md`](ninja_state.md): long side-on stance, fists beside jaw and shoulder, blade level | trunk 30 to 40 degrees forward, head up, sword trailing low | two centimetres under the guard, the other hand at the end of the grip; nunchaku high on the stick [R13: sticks 30 cm, cord 7.6 cm] | cut, cut, turn, turn, finish; after the fight the blade whipped to the side and slid home over the shoulder [R13: draw, cut, shake off, sheathe] | the permanent crouch |

## How large the things are

Metres in the hand, measured in the game, beside what is usual.

| | Ours | In life | |
|---|---|---|---|
| Great sword | 1.55 | 1.40 and more, hilt 25 cm and more, 2 to 4 kg | [R3] |
| Sword, dragon sword | 1.05 | .90 to 1.05 | [K] |
| Katana | 1.09 | about 1.00 | [K] |
| Rapier | 1.10 | 1.05 to 1.25 | [K] |
| Mace, axe for one hand | .85 | axe haft .70 to .80; mace .60 to .75 | axe [R5], mace [K] |
| Spear | 2.10 | 1.80 to 2.50 | [K] |
| Lance | 2.50 | 2 to 3 | [R4] |
| Staff | 1.75 to 1.80 | English quarterstaff 2.10 to 2.75; a walking staff as long as its man | [R7], [K] |
| Bow | 1.50 | 1.50 to 1.90 | [K] |
| Dagger | .48 | .30 to .50 | [K] |
| Pistol | .58 | .35 to .50 | [K]; ours are larger so that one sees them |
| Boomerang | .78 | .30 to .75 | [K]; she fights with them too |

What is larger than life is so on purpose (15%, [gear](../style/gear.md)): from the game camera a true dagger is three pixels. What a weapon should look like was read as a rule of order: outline first, then the large forms, then wear where hands and foes touch it. [R14]

## Read
- **R1** thearma.org, essays on sword and buckler (MS I.33) and on stance and footwork.
- **R2** swordfight.uk, "Gripping the sword"; theartofarms.substack.com.
- **R3** Wikipedia, "Zweihänder" and "German school of fencing" (guards vom Tag, Ochs, Pflug, Alber).
- **R4** academieduello.com (spear: weapon, body, feet); tastesofhistory.co.uk (grips of the ancient spear; lance).
- **R5** hurstwic.org, Viking axes: sizes, hooking, thrust with the horn.
- **R6** myarmoury.com and davidbiggs.substack.com, rapier: stance and lunge.
- **R7** thearma.org, guide to Swetnam's staff; stoccata.org; Wikipedia, "Quarterstaff".
- **R8** archery360.com (2025), steps of the shot.
- **R9** gamedeveloper.com, twelve principles in games; mocaponline.com, timing of blows.
- **R10** the Weaver stance; **R11** boomerang makers on the throw; **R12** knife grips; **R13** iaido (draw, cut, chiburi, noto) and nunchaku: read the same day, their addresses were not written down.
- **R14** 80.lv, gamesartist.co.uk, breakdowns of game weapons.
- **Seen, not read**: *Diablo 4*, Barbarian play (youtube.com/watch?v=O8w1zrz7Sxo); *Ninja Gaiden 4*, moves of Ryu Hayabusa (`ninja_state.md`).

Looked at on 27 December: the eighteen weapons the heroes begin with, whole and from near by. Lengths, points of balance, guards and grips are as they are in life, outlines can be told apart as black shapes; none needs a new model.

## Not found, and so not claimed
How one walks with a kite shield and a mace; a lance used on foot; two axes at once; a club of man's height; how a lute player would fight; exact sizes of single museum pieces. For these the pictures decided. Blizzard has published no numbers for its animations.
