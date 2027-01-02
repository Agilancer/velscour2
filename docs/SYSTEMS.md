# The systems

How the big moving parts of the game work together, so that nobody builds one twice or breaks one by tuning another. Why they are as they are: [`RESEARCH.md`](RESEARCH.md).

## Numbers (`src/data/scale.js`)
Every number that grows with level comes from here, nothing grows by hand elsewhere. `usual(l)` is what a well-kept hero has at level l, `par(l)` what he deals; foes' life follows `par`, their bite follows `bite`,
armour counts against the *foe's* level (`guardOf`). So an ordinary fight lasts as long at 90 as at 9, and good gear is felt as being ahead of the curve.
Foes' life grows by `temper` on top, so that early fights are short and late ones are not. A champion has 5.8 times the life of its kind (3.3 when three come together; `MARKED`). Ordinary foes fall sooner than before (`toil`), champions and guardians stand as long as they did.

**Mana** (`MANA`): 5.5 % of the whole and 1.6 comes back each second; the first hit of a plain blow gives 6 % (the Barbarian 10 %), a kill 5 %, a champion 15 %, a guardian half.

**The dodge** (`DART` in `src/game/hero.js`): Shift, the button, or the left stick pressed in. 3.9 m in .26 s, the first .22 s nothing hurts him; two in hand, each back after 4 s. Auto uses it when a warning has less than .3 s left. Its motion: `src/anim/dodge.js`.
**How strong the people of a place are** (`baseOf` in `places.js`, since 30 December 2026): their own level, but never more than one under the hero (`UNDER`) nor more than one over (`OVER`); on a later Night what the Night adds is taken off first. While somebody walks, whoever has not come yet rises with the hero (`Game.rise`), the guardian last of all; whoever stands there already stays as he is. Not in a party, a lair or a trial. The map shows the level the hero would really meet. The road (`WAY`) goes land after land and in each by level, whatever the order of the lines in `places.js`. Check: `node tools/tests/road.mjs`.
Check: `node tools/tests/scale.mjs` (curves), `tools/tests/balance.js` / `bal.sh` (real play).

## Nights, traits and ambushes (`src/data/nights.js`, `src/game/laws.js`, `src/game/traits.js`, `src/live/arrivals.js`)
A place walked again is its next **Night**: foes a few levels up (`night()` in scale.js), more packs with a trait, more ambushes, and a guardian who has learnt something (`BOSS`: great blows that land twice from the third Night, a court, a floor that turns, a second life, fire). Nobody chooses modifiers and nothing is rolled for: the Laws that did that were taken out on 29 December 2026 because the owner does not want a roguelite.
**Traits**, from the first game: one pack in six at first, never more than half (`odds`), is *Hunting*, *Hulking*, *Hexfire*, *Phasing* or *Burrowing*. The name is said once, the pack is tinted, and each one is met differently. Not below level 4, not with champions.
**Ambushes**, from the first game: a stretch of the way where they come out of the ground. As many come as are announced: in a full place whole packs asleep out of sight step back for them, and where all sleep near by, those wake. A new trait or a new way of arriving: a line in the table and its work beside it.

## The Duel (`game.js` `duel()`)
Against a guardian: half as much again for whoever dares to stand within 2.3 m, and it **hardens** against a skill that lands again and again (fades in seconds), so a rotation beats one button. `DUEL` in scale.js evens out the classes.
Goal: 60 to 110 seconds at any level, on any Night, for all twenty.
Whoever dies carries a **Grudge**: for half a minute after getting up, more damage dealt and less taken, a step more for every further death in the same place (`fallen()`, `revive()`), so auto-play never stands before a wall.
Whoever is hurt (under four fifths) and has a skill that gives life back with what it strikes uses it first on Auto, and saves the mana for it while it comes round again (`choices()` in hero.js).
Those who fight from afar step out of what is drawn on the floor (`under()` knows lanes, wedges and rings), give ground when they are crowded, and get their breath back before the next pack (`escape`, `aside`, `wayOut` in hero.js). Why somebody dies: `node tools/tests/how.js`.

## The Horde
How many come at once follows `horde(l)`; foes of a pack spread, wait and take turns (`turn()` in game.js: three ordinary ones strike at a time, four round somebody who fights with a blade, one more from Night 7 on); many small ones are worth one big one in experience (`u.many`).

## The Vigil (`src/live/`)
What there is to do for somebody who only watches. Nothing is needed, nothing is lost by leaving it alone, whoever joins in gets a little more; the hero does a fair part by himself.
A small thing every ten or twenty seconds, a choice every minute, something odd now and then, never on the clock (`beat()` is never twice the same).
| | |
|---|---|
| Madness (`madness.js`, `horns.js`) | from the first game. It fills for as long as a hero fights (`FEEDS`); full, a button burns, and only a hand presses it. Then half a minute of being out of one's mind: every blow worth two, twice as fast on the legs, horns out of the skull, and one of twelve things that move in under them, always the same one for a class |
| Critters (`vermin.js`, `species.js`, `made.js`, `coats.js`) | 42 gilded, waxen, burning, bookish animals and things cross the picture, alone, in herds, and all at once when a guardian rises (`stampede`); a tap catches one; a book remembers and pays for good |
| Three deeds (`deeds.js`) | three small goals to a place, each paid the moment it is done. Nothing is staked, nothing is lost |
| The Treasure Imp, Velscour's dare (`happenings.js`) | an imp with a sack who runs, jeers and sheds gold until he is felled or gone; so many dead in 45 seconds, because Velscour says it cannot be done. Losing costs nothing |
| Souls, the last blow, the parry, the stopped heart, the one that got away (`fight.js`) | in the fight itself |
| Black candles, the cursed chest (`rites.js`) | things that stand and wait. A cursed chest calls three waves, then opens |
| The Unseen Hand (`hand.js`) | every 24 dead pay for one grab, three at most; press on an enemy, drag it through the others, let it fly. Heavy ones hang low, guardians are slapped. Left alone with three, it helps itself |
| Things that break (`wreck.js`, `lesson.js`) | a tap breaks a jar, a crate, a tombstone; a held finger sweeps through all of them; three in a row are a rampage and feed Madness. The first quiet moment in a land shows it, with a hand and a ring on a real jar, and the sweep right after it; on Auto the hero takes the few steps to where such things stand together and waits for the finger, unless a foe is near. Each half until it was done, three times at most; glints mark what breaks |
How often they ask is an option (often, seldom, never). Check: `node tools/tests/vigil.js`, `madness.js`, `critters.js`, `lesson.js`, `soon.js`.

## Quests (`src/quest/`, `src/data/quests/`)
Fourteen books, one a land and one for the main story *Let It Be Me*; how a quest is written down: [`QUESTS.md`](QUESTS.md). The save keeps `tales`: what is open and at which step, what is done and how one chose, flags, names on the tablecloth, letters, how many places have been finished since.
**Pay.** Gold: a third of what a visit to a place of that level costs, times the quest's `gold`. Learning: the smaller of 2,500 kills and a share of the whole level (a quarter below level 12, two fifths below 30, three fifths from there on), times its `xp`. The proud goal adds a quarter. A named thing comes from the same dice as the best a place gives, at the hero's level.
**How many at once.** By hand nine small ones on the road, any number in a town, and every one of the main story. **On Auto there is no limit** (the owner, 30 December 2026: "Make sure auto picks up every possible quest in town and in the world as they appear and complete them in order. Always complete side quests before main quests."): everybody who asks is heard, in towns and in the lands, and whoever appears later (a level, a flag, a guardian fallen) is seen within two seconds.
**What happens by itself:** waysides one or two in a place ([`WAYSIDES.md`](WAYSIDES.md)); a lord who walks one place further for every place finished ([`GRATEFUL.md`](GRATEFUL.md)); a lair is only entered when a quest sends one there ([`LAIRS.md`](LAIRS.md)).

## Auto (`src/game/auto.js`)
One hero, four minds: how they fight (`hero.js`), where they walk (`game.js` `errand`, `folk.js` `errand`), what they trade (`trade.js` `business`), and `auto.js`, which holds these together. The switch is `save.auto`; pressing it (`Mind.wake`) drops whatever the hand had begun and the hero sets about it at once.
**Where to next** (`bound`, one order for the town gate and the guardian's doors): 1. a side quest from the journal, the one taken first before the others; 2. an open place where somebody has a side quest to give (`asking`); 3. the first uncleared stop of the road, as long as a side quest waits behind it or for more guardians; 4. the main story; 5. the road. So **the main story waits until no side quest is left** (`held` in `ledger.js`), and most of it comes late. A visit that came to nothing rests for one clear, then two, up to ten, and forgets it at the next tally or step (`resting`). After three such visits running (`TRIES`) a side quest no longer holds up the story, and an offer is only taken in passing: nothing can jam the game. A step that happens by itself (a guardian falls whom the story wanted too) counts when it happens. By hand the promise the player follows comes first, and nobody is sent after offers. Home still takes priority for resupply.
**At the portal** Auto finishes local work before choosing a door, including visits that open the next step, delayed drops, and objectives that appear after a guardian falls. Whoever still asks here is heard before the doors open; one who cannot be reached is let go after two tries, and once the doors stand open nobody calls the hero back. Auto retries a blocked target once per visit. After the doors appear, a deferred target waits until the next visit. The hero needs a clear path to interact. Timed objectives and decreases in the remaining walking distance around walls both count as progress. Travel clears the previous target and its path. When the guardian is still loading, Auto waits in the arena and the game retries failed downloads with a delay of up to 30 seconds.
**In town** Auto handles spare gear according to the hero’s preference. When people want something, the bag is sold and the flasks are filled first (`must` in `trade.js`, never left out for want of room), then they are heard, and what can be done here is done; the other keepers follow. When nobody wants anything the street is walked in its own order. A visit with four to six promises takes three to seven minutes, most of it listening; without any, one minute. What has begun at a counter is finished before anything else calls, and a keeper who is wanted anyhow and stands within 4 m is dealt with in passing (`Town.beside`, with the captain last and purchases before upgrades). Whoever is wanted is loaded first (`Town.hurry`), and the hero waits up to three seconds for them. On the road the first asker stands at the gate and the others along the way, four at a time, and the next comes when one has been answered (a phone never draws nine of them at once). Of the purse three fifths may go on things at the counters and a little over half of the rest under the hammer, so that neither starves the other.
**What is worn** changes when the player chooses a piece or uses Equip Best, and **on Auto**, twice over. **Where it is picked up** (the owner, 30 December 2026: "Auto wears upgrades"): what makes the hero better by more than one part in a hundred goes on at once, the old piece goes into the bag, and the line about the find says `worn +12%` (`Hero.take`). **In a town** (the owner, the same day: "Hero sells, gears up and buys flasks before leaving"): on arrival or when the button is pressed, before anything is sold, and once more before leaving, for promises are paid in gear (`Town.outfit`, `Hero.wearBest`, the same rule as the button). A piece with **Keep this on** (its card in the bag; `held`, a lock on the doll) is never changed by Auto nor by Equip Best. When the bag is full, finds go into the chest and are marked (`over`); in the next town they come out again to be worn or sold (`unload`). When the chest is full too, the cheapest spare piece is broken down on the spot (`makeRoom`): never one that is locked, better than what is worn or of the highest rarities, and nothing at all for whoever keeps spare gear. Auto still spends skill and nail points and visits craftspeople. A hero can sell spare gear in town by default, keep it or break it down. The latter two choices do not count a predicted sale as income.
**The hand on the collar** (`Mind.shove`): six seconds on one spot without a reason, or 75 in which nothing at all came of anything: the goal is let go for a minute and thought over again; a second time within 25 s the hero is set down where the way goes on. It says so in the console (`auto: ...`), and the tests count it.
**What the line says** (`Mind.about`): the purpose, not the target. Common foes, jars and gold do not change it; "Fighting ..." is said only of a champion or the guardian, "Picking up what fell" only of a thing more than five metres off, and what goes on by the road has one line from its first word to its last. Every line stands three seconds, except where somebody would be told something untrue (listening, the player's own hand, the guardian, death).
**Dialogue** runs a little faster on Auto. The default answer to a quest offer comes after 7 seconds instead of 11. Holding a choice pauses the countdown. Switching apps clears any held pointers so a missed release cannot freeze the countdown. Check mixed logs with `node tools/tests/autoplay.mjs` for routing and `node tools/tests/active.js` for a browser journey. Check trading and the Auto button with `node tools/tests/alone.js`. To watch it run, use `node tools/review/auto.js <outdir>`.

## Equipment, storage and the Forge

A pickup fills the bag, then personal storage. Normal gear stays on the ground if neither has room. Direct gifts go into the hero’s saved reward queue when both are full and can be claimed from Chests. Each positive material stack takes one slot regardless of quantity. An existing stack accepts more even at capacity. Crafting spends only what the bag holds, and tests the final slot count before committing.

| Container | Initial slots | Slots per purchase | Maximum | First price in gold |
| --- | ---: | ---: | ---: | ---: |
| Bag | 40 | 8 | 120 | 350 |
| Personal chest | 24 | 12 | 144 | 500 |
| Shared chest | 24 | 12 | 168 | 900 |

Prices rise by a factor of 1.85 per purchase, rounded to ten. Personal storage lives on the hero and shared storage belongs to the local roster. Transfers and purchases are written in one save. Restoring a backup into a roster with shared contents preserves that roster’s chest. Guests in a LAN session play with temporary equipment and have no access to persistent chests.

**The craft is done in Herrington Hollow and nowhere else** (the owner, 2 January 2027). Tab *Craft* at two counters: Homunculus forges and enchants weapons, off-hands, rings and amulets, Stevie the Stronger the six pieces of armour (`CRAFTERS` in `src/ui/workshop.js`, `craftP` in `src/ui/shop.js`). The bag has no forge; the keepers of other towns do not offer it. Breaking gear down and the chests stay in the bag: they make room on the road.

The eight patterns in `src/game/forge.js` gain new effects at ranks 3, 6 and 10. Replacing a pattern costs the full recipe at its current rank. Forging a new piece costs twice the corresponding enchantment. Regular statistics stack and only the highest copy of each pattern fires. Wear both halves of a pair at rank 6 for an additional rule and at rank 10 for a second. The full character sheet lists active pairs.

Grave iron and witch silver come from salvage. The four champion materials and five guardian materials are awarded at confirmed death only, using the marks, locations and enemy types in `src/data/reagents.js`. The final Crown splinters require Omega. Higher levels and deeper Nights raise yields. A new Abyssal piece costs 2,000 grave iron, 640 witch silver, 280 of its champion material, 240 furnace hearts, 200 bridal frost and 160 Crown splinters.

Run `node tools/tests/forge.mjs` for the economy and save checks and `node tools/tests/workshop.js` for the touch flow.

## Herrington Hollow (`src/world/town.js`, `src/live/folk.js`, `src/data/hollow.js`, `src/ui/shop.js`)

The town, laid out by hand, about 70 m square, shut all round. Eleven keepers trade (buy, sell, raise, reroll, wounds, gambling and more), each with a panel; named folk walk their rounds, talk and mind the puddles. On auto the hero visits whoever has something for them,
about 45 to 60 seconds with three or four keepers and 67 with five, up to three minutes when a story of the town is lived through on the way, and leaves by the portal. Way in: the door "Home, to the Hollow" after a guardian. `tools/tests/town.js` floods the ground on many seeds to prove there is no gap in the wall.

## The tree of nails, relics, builds
`src/data/tree.js` (nodes and what they do), `tree_at.js` (where), `src/ui/godtree.js` (the picture: a dead god, pinned), `src/data/relics.js` (60 relics that change how a skill works), `src/data/builds.js` (80 builds, four per class,
each with the way through the tree, the skills and the gear that make it). Auto-play spends points along the chosen build. Check: `tools/tests/tree.mjs`, `builds.mjs`.

## What a skill can be turned into (`src/data/mods.js`)

**Since 2 January 2027 every hero has one skill that can be turned three ways**: the plain blow, at level 3, 10 and 18 (`src/data/turns.js`, `src/game/turns.js`, test `tools/tests/turns.js`). The Paladin keeps his hammers' five. Every Legendary thing has a power now. At +10 (`HONED`) a power gives a quarter more; what it costs stays.

**Three loadouts** (`src/game/loadouts.js`): gear, skills, turns and nails, kept under I, II, III in the bag, changed in a town. Only references are kept: what was sold is named and left out.

One modification at a time, chosen on the skill's card, kept in `save.mods[skill]` (`''`: none on purpose). It costs nothing and opens by the hero's level. `tune()` in `src/game/sheet.js` lays it over the skill, so rank, nails, relics, echoes and guests in a party know it without being told. So far one skill has any: the Paladin's **Blessed Hammer**, which is a storm since 31 December (`chant` in its mods; `src/game/hammers.js`): no wait, next to no mana, three small hammers a throw, about 2.3 throws a second, never more than 42 in the air. A foe is struck by one throw every .45 s at most.

| Modification | Level | What it does | Lives |
|---|---|---|---|
| Burnt Offering | 3 | the floor burns where hammers pass; however many patches a foe stands in, he burns once | 2.6 s, 24 patches at most |
| Called Home | 6 | lightning runs from a hammer into the Paladin, every .13 s, and hurts all in its way | the usual one until somebody chooses |
| Cold Iron | 10 | slows, freezes 12 hits in 100, bursts at the end | |
| One Great Sorrow | 14 | one great hammer in place of three, and a blow round each hit | |
| Walking Bells | 18 | the hammers go where he goes, closer and longer, a little softer | |

On Auto he throws three times at least between any two other skills and walks into the middle of them. Held down (finger, controller, number key) it goes on by itself. "Choose for me" always gives a `chant` a place. A second skill gets its own by a line in `MODS` and whatever its look and its rule make of `k.mod`. Test: `tools/tests/hammers.js`.

## Bodies (`src/anim/`)
`heroes.js` puts a hero together: COMMON < style < school < **OWN** (`own/<class>.js`: what this class does that nobody else does; add there first).
`rig.js` does what no clip needs to know: feet stay, cloth hangs, both hands stay on a great sword (`hold`), the palm turns up under what hovers (`offer`), a haft does not cross the face (`clearFace`), the dead sink until the floor holds them (`falling`, `limp`).
`body.js` lets dead hands go (`letGo`, `tumble`). A clip called `die*` needs an event `'fall'`: that is when the weight comes down.
