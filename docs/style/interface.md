# The interface

**The rule in a line:** iron, bone and old gold on near-black, sculpted under one light; the picture is the game, and every choice explains itself.

## Tokens (use the names, not the numbers)

`:root` in `css/game.css`:

| Name | Value | For |
|---|---|---|
| `--ink` | `#efe0c4` | text |
| `--dim` | `#ab967c` | what matters less, on near-black only; on an iron plate `#cdb893` |
| `--gold` | `#d9a441` | names, chosen things, money |
| `--bone` | `#ffe9b8` | titles, focus ring |
| `--edge` | `#5a3d22` | thin lines |
| `--deep` | `#0a0605` | ground |
| `--c` | the class's colour | a face, a gauge, one light; never a whole panel |
| `--u` | 46 to 72 px | the one measure all controls grow from |
| `--sl --sr --st --sb` | the phone's safe edges | added to every distance from a border |
| better, worse | `#8fdc8a`, `#ef8474` | in comparisons only |

Blood red is the only loud colour and means *yes* or *danger*. Rarity colours: [`gear.md`](gear.md).

## Type

| Face | For | Sizes |
|---|---|---|
| `Grenze Gotisch` (blackletter) | the name of the game, places, the dead | 28 to 64 px |
| `Cinzel` 700 | names, labels, buttons, numbers | 14.5 to 22 px |
| `Alegreya Sans` | everything one reads | 15 to 17 px |

Nothing one reads under 13 px; a number in a badge or on the map may have 11 or 12. No letter-spaced capitals, no small label over a heading. Lines of 45 to 70 letters. Numbers through `short()`.

## The pieces

`assets/ui/frame/*.webp`, rendered from real geometry (`tools/ui/frames.py`), all under the same lamps:
`orb_life` horned skull and ribs · `orb_mana` a stone saint with wings · `ult` ring of nails · `mini` the map's ring · `seal` every round button · `slot` every skill and worn thing · `panel` · `card` · `btn` red: does it · `chip` dark: also possible · `rule` the skull ornament under a title · `boss` · `rail` a trough for what fills up or slides · `nub` the nail in it · `cell` a place in the bag · `tag` · `eye`, `eye_ball` Velscour's own eye in twelve steps from shut to torn open (`tools/ui/eye.py`) a blessing · `link` the chain between two things that belong together · `place` the seal of a place on the map.
**Frame and ground fit:** the ground ends in the middle of the rail. So the border is half as wide as the drawn frame (`border: 5px` with `border-image-width: 10px`) and the ground is `padding-box`; only a panel that fills the screen may have `border-box`.
A new control uses one of these. If it truly needs another, add it to `frames.py` with the same materials, run `pack.py`, and look at it at a fifth of its size.

## Where things are

| | Portrait 390x844 | Landscape 844x390, desktop 1280x720 |
|---|---|---|
| Life, mana | bottom left, bottom right | the two ends of the bottom row |
| Skills | two rows of three between them | three, the great one, three |
| The great skill | above them, in the middle | in the middle of the row |
| Flask, Auto | over the orbs | left and right of the row |
| Map | top right; under it two buttons on a phone: the bag and the menu, in whose drawer the rest lies | top right, on a desktop four buttons in a row beside it, two under it; a phone lying down has the same two |
| Dodge | near the striking thumb; beside the flask when nobody uses sticks | the same |
| In the town | four buttons: sell, smith, stash, onward | the same |
| Hero | top left: face, name, two gauges | the same |
| Guardian's bar | top middle | the same |
| Loot, notices | left edge, three at most | the same |
| A choice that waits | lower third, over the nail of the great skill (which reaches .27 u beyond its box), goes by itself; the picture moves up while it stands there, sets off softly, and stays there 700 ms after the answer in case another question follows | the same |

**What Auto is about** stands in one line under the hero's gauges (`.aim`, `hud.aim()`): "Auto" in gold, then four words at most ("Selling 11 things", "To Dinah Crane", "Keeping a promise"). It says the purpose, not the target, and stands three seconds at least: what changes every two seconds in the corner of the eye is a flicker and not a sentence. Auto off: the line is gone. The promise it is keeping hangs on a nail directly under it (bone; gold for the long story), its count in gold. Whatever comes and goes below, the name above it does not move by a pixel: in `.tl` only the second column gives way. With the phone on its side the streak of kills stands at the right under the buttons. `tools/review/ui.js only=long` measures it with the longest name and the longest promise there are.

**The middle third of the picture is always free.** Words over the picture never lie on each other. A call ("The Ruined Temple") stands in the upper quarter and is gone in 3 s.
The left thumb rests on the walking stick, the right one on the striking stick: nothing else to press there. Upright each stands on its orb, with flask and Auto between them beside the great skill; lying down they stand outside the orbs, with flask and Auto over the first and the last skill. How they work: "Hands".
**A guardian comes, one voice at a time:** his name and bar at 0 s; his call at 1.2 s directly under the bar, never over his body (while he rises the picture stands him lower); the sentence about him when the call has gone; what he has learnt at 4.5 s; debts that he settles by coming, after 4 s.

## Velscour speaks

At every rise (`src/ui/velscour.js`, `css/velscour.css`). The order of a show, and it is the order that makes it: the crown falls, half as large again as it will be, and lands at .16 s · three pulls of the nails, the last one rips the sewn lids open · the torn eye stands there, large, for a fifth of a second · it goes to its place and knocks the plate with the level down · first part · **silence** · the turn, in the colour of the mood · only now what his face does about it · the lids slam, the words run down the glass, the crown is torn away. On phones this usually takes five to seven seconds, about four in the short form.

- **Place:** upright under the hero's block, left of the buttons; sideways between the hero's block and the buttons. Never over the hero's body, a gauge or a button (`tools/review/speaks.js` measures it). What is called out meanwhile stands under him, on his axis, and is gone when the words run.
- **Every one of the 1,500 lines stands in two rows** at 390x844 and 360x740, and in three at most at 390x664: a long line is set smaller, in three steps, before it may take another row (`lay`; `tools/tests/speaks.js` lays out all of them). Letters never under 17 px.
- **The page lays the words out, the canvas draws them.** So they wrap, scale and are read aloud like any text, and may still drip. A phone turned meanwhile lays them out again, and every letter keeps its moment.
- **One voice at a time:** he keeps silent while a guardian lives, over a question (and until the picture, which stands aside for one, has come back), an open panel, the dead, and for another call (three seconds at most), and says what he owes afterwards. A line cut short before it could be read comes again. While he speaks nobody asks or teaches (`vigil.hush`), and labels and numbers keep off his words (`lord.keep`).
- **Desktop** (at least 1100 × 640) gives the player 1.5 s more to read after the last letter, even when another level is waiting. The words grow to 41 px before the emphasis on the second line. Long lines still use the three fitting steps.
- **Short form:** within 45 s of his last word the edge of the picture stays light and he goes sooner. Several rises at once are answered one after another.
- **Off switch:** Settings, "When you rise": "He holds his tongue". Then the level is called out as before.
- **The level is the one fact of the moment:** nothing may stand beside the number that could be read as a figure. The run of blood goes over the plate to the right of it, measured from the letters.
- **The great I of `Grenze Gotisch` looks like a D.** `pen` draws it: a stem with a slanted cut above and below, in the room of the real one. The reader for the blind gets the true words.
- **No red ring or star on the floor for it:** red on the floor means run. The ring is pale, the crack dark.
- **Reduced motion:** eye and words fade in and out, nothing falls, trembles or melts.

## Questions

What asks looks different from what tells: bone letters on a dark ribbon that is joined to its cards. The card that will be taken if nobody answers says so, "Else this 7", and only this card has a clock. Cards take no press in their first .35 s. The clock stands still while a finger is down or the hero is dead. No question while a guardian rises, in the first 12 s of his fight, or while a call is up (`vigil.hush`). While a guardian lives nothing is taught that is not about him (`LESSONS` in `vigil.js`). The portal takes nobody through while the doors still ask (`game.choosing`). No choice without a picture: a sign of 40 px or more over the words (`signIcon`, `placeIcon`), and where there is no height for it, the picture lies under them at two fifths of its light (the doors on a phone held sideways). Under the title of the doors stands what the guardian left: "15 taken, the best: ...". What else was found meanwhile is told afterwards, one thing every .35 s, only the best two of many. On a desk 7, 8, 9 and 0 take the cards.

## Panels

- **The frame stands still, a box inside it (`.in`) scrolls.** `hud.flow()` gives the box `.more` and `.up`, and it fades where there is more. The fade begins where a line ends (`--cut`, `--cup`, measured from the lines themselves), never across one. What acts (footers, switches, the one red button) is pinned below it. Nothing is ever cut through by the iron.
- What cannot be done says why, and when it can: "The next comes at level 31", "First clear the Ruined Temple". A dead button without a word is a fault.
- **A desk** (from 1100 px wide and 640 high, `hud.desk`): type one step larger, what is folded away on a phone lies open, the chosen thing is shown large.
- A panel hides what is behind it (`#ui.reading`). Title in the middle over the ornament, gold left, close right, always at the same spot. Close with the button, with a tap outside, with Escape, with the browser's back.
- **Every choice says:** what it is · what it does, in numbers · what changes against now, line by line, green and red · what it costs. One red button that says exactly what will happen ("Wear it", never "OK").
- They come in 180 ms, `cubic-bezier(.2, .8, .2, 1)`, 10 px from below, and go in 100 ms. Ask `hud.what` whether one is open: a closed one keeps its contents while it goes.
- Upright, what one presses about the chosen thing stands in the foot on the right (*Learn it*, or why not), so that the card above is all words.
- The chosen one is light, not a line. A closed skill is dimmed to the same dusk whatever its picture (`skillDim`) and carries a small iron lock; it can still be recognised.
- Lists scroll, panels do not jump. What was open is open again.
- The bag and the hall of heroes: the next section.
- The map opens on the next place of the road. A nail: done. A gold ring: open. Dull iron and a lock: not yet. The hero's face stands where they are.

## The hero, looked at: the hall and the bag

The owner, 27 December 2026: "make a paper doll and view the player model when in the inventory/equip screen. Make it look like a Diablo style game and make it look nice ... Make it much more logical and do some research before updating it." And: "make sure the logo isn't going over the player model in portrait mode."

**One place for both.** Whoever is looked at is carried into the chamber (`src/world/chamber.js`): a round of dark stone, a red window, candles, two cloths and a groove in the class's colour. The light on a face is therefore always the same, whatever land is open, and nothing stands in the way. Leaving puts the hero back to the hair.
**The hero is measured, not guessed** (`src/core/measure.js`): head, hat, what is held, as the eye sees them. The screen says where they may stand (`#hall .window`, `.stand .window`) and the camera makes them as large as that allows. So no word, logo or button can lie on them; to give the hero more room, enlarge the window, never the hero.

**The title** uses the same Cinzel capitals as the sculpted letters, set in ivory on iron and red lacquer. Only New Game and Continue open a hall. A tap anywhere else turns the eye, sounds the squelch and gives the whole sculpture a push. The title owns its canvas until the fade ends.

**New Character** keeps the live hero between the twenty portraits and the class story. All four skill trees and the ultimate are drawn from the class data. On an upright phone Details takes the place of the portraits. A flick or the arrows change the hero. A slow drag turns them. Name Character opens the naming plate.

**Load Character** opens from Continue and lists local saves in order of last play. Show the selected hero in their gear with their level, map, location, gold, kills and save time when known. A user can switch halls, rename the selected hero, or return to the title. With no saves, offer New Game.

**Save identity** lives in `src/ui/roster.js`. The first Paladin keeps the original `heroes.paladin` key. Another gets `paladin.2`, and so on. `lastSlot` distinguishes them while `last` remains a class. Preview copies may be dressed or rotated without modifying the saved hero. Enter World must load the selected hero's world even when two heroes share a class and place.

**A long panel keeps its way out in sight** (`.v2foot` in `css/party.css`, 31 December 2026): the last buttons stand in a sticky foot, side by side, and what scrolls fades out behind them. On a phone on its side the code picture gets a column of its own and the list of players comes before the buttons. A badge that shares the top of a fight is checked with the longest name, a guardian and a message at once: `node tools/tests/badge.js`.

**A hero is named by whoever plays them** (`src/ui/naming.js`, `css/hall.css`, names in `src/data/names.js`; the owner, 28 December 2026: "Make sure the player gets to name their characters when they start a new character too."). "Name Character" opens a plate in the hall, the hero stays in sight beside or above it: a name is already written there, one of the class's own, so that one press is enough; a die gives another, no two of a class twice running; the red button says what happens ("Begin as Winifred Gotobed"). Two to eighteen letters; what cannot be written on a stone is left out while one types. The keyboard of a phone pushes the plate up (`visualViewport`, `--kb`), and it does not open by itself: only who wants to write gets it. The quill beside the name changes it later; name and quill are one row whatever the name is (`fit()` in `ui/gallery.js` sets it as much smaller as it needs). Upright the hero has the room of the words as well while the plate is open. The name stands in the hall, in the fight, in the bag and wherever somebody in a quest says it. An old save without a name goes by its class.

**The bag** (`src/ui/bag.js`, `css/bag.css`), and why it is so:

| What was read | What follows here |
|---|---|
| Blizzard's report on Diablo IV of February 2020: icons made from the real models, no things of different sizes, a border as a second sign of rarity, a large picture of the hero; late 2020: smaller icons, a hero that breathes | Photographs of our own models; one cell for everything; colour in the ground **and** in the rim; the living hero takes the largest part of the screen |
| Players on the DiabloFans forum: what is worn deserves larger pictures than what is carried | Worn things stand in larger frames; weapon and off-hand are two places high, upright, as in Diablo II |
| Guides to Diablo Immortal: two columns, the hero between them, the gems behind the thing they sit in | Left: helm, shoulders, gloves, weapon, legs. Right: amulet, chest, ring, off-hand, boots. From head to foot, beside the part of the body it is for |
| Reviews of Diablo IV: long cards with a second long card beside them, the reader compares by hand; players of other games: two panels that change places are jarring | **One** list: each line has its own difference at the right, green or red, and what would be lost is struck through at the end. Above it one sentence: "20% stronger than what you wear" |
| Writers on loot screens: show the difference, never let the player do sums | Three figures under the hero's feet (damage, life, armour) that already count the thing being looked at |
| Writers on touch: 44 to 48 px, 8 px between, what acts in the lower third, details as a sheet from below | The card slides over the bag, the hero stays in sight above it, the red button is under the thumb |

The pages themselves could not be opened from the machine this was written on; what is said here comes from the extracts a search gives: news.blizzard.com (article 23308274 and the reports of Icy Veins, Android Central and GamingBolt on it), diablofans.com (paper doll icons), wowhead.com and game8.co (Diablo Immortal), sportskeeda.com (item cards), strayspark.studio (loot comparison), smashingmagazine.com (thumbs and targets), en.wikipedia.org (Paper doll).

**What one touches, and what it does**
- A thing in the bag: the hero **puts it on at once**, to look at; nothing is changed until "Wear it". The same again, the cross, or a tap on the hero: off again.
- A place on the doll: what is worn there, and in one row everything in the bag for the same place.
- The hero: turned with a finger; the glass, two fingers or the wheel bring the face near.
- A green arrow on a place: the bag holds better for it. A number on a thing: by how much. A red dot: not looked at yet. A lock: never sold with the rest.
- **Equip Best** acts once on the bag. The button stays visible but dims when there is no upgrade. The two bulk actions skip upgrades, locked pieces and Mythic or better gear. A sale can be reversed for five seconds. Breaking down a list requires a second press beneath the exact yield and cannot be reversed.
- Each distinct material takes one gear slot. Tap a stack for its source, the three figures beneath the hero for the full sheet, **Chests** for storage and slot purchases. In a chest things lie as pictures with their level, materials as rows: a row moves a whole stack, its round button one. The craft is not here: it is at the counters of Homunculus and Stevie the Stronger.
- **On a short phone what one came to read has the room.** Up to 720 px high the held things take one place like the rest; up to 620 the doll stands in two columns on each side, and a shop takes the whole screen. Every choice of a menu is in sight without scrolling (eight patterns in two rows); only long lists scroll.
- On a desk the thing looked at has its own column between hero and bag, and a double click wears it.

## Touch, keys, eyes

Targets 44 px or more with 8 px between. Everything within reach of one thumb. Pinch, wheel, trackpad zoom. Keys on a computer shown on the control. Focus rings stay. `prefers-reduced-motion` obeyed, shake and flashes can be turned off. Never by colour alone: an icon, a word or a shape goes with it. Contrast of text 4.5 to 1.
Movement: things arrive in .15 to .25 s and leave in .1; nothing bounces, nothing blinks to be pressed. What is full flares once and then glows steadily. A counter that goes on counting stands still: set its animation back (`currentTime = 0`), do not begin it again.
Shadows under what moves inside (orbs, the small map) are a gradient behind them, not a `filter`: that would be drawn anew for every wave.

## Hands

Four hands play the same game, and the page always shows the one in use (`html[data-by]`): two thumbs, a finger that taps, a controller, mouse and keys. Whoever lets go gives the hero back to Auto; nobody has to choose first. State and open points: [`briefs/controls_state.md`](../briefs/controls_state.md).

- **Two sticks are the usual way on glass.** Bronze ring, four bone claws under iron clasps, a garnet at each quarter, a skull for walking, the hero's own blow for striking: rendered like the orbs, lit from the upper left. The knob follows without delay, never quite reaches the rim, and springs back in .16 s. An ember lights the side it is pushed to. Under a question they lose light and colour, never their body: the floor does not shine through iron.
- **While Auto plays there are no sticks to be seen.** A finger on either of them, or within 10 px of its rim, shows both in the same picture; 1.2 s after the last one is let go they fade. With Auto off they stay.
- **Only the stick and that narrow ring feel a thumb** (`RING` in `hands.js`). Everywhere else a finger taps and sweeps, and Auto goes on under it: critters, jars, foes. From there the stick's middle comes to the thumb and goes along when it wanders. A short tap on it is still a tap; a critter over the unseen strike is had without a blow. When it is let go it fades home; it never slides across the picture.
- **A blow goes where the thumb points, the first one too.** A push waits up to 90 ms for its direction, and a blow that has begun without one still turns to the thumb until it falls (`late` in `src/game/hero.js`); nothing is made slower for it. A beam pointed at nobody stays where it is pointed. A short press is one blow at the nearest; a held one goes on. Auto takes the hero back .35 s after the last hand left him, never in the middle of a turn of the thumb.
- **Nobody stands behind their own controls.** With the phone upright and sticks on the glass the hero is lifted above them (`raised`).
- **A finger that taps sees that it was heard:** a ring on the floor where he is to go, and there he goes, not to where the picture has slid under the finger by then; a line round the enemy he is to fight. A card is taken when the finger lifts; a finger that slides off it takes nothing.
- **The skills lie below.** Round the right thumb only by choice and only with the phone on its side: strike in the corner, the four quick skills in a ring about it, the slow two and the great one in a second. Measured in one unit, so that a tablet gets the same hand larger. Life and mana then stand together in the middle with Auto between them. The left stick lies as low as the right one, on a tablet too. Upright they go back below by themselves.
- **What stands under a thumb moves away**, and only that: loot over the stick, the orders of a siege to the left edge, the two buttons under the map beside it.
- **Dodge:** its own button by the right thumb, Shift, or the left stick pressed in (held longer it zooms, as before). The button shows how many of the two are left.
- **A controller:** no sticks on the glass, and on every thing the button that presses it, drawn as it looks on the one that is held (letters for Xbox and Nintendo, signs for PlayStation). Of the cross only the arm that works is lit. In a panel X stands on the one red button and presses it from anywhere; on Nintendo's the right button says yes there and the lower one goes back. Keys and buttons never stand on a thing together. A hint never says "tap" to somebody who has nothing to tap on (`SAID`).
- **In a panel a golden ring** goes from thing to thing, the nearest in that direction first. Every thing that can be pressed must be reachable (`hands.js part=reach`).

## The veil

- **While Auto plays and nobody touches the glass, the picture is all there is.** Out in .8 s, back in .14 s. The touch that brings it back never walks, steers or presses what was hidden; only what one catches in the world answers it.
- **Never veiled:** a question with a clock, what somebody says, the dead, an open panel, the rings of a blow that can be turned.
- **The lock is the one loud thing:** 32 px of iron on the shoulder of Auto (never over another button: `place` looks for the free side), 40 px of blood in the lower right corner when shut. Shut, it does not stir; a tap that nothing answers makes it flare.
- **What breaks can have a gold line** (Settings, Outlines; off until it is wanted, like every outline), and a thumb may miss: 42 px from the edge of a thing, 62 from a critter. A mouse gets 24.
- **The lower edge belongs to the picture.** Nothing paints the safe edge. The controls keep `--foot` (.4 of it) from the glass, panels all of it; what lies on the very edge ends before the round corners.

## Icons

Things and faces are photographs of the real models (`tools/review/icons.js`, `tools/ui/faces.js`), lit from the upper left on the dark ground. **A thing shown larger than 96 px is photographed for it** (`src/ui/photo.js`, 320 px, one at a time, kept; look with `tools/review/photos.js`): a small picture blown up is mush beside sharp iron. Skills are the first game's painted icons; where one is missing, paint it in the same manner, never a letter, never an emoji. Line icons (menu) 1.7 px round strokes from `src/ui/icons.js`.

## Right and wrong

| Right | Wrong |
|---|---|
| Thick iron one can see at a fifth of its size | Boxes with thin gold lines on black |
| "Drains all who stand near" | "Applies a lifesteal aura debuff" |
| A gauge named by what it is (*Halo*) | A bar without a name; a raw key such as `dot` |
| One thing asks at a time | Three cards, a banner and a tooltip at once |
| "Sell 14 for 3,210 gold", and 5 s to take it back | "Sell the rest" |

## Checks

```bash
for s in 390x844 390x664 844x390 1280x720; do node tools/review/ui.js /tmp/ui_$s size=$s; done     # every screen; tools/ui/sheet.py lays them side by side
node tools/tests/style.mjs                                                                 # colours, faces, small type, words
```

`ui.js` also measures: words and buttons that lie on each other, are cut, stand on the iron or off the screen, or are too small or too close for a thumb, and words the drawn iron runs through (the nail of the great skill, the horns of the orbs: their pictures are asked, not their boxes). Besides the fourteen screens it takes `stagger`, `broken` and `row`; `hands=tap|thumbs|pad|pad.ps|pad.ni` shows them to another hand, `notch=1` on a phone with a notch. `menus.js` opens what it does not: chests, breaking down, the craft, every shop, on five phones in seconds. It must say 0; what is so on purpose stands in its list `MEANT`, with the reason.

## Checklist

- [ ] All four sizes looked at, with the longest name and the largest number
- [ ] Nothing under a notch, a thumb, or another word
- [ ] What happens at zero, at full, at level 100, with an empty bag
- [ ] Everything can be undone or says that it cannot
- [ ] In a fight one can still see the fight
