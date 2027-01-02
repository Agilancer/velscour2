# Round 16, Wizard: the technical art lead

### wizard: 8.2 APPROVE
Works: white mane, map cape, blue book on one side and the blue star of the staff on the other read at once from the game's camera, front and back; the book lies on the open palm, the robe follows squat, leap and run without a tear, and every deed is the same at 30, 60 and 120 pictures a second.

1. [should] 09 | die2 @ .76 to the end: the torn flap over his right thigh stands up beside the hand with its pitch black inside outwards, and comes to rest folded over as a black clump of some 30 cm on a grey-blue robe; seen from above, and so from the game's camera -> lay the chain of that flap down along the thigh as the body lands, or light the inside of the cloth like the outside at about a third.
2. [should] 01, 03, 04 | wake @ .45: he leans on the left hand with the book still fixed to it; the book lies between wrist and floor at boot height, and the weight of the man seems to go through it -> let the knuckles carry and turn the book up the forearm by about 30 degrees, or let it lie on the floor until .75 and take it up then.
3. [should] fetch @ .13-.15: the left hand turns 51 and then 36 degrees in two pictures at 60 a second, while the forearm moves only 8 in each. It happens behind his hip, and the Paladin (48) and the Barbarian (42) do the same, so nobody will see it in play -> give the key at .12 the turn of the key at .19 by half, or take the book up from .09 on.
4. [should] Ice Armor @ .07: the book hand turns 25 degrees in one picture (9 before, 10 after); the forearm swings 32 in the same picture, so it reads as part of the fling and not as a flick of the wrist -> spread the first key of the left arm over .05 s more.
5. [should] 01 | die @ .72: the right hand is already open and beside the haft while the staff still stands aslant on its own -> let it go .05 s later, or let it begin to fall with the hand.

## The questions
- **Does `elbow` in swivel() change anything for a hero who does not say it?** No. Without the field the limit is 1.25, the same number as before, and nothing else in the function was touched. Only twelve of the Wizard's deeds have the field; no other hero's file does. Found by reading and searching, not by filming the others again. Note for whoever uses it next: `elbow: { L: 0 }` counts as not said and gives 1.25.
- **Does the elbow jump where such a deed begins or ends?** No. The limit itself changes in one picture, but what is done with it (`C.sw`) goes after it at no more than 9 radians a second. Measured on all twelve deeds from the first picture to .7 s after the end: the elbow never moves more than 1.7 cm further than the hand in one picture at 60 a second, 2.9 at 30 and 1.2 at 120. With the field taken out the largest at 60 is 1.9, so it is no worse for it, and the hand turns less or as much in all but one (Ice Armor, 26 against 25).
- **And when a blow cuts such a deed short?** At .35 s the elbow goes 7 to 18 cm in one picture, but the hand goes with it (1.3 cm difference at most); in the four I tried again without the field it was the same (Meteor 18.1 and 18.0). That is the quick change into being struck, not swivel().
- **The same at 30, 60 and 120?** Yes: `rates` 62 deeds, `carried` free. The largest turns of the hand halve from 30 to 60 and again to 120, as they should.
- **Ice Armor at .08?** Seen and measured, point 4. Not a reason to send him back.
- **Cloth:** no tear and no spike in leap, pray, wake, slam, dash and run; the one fault is point 1. **Hands:** the haft lies across a closed fist, the palm is whole near and far. **As phones draw him:** the far body keeps its outline, its belt and its rags; the folds of the cape turn into flat plates, which the paint hides.
- **great:** the staff is raised on purpose; from the front it is his clearest picture. I do not count the red test against him. Nor Teleport's gliding boots.

## What I ran and what I did not
- Opened whole: every sheet k_ and f_, all twelve b_ films, clay and hands near and far. Crops of die, die2, leap, pray, wake, Ice Armor, swing4, Chain Lightning, guard2, Combustion, slam, fetch and the sidestep.
- Green: rates, carried, flesh, inside, hops, landed, stowed, hafts, human, shiver, clash, whips, elbows, wrists, limp, jerk, glide, bites, twins. Red and known: `arrives` (great), `glide skills=1` (Teleport 167 cm).
- Not done: `paint.py` does not run on this machine, so no numbers for paint and triangles. I have not seen him in the running game, with his effects, on a phone or in other suits of armour. Other heroes were not filmed again for swivel().

## Across all of them
One hero only. What he shares with the Paladin and the Barbarian: in the fetch a hand turns 40 to 70 degrees in one picture at the moment it takes hold.
