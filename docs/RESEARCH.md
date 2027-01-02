# What the genre teaches, and what we do about it

Studied: Diablo III, Diablo IV, Diablo Immortal, Path of Exile, Path of Exile 2, and the scholarly work on game feel, suspense, idle games and watching.
**How weapons are swung, thrust, drawn and cast with, and how the makers of Diablo and Path of Exile make a figure read from above** (29 December 2026, forty-six sources asked for, thirty-seven read, with rules for every weapon in the game): [`research/weapons_in_motion.md`](research/weapons_in_motion.md).

**Who stands out from the floor** (2 January 2027, action RPGs first, pages read in full): [`research/readability.md`](research/readability.md).

The full notes with every source: [`research/combat.md`](research/combat.md) · [`research/builds.md`](research/builds.md) · [`research/engagement.md`](research/engagement.md).

**How far to trust it.** The notes rest on the summaries a web search returns. No page was read in full and no video was watched: this environment does not reach those
sites, and it cannot watch video. Directions are safe to build on. Check an exact number of another game before quoting it anywhere. Every rule below is **our decision**.

## Fights

| What they teach | What we do |
|---|---|
| Freeze on impact, sound that fits and a steady camera carry the weight of a hit; both no feedback and extreme feedback make a game worse | Freeze only the two who meet, never the whole crowd; big shakes are for finishers, champions and guardians. An effect never hides the hero (`thin()` and `uVeil` in the renderer) |
| A threat must be read from its outline alone | Outline test for every foe (`BESTIARY.md`); at most four marks on a champion, and each mark is one effect that can be seen |
| Path of Exile bundled hidden effects into one mark and had to take it out again | One mark, one effect. Marks have a kind (space, control, defence, denial, tempo), one of a kind on a foe, and some pairs are forbidden |
| Players hate what turns their build off (no resource, no healing, no range) | Nothing in the game switches a stat off. It may halve it, inside a circle that can be seen |
| Guardians are worth watching when the pose tells what is coming, the arena is wrecked at the end, and a phase changes how they look | Three phases; tells of .5 s and more, 2 s when the whole floor is meant; no death from full life except by a named ultimate; a second bar that breaks into 4 s of open flesh |
| Nobody publishes how long a foe should live | Ours: common 0.3 to 1 s, bruiser 2 to 4 s, champion 10 to 20 s, guardian 1 to 2 min. `scale.mjs` and `balance.js` hold them there up to the last Night |

## Builds

| What they teach | What we do |
|---|---|
| The great keystones are a rule change with a price: they forbid something, and so say what to build around | Nails and Stigmata of the Flayed God always take something away. Five Stigmata at most |
| Position is identity: anyone can reach anything, distance is the price | One tree, twenty places to begin, bridges between neighbours |
| Dead roads of +10 are hated; so is paying to change your mind | A road nail always gives something the class can use; undoing is free |
| "Huge, but an illusion of freedom" | 80 builds are played by a machine at level 60; the best may not be more than a few times faster than the worst |
| Diablo III's sets multiplied one skill by thousands and so ended choice | Two pieces: a new verb. Four: a converter. Six: a rule changed, within 15% of a good mixed outfit. Relics and suits speak the same language as the tree |
| Endless paragon is a treadmill; numbers nobody can read are noise | Every curve in one file (`src/data/scale.js`), short numbers everywhere, a level 25 rare beats a level 10 mythic |

## A game that plays itself

| What they teach | What we do |
|---|---|
| Close, uncertain fights are enjoyed more than safe ones, even by people who feel less able in them | A fight that is never in doubt is the worst thing to watch: foes live long enough to be seen, the hero drinks, the last stand is real |
| Suspense comes from what the watcher knows and the hero does not | Skulls on the map before the hero sees them, sealed things behind walls, a hunter with your old sword |
| Too rare is dull and too often is noise; no study gives an interval, whoever quotes one is guessing | Our ladder: a kill every 1 to 3 s · a spike every 10 to 20 s · a decision every 45 to 90 s · a set piece every 3 to 5 min · an oddity every 15 to 30 min. Every timer wanders by 40%, and quiet follows a peak |
| The peak and the end are what is remembered | An area ends on its guardian and a fountain of loot, never in a corridor |
| Idle games work when leaving and returning are both allowed | Just watching earns everything. Taking part earns 15 to 30% more, never a thing that cannot be had otherwise |
| Watching should teach | The hero tells what it is doing; hold a skill to see why it was chosen; the tree shows what a nail did in the last fight |

## How a body is posed

Twenty texts (Path of Exile's animators, Dota 2, League of Legends, Cooper, four papers of expressive motion, workshop articles, the old masters' contrapposto) were read on 26 December 2026 and tried on all twenty heroes: weight on one leg, hips against shoulders, one line from the foot to the head, the face up to a camera that looks down, the weapon beside the body and never in front of it. What we took from each, with links, numbers and what could not be read: [`style/posing.md`](style/posing.md).

## Quests, events, world bosses, great fights

Read in December 2026, every source linked in the notes: [`research/quests_d4.md`](research/quests_d4.md) · [`research/quests_poe2.md`](research/quests_poe2.md) · [`research/events_d4.md`](research/events_d4.md) · [`research/events_poe2.md`](research/events_poe2.md) · [`research/quest_writing.md`](research/quest_writing.md). Each ends with what to take and what to refuse.

| What was found | What we made of it |
|---|---|
| The side quests people still talk about are one person, one wish, one turn, one picture, five minutes | Every quest in [`QUESTS.md`](QUESTS.md) is built so, and no quest is only "kill ten" |
| In a busy fight players look at few of the subtitles, and pick out only what tells them what to do | 14 words a line at most; story is told when it is calm; in fights nine words over a head |
| About one quest in five begins with a thing, and luck alone makes people ask whether they missed it | Found things lie in a fixed land, and the book of promises says how many can be told today |
| A quest that ends in walking back to report is resented | The end comes where it happens; the letter finds the hero ([`STORY.md`](STORY.md)) |
| World bosses by the clock on the wall are met by nobody who plays in the evening | The Grateful walk one place further whenever the hero finishes one ([`GRATEFUL.md`](GRATEFUL.md)) |
| A boss that can be said in five words is praised; one that is only fast is forgotten | Every lair and every lord has its one idea written down before its model ([`LAIRS.md`](LAIRS.md)) |
| His voice as the clock is loved; two deadly things at once by chance are hated | The same words always come before the same blow, and only one great blow is in the air |
| When the whole floor burns, the shelter should be a thing in the story | A coach, a table, an egg, a body; never a white ring |
| Events that say "stand here for a minute" are left standing | Each of the waysides asks for something else, has two ends, and some come back later ([`WAYSIDES.md`](WAYSIDES.md)) |

## What we do not take

Energy, timers that wait for money, daily chores, loot nobody looks at, a wall that only another set opens, one-shots from off the screen, and glowing floors under everything.

## The strip at the foot of an iPhone (2 January 2027)

A page opened from the home screen with `viewport-fit=cover` and `black-translucent` gets a window as much too low as the clock's strip is high (956 of glass, 894 of window, on the owner's iPhone). No layer is drawn under the window, neither a fixed one nor one as high as `screen.height`.

- [LivingSparks10](https://github.com/LivingSparks10/ios-pwa-status-bar-gap): measured over 25 launches on one iPhone, iOS 18.2. Root at `100vh`: the window grows to the whole glass in 0.4 to 0.9 s, with a `resize`. Root at `100%` or `100dvh`, other viewport tags, another manifest, `scrollTo`: the strip stays. Turning the phone and back fills it too. The icon need not be added anew.
- [uchiyomi 544](https://github.com/AngeloSha/uchiyomi/issues/544): the same rule, with `!important`, confirmed by a player on an iPhone 16, iOS 27.3.1.
- Others cite the same WebKit fault (301108, 313800, 323403) and have not tried their cures on a phone. Reports from iOS 26 speak of a strip that nothing reaches; there only an opaque bar at the top is left.
