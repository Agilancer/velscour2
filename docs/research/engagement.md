# An action RPG that plays itself: what makes it worth watching and dipping into

## Read this first: how far this was verified

**No page was opened or read in full. No video was watched and no transcript was read.** Page fetching failed for every host tried (par.nsf.gov, eprints.whiterose.ac.uk, arxiv.org, ar5iv.arxiv.org, utupub.fi, jeffhuang.com: the host names did not resolve, which this session reports for hosts outside its allowed network). Web search worked, so everything below comes from **search-result summaries** (abstract level, sometimes second-hand). The brief's "read 20 sources" is therefore **not met**. To do it properly, those hosts need to be allowed in the session's network settings.

Tags used:
- **[S]** seen in a search summary, with link. Good for direction; check before quoting a number.
- **[M]** from my memory. Not checked.
- **[I]** my own inference or design proposal. Not evidence.

## 1. What keeps people watching or idling, and what stops them

### What the research says

| Finding | Strength | What to do with it |
|---|---|---|
| Idle games balance rules that send the player away with rules that reward return; the study analysed 66 idle games and places them on a spectrum from clicker to zero-player [S][(Alharthi et al., CHI 2018)](https://par.nsf.gov/servlets/purl/10061230) | Peer-reviewed, taxonomy, not a test of effect | Choose where you sit on the spectrum per mode, on purpose [I] |
| N=1972 Neko Atsume players engaged in four ways (time played, checking frequency, direct and social-media sociability), which existing engagement models fit poorly [S][(Cutting, Gundry & Cairns, IJHCS)](https://ray.yorksj.ac.uk/id/eprint/7953/1/BusyDoingNothingWhatDoPlayersDoInIdleGames.pdf) | Peer-reviewed survey | Measure check-ins, not only minutes [I] |
| Closer contests with more outcome uncertainty were enjoyed more than comfortable wins, mediated by suspense; players picked suspenseful games over ones that made them feel more competent [S][(Abuhamdeh et al., 2015)](https://scholar.usuhs.edu/en/publications/enjoying-the-possibility-of-defeat-outcome-uncertainty-suspense-a/). Press coverage gives 69% choosing to replay the narrow win [S][(digest)](https://www.bps.org.uk/research-digest/why-risk-losing-more-fun-easy-win) | Peer-reviewed experiments | An auto-battle that is never in doubt is the worst thing to watch [I] |
| Suspense = variance of what you will believe next; surprise = how far belief just moved. Suspense-optimal paths have twists that grow larger and rarer as time passes, with uncertainty running down [S][(Ely, Frankel & Kamenica, JPE)](https://pdfs.semanticscholar.org/827b/8d5f516a8631cfa9c7ea3d1f5507a3c566f9.pdf) | Theory, not games | Back-load the big swings in a floor: small early, huge at the boss [I] |
| Seven kinds of engaging uncertainty from three sources: game (content, configuration), player (decision, interaction, adaptation), outcome (result, opponent); tied mainly to curiosity and competence [S][(Kumari, Deterding & Freeman, CHI PLAY 2019)](https://eprints.whiterose.ac.uk/149801/1/fp1369_kumariA.pdf) | Peer-reviewed interviews, casual games | Auto-play removes "interaction" uncertainty, so feed the other six harder [I] |
| Costikyan lists eleven sources, including hidden information, anticipation, solver's and analytic complexity [S][(secondary)](https://pressto.amu.edu.pl/index.php/hl/article/download/26607/24221/55283) | Design theory | A checklist for new mechanics |
| Spectator suspense comes from information asymmetry (one side knows what the other does not); over 100 spectator accounts gave nine personas; a spoiler collapses suspense too early [S][(Cheung & Huang, CHI 2011)](https://dl.acm.org/doi/pdf/10.1145/1978942.1979053) | Peer-reviewed, qualitative, StarCraft | Show the watcher a threat or prize the hero has not reached yet: a minimap skull, a sealed vault, a timer [I] |
| N=1097: tension release, social and affective motives go with hours watched; social motives best predict subscribing [S][(Sjöblom & Hamari, CHB)](https://utupub.fi/bitstream/handle/10024/171134/Why%20do%20people%20watch%20others%20play%20video%20games.pdf?sequence=1) | Peer-reviewed survey, live streams | Watching is partly unwinding: keep a calm register available [I] |
| Esports viewing is predicted by escapism, learning the game, novelty, athlete aggressiveness [S][(Hamari & Sjöblom, Internet Research)](https://www.doi.org/10.1108/INTR-04-2016-0085) | Peer-reviewed survey | Watching should teach the build [I] |
| Recalled challenge in casual games was strongly shaped by the peak and the ending; effects on fun and replay varied [S][(Gutwin et al., CHI 2016)](https://www.cs.mcgill.ca/~jeromew/data/COMP766/CHI2016/p5608-gutwin.pdf). The rule does not generalise to every episode [S][(2019 study)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6668632/) | Mixed | End each floor on a high: loot fountain, not a corridor [I] |
| Enjoyment model: concentration, challenge, skills, control, clear goals, feedback, immersion, social [S][(Sweetser & Wyeth, GameFlow)](https://ntnu.no/wiki/download/attachments/112986425/GameFlow.pdf?api=v2) | Peer-reviewed heuristic | Auto-play strips skills and control; goals and feedback must carry more [I] |

### Why they stop
- MOBA players most often report lack of time, other games and boredom [S][(survey)](https://www.researchgate.net/publication/309024678_The_Appeal_of_MOBA_Games_What_Makes_People_Start_Stay_and_Stop). I found no study isolating repetition or interruption as the cause of quitting.
- A near miss is not automatically good: in one experiment near misses in a cycling game produced more boredom and less excitement than a clear win [S][(Finserås et al.)](https://bora.uib.no/bora-xmlui/handle/1956/23601); a Candy Crush study found more urge to continue but also more frustration (Larche et al., as summarised there) [S].
- Too much feedback and too little both hurt (section 4).

### How often should something surprising happen?
**No study I found gives an interval.** Anyone quoting one is guessing. Anchors from shipped systems:
- Cookie Clicker: golden cookie 2–10 minutes after the last, visible 13 s, per an older wiki revision [S][(wiki)](https://cookieclicker.fandom.com/wiki/Golden_Cookie?oldid=6162). I recall 5–15 minutes in the current version [M].
- Left 4 Dead's director cycles build-up, sustain peak, relax; the build-up has a 15 s minimum default on the Valve wiki [S][(wiki)](https://developer.valvesoftware.com/wiki/DirectorOptions), deck: [(Booth, Valve)](https://cdn.fastly.steamstatic.com/apps/valve/2009/ai_systems_of_l4d_mike_booth.pdf).

**Proposed beat ladder to playtest [I]:**

| Every | Beat |
|---|---|
| 1–3 s | a kill with a physical result |
| 10–20 s | a readable spike: elite, big combo, chest, tappable runner |
| 45–90 s | a decision or an optional risk |
| 3–5 min | a set piece that could actually be lost |
| 15–30 min | a once-a-session oddity (goblin vault, rival hunter, impossible boss) |

Jitter every timer by ±40% so it cannot be predicted, and follow each peak with 15–30 s of quiet. Tension curve per floor: rise, fall, higher rise, fall, climax, reward. "One more": always show the next thing at 80–95% complete and the next floor's modifier before the exit [I].

## 2. Things to do during auto-play (72)

Game attribution and mechanics are **[M] unless a note below says otherwise**. "Why" and "stale after" are **[I] judgements**, not measurements. Stale: S = under an hour, M = some hours, L = tens of hours, XL = lasts. Thumb: Y one thumb in portrait, P possible but fiddly or precise, N needs two hands or long reading.

| # | Interaction (game) | How it works | Why fun | Stale | Thumb |
|---|---|---|---|---|---|
|1|Golden cookie (Cookie Clicker)|Tap a brief random object for a big buff|Lottery plus reflex|L|Y|
|2|Cursed variant (Cookie Clicker)|Same object, may hurt|Take it or not|L|Y|
|3|Click chain (Cookie Clicker)|Keep catching, value climbs, miss ends it|Greed|M|Y|
|4|Treasure goblin (Diablo III)|Runner sheds loot, escapes if not killed|Chase|XL|Y|
|5|Goblin vault (Diablo III)|Kill may open a bonus portal|Surprise on surprise|L|Y|
|6|Shrine / pylon (Diablo III)|Walk into a one-off strong buff|Power spike|L|Y|
|7|Hold the pylon (Diablo III)|Choose when to trigger it|Timing skill|L|Y|
|8|Bandit shrine (Diablo III)|Releases many goblins|Chaos jackpot|M|Y|
|9|Cursed chest (Diablo III)|Open, then survive a timed horde|Opt-in peak|M|Y|
|10|Massacre bonus (Diablo III)|Chain kills inside a window|Momentum|M|Y (watch)|
|11|Gamble vendor (Diablo II/III)|Buy an unidentified slot|Cheap suspense|L|Y|
|12|Identify (Diablo II)|Tap to reveal stats|Unwrapping|M|Y|
|13|Ritual altar (Path of Exile)|Kills bank points to buy rewards, defer options|Shopping with stakes|L|P|
|14|Delirium fog (PoE)|Risk and reward rise with distance|Push your luck|L|Y|
|15|Breach (PoE)|Expanding ring spawns a swarm|Burst|M|Y|
|16|Ultimatum (PoE)|Another round or cash out|Double or nothing|XL|Y|
|17|Expedition (PoE)|Place charges to choose what wakes|Self-made danger|L|P|
|18|Harvest crafting (PoE)|Kill creatures for chosen mod crafts|Build agency|L|N|
|19|Heist alarm (PoE)|Loot more, alarm rises, flee|Greed curve|M|Y|
|20|Orb crafting (PoE)|Spend currency to reroll an item|Slot pull|XL|P|
|21|Map modifiers (PoE)|Stack penalties for more loot|Authoring difficulty|XL|P|
|22|Atlas tree (PoE)|Shape which encounters appear|Ownership|XL|N|
|23|Pick 1 of 3 (Vampire Survivors)|Level-up choice|Fast, meaningful|XL|Y|
|24|Reroll / skip / banish (Vampire Survivors)|Edit the offer|Control of luck|L|Y|
|25|Chest roulette (Vampire Survivors)|Animated reveal of 1, 3 or 5 items|Anticipation|L|Y|
|26|Weapon evolution (Vampire Survivors)|Right pair transforms|Discovery|XL|Y|
|27|Vacuum pickup (Vampire Survivors)|Pulls all gems at once|Satisfying sweep|L|Y|
|28|Break light sources (Vampire Survivors)|Smash props for pickups|Small treats|M|Y|
|29|Place tiles (Loop Hero)|Build the road's monsters|You write the danger|XL|P|
|30|Retreat or loop again (Loop Hero)|Leave with loot or risk it|Push your luck|XL|Y|
|31|Tile adjacency (Loop Hero)|Neighbours combine|Puzzle, secrets|L|P|
|32|Bag tetris (Backpack Hero/Battles)|Placement changes effects|Spatial build|L|P|
|33|Watch your bag fight (Backpack Battles)|Async auto duel|Proof of design|L|Y|
|34|Shop freeze (Super Auto Pets)|Hold an offer for later|Planning|L|Y|
|35|Order the line (Super Auto Pets)|Drag to set trigger order|Combo authoring|L|Y|
|36|Traits (Teamfight Tactics)|Collect tags for thresholds|Near-complete pull|XL|P|
|37|Augment 1 of 3 (TFT)|Rule-bending perk|Run identity|L|Y|
|38|Bet on a bout (Final Fantasy arenas; Salty Bet)|Stake on an AI fight|Instant stakes|M|Y|
|39|Place a bounty flag (Majesty)|Pay to lure heroes|Indirect command|L|Y|
|40|Slap (Dungeon Keeper)|Hurts, speeds up|Cruel comedy|M|Y|
|41|Possess (Dungeon Keeper)|Take over one creature|Total switch|L|N|
|42|Drop a unit (Dungeon Keeper)|Pick up and move|God hand|L|Y|
|43|Aim an ultimate (AFK Arena)|Tap portrait when charged, or leave auto|Timing|L|Y|
|44|Fast reward (AFK Arena)|Claim 2 h of output at once|Daily treat|S|Y|
|45|Skill interrupt window (many auto-battlers) |Tap as boss telegraphs|Clutch moment|L|Y|
|46|Parry flash (Sekiro-style as optional tap)|Timing bonus, no penalty|Mastery|L|Y|
|47|Active reload (Gears of War)|Stop the marker in the zone|Rhythm|M|Y|
|48|Rhythm strikes (Crypt of the NecroDancer)|Act on the beat|Flow|M|P|
|49|Charge and release (Angry Birds-style aim)|Drag to lob a big spell|Spectacle you caused|L|Y|
|50|Draw a path or rune (Black & White)|Gesture casts|Physicality|M|P|
|51|Swipe the cards (Reigns)|Left or right dilemma|Fast story|M|Y|
|52|Boon choice (Hades)|Pick a god's perk|Character plus build|XL|Y|
|53|Pact of punishment (Hades)|Set own handicaps|Scaling pride|XL|P|
|54|Route map (Slay the Spire)|Pick the next node|Planned risk|XL|Y|
|55|Event dilemma (Slay the Spire)|Trade HP, gold, curse|Story gamble|M|Y|
|56|Pick a relic with a curse (Slay the Spire)|Power with a price|Tension|L|Y|
|57|Joker order and score tally (Balatro)|Reorder, watch multipliers count up|Number drama|XL|Y|
|58|Skip for a tag (Balatro)|Give up reward for a later one|Greed|L|Y|
|59|Feed a pet (Black & White; Tamagotchi)|Feeding shapes growth|Attachment|M|Y|
|60|Praise or punish (Black & White)|Train an AI's habits|Teaching the autopilot|L|Y|
|61|Gambits / tactics rules (Final Fantasy XII)|Write if-then orders|Program your hero|XL|N|
|62|Photograph (Pokémon Snap)|Frame a creature in motion|Collecting moments|L|Y|
|63|Photo mode (many)|Freeze and compose a kill|Share|L|P|
|64|Capture (Pokémon)|Throw at a weakened foe|Collection|XL|Y|
|65|Recruit a fallen foe (Shadow of Mordor nemesis)|Turn or spare a named enemy|Personal story|XL|Y|
|66|Nemesis returns (Shadow of Mordor)|Killer levels and taunts|Grudge|XL|Y (watch)|
|67|Catch falling drops (Fruit Ninja-style burst)|Swipe loot in slow time|Tactile|M|Y|
|68|Fishing interlude (many)|Wait, tap on bite|Calm contrast|M|Y|
|69|Sacrifice gear (Diablo III cube, PoE vendor recipes)|Destroy items for power|Spring clean|L|P|
|70|Name and dress the hero (many)|Cosmetics from drops|Ownership|L|P|
|71|Death recap (many)|Shows what killed you, suggests a fix|Turns loss into a plan|XL|Y|
|72|Audience vote (audience participation games)|Viewers steer the fight|Shared stakes|M|Y|

Checked in search: D3 pylons, shrines and bandit-shrine goblins [S][(Blizzard guide)](https://eu.diablo3.com/en/game/guide/gameplay/objects?logout); delirium distance risk and ultimatum rewards [S][(PoE wiki)](https://www.poewiki.net/wiki/Delirium); Majesty's flags [S][(wiki)](https://majesty2.fandom.com/wiki/Indirect_Control); Dungeon Keeper slap and possession [S][(wiki)](https://en.wikipedia.org/wiki/Dungeon_Keeper); Loop Hero's automatic hero, tiles and loop-counter pressure [S][(Game Developer postmortem)](https://www.gamedeveloper.com/design/postmortem-loop-hero); Vampire Survivors chest animations draw on the creator's gambling-industry work [S][(Portsmouth)](https://www.port.ac.uk/news-events-and-blogs/blogs/popular-culture/vampire-survivors-how-developers-used-gambling-psychology-to-create-a-bafta-winning-game); audience participation framing [S][(Seering et al.)](https://josephseering.github.io/papers/Seering_etal_2017_Audience_Participation_Games.pdf). One study found viewers' attitudes to interfering with streamers mixed and genre-dependent [S][(Streamer's Hell)](https://umtl.cs.uni-saarland.de/paper_preprints/Lessel-StreamersHell.pdf).

**Mixing them [I].** No single verb lasts alone. Rotate from families (catch, choose, gamble, aim, shape the route, raise the stakes, care, collect), never two from one family in a row, and never make more than one demand attention at once. Every prompt needs a sensible default that fires after about 8 s.

## 3. Rewarding active play without punishing idle

Real numbers:

| Game | Rule | Status |
|---|---|---|
| Melvor Idle | Away time simulated at full rate, capped 24 h (older sources say 18 h) | [S][(explainer)](https://tideward.app/offline-progression/) |
| Melvor Idle 2 | Offline same speed as active, per a site quoting the April 2025 FAQ | [S][(secondary)](https://melvoridle2.org/melvor-idle-2-offline-progression/) |
| Legends of Idleon | Base AFK gain 20%, raised by many small stacking bonuses (page is old) | [S][(wiki)](https://idleon.wiki/wiki/Game_Mechanics_AFK) |
| AFK Arena | Rewards stop at 12 h by default; VIP raises the cap; Fast Rewards give 2 h, first daily free | [S][(patch 1.30, old)](https://www.afk.global/afk-arena/patch-notes/1-30) |
| Realm Grinder | A community guide says active runs typically yield 100x–1000x more multiplier gain | [S][(Steam guide, dated)](https://steamcommunity.com/app/610080/discussions/0/6504942507062450677/) |
| Cookie Clicker | Active golden-cookie buffs (Frenzy x7 for 77 s; rare x777 click buff) dwarf idle | [M] |

The lesson [I]: a 20% AFK rate or 100x active edge makes idling feel like a mistake. For a single-player game with no money involved:

- **Watched auto-play = 100%** of the baseline. It is the main mode, not the fallback.
- **Skilled tapping = +15–30% total, hard cap.** Catch rate of 50% should give most of it.
- **Active rewards are different, not only more:** cosmetics, codex entries, rare-affix *chance to choose*, trophies.
- **Missed things come back:** a runner that escapes leaves a trail that raises the next one.
- **Away time: 75–100% of materials and XP, cap 12–24 h,** never decaying. Keep unique drops and boss kills for watched play, and say so up front.
- **Choices wait or default.** Store up to e.g. 5 unmade level-up picks; never lose one.
- **No streak that resets on a missed day.**

## 4. Game feel for a spectator

**Evidence.**
- A survey of 200+ sources splits game feel into physicality, amplification and support, polished by tuning, juicing and streamlining [S][(Pichlmair & Johansen)](https://arxiv.org/abs/2011.09201).
- N=3018, one action RPG, four juice levels: None and Extreme gave lower play time, experience, intrinsic motivation and performance than Medium and High [S][(Kao, Entertainment Computing 2020)](https://www.sciencedirect.com/science/article/pii/S1875952118300879). Short sessions, so long-run tolerance is unknown.
- Embellishments raised visual appeal in all games tested but affected things like competence only sometimes (studies of 40 and 32) [S][(Hicks et al., CHI PLAY 2019)](https://dl.acm.org/doi/10.1145/3311350.3347171).
- A juicy tile-matcher rated 3.74 vs 3.26, not significant [S][(Juul & Begy)](https://jesperjuul.net/text/juiciness.pdf).
- Amplification backfires when it hides which action caused what or blurs degrees of success [S][(Kao et al., CHI 2024)](https://people.csail.mit.edu/dkao/pdf/3613904.3642656.pdf).
- PoE 2 early-access players complain that deadly on-death effects vanish in the clutter [S][(forum, self-selected)](https://www.pathofexile.com/forum/view-thread/3638737).

I found **no study** on screen shake preference, slow motion, announcers or damage numbers for spectators. The numbers below are **[I]**:

- **Camera:** steady isometric by default. A punch-in of 10–15% only for elite or boss kills; never rotate on its own. Lead the hero's movement slightly; frame the biggest threat.
- **Slow motion:** 0.3–0.5 s, at 30–40% speed, at most once per 60 s, only for something that mattered (boss death, last-hit save, a huge multikill).
- **Hit stop:** a few frames on heavy hits only; none on damage-over-time or swarm hits.
- **Kill streaks and announcer:** call only new personal bests or large tiers; rising pitch, few words; one voice line per 20 s at most.
- **Damage numbers:** merge per target over 0.25 s; small grey for chip, large colour and shape for crits; cap about 20 on screen; a "biggest hit" callout; off option.
- **Highlights:** keep a short state log and offer a replay card after a floor: biggest hit, closest call (lowest HP survived), best drop. Offer it; never interrupt.
- **Readability order:** enemy danger telegraphs above everything, then hero, loot, enemies, own effects. Fade your own effects as their count rises. Reserve one colour and one shape for "this hurts you".
- **Teach by watching:** name the combo when it first fires and tint its damage numbers. This serves the "learn the game" motive above.

**Difficulty.** DDA aims to adjust challenge in play [S][(Hunicke & Chapman)](https://users.cs.northwestern.edu/~hunicke/pubs/Hamlet.pdf). Hidden adjustment of a timer raised reported immersion [S][(Denisova & Cairns, 2015)](https://openaccess.city.ac.uk/id/eprint/21352), and merely telling players a game adapts raised immersion whether or not it did [S][(2019 follow-up)](https://eprints.whiterose.ac.uk/139704). Use that honestly [I]: adjust *drama* (spawn timing, when the health globe appears) to keep fights close, leave the player's chosen difficulty, loot odds and damage maths alone, and say so in the settings.

## 5. Respecting the player

Zagal, Björk and Lewis define dark patterns as design that works against players' interests [S][(FDG 2013)](https://gup.ub.gu.se/file/101018); Deterding, Stenros and Montola argue the label is a poor ethical tool, so judge each case [S][(DiGRA 2020)](https://eprints.whiterose.ac.uk/156460/1/DiGRA_2020_paper_189.pdf).

**Diablo Immortal.** The backlash centred on paid Legendary Gems: a streamer spent over $4,000 without a 5-star gem [S][(GameRevolution)](https://www.gamerevolution.com/news/708086-diablo-immortal-pay-to-win-backlash); community estimates to max a character ran about $50,000–110,000, unverified by press [S][(PC Gamer)](https://www.pcgamer.com/diablo-immortal-microtransactions-have-sparked-a-brutal-backlash/). Its auto-navigation drew a separate complaint that it drained exploration [S][(one reviewer)](https://reviewsbysupersven.com/diablo-immortal/). A 2026 blog says an auto-battle farming feature limited to 24 h a week was added; I could not confirm it [S][(blog)](https://www.diabloz.net/2026/05/diablo-immortal-auto-battle-farming-feature.html).

| Avoid | Honest replacement [I] |
|---|---|
| Appointment timers, expiring chests | Caps that are generous and clearly shown |
| Daily streak that breaks | Cumulative "days played" rewards |
| Staged fake near misses | Real closeness from real odds; show the odds |
| Hidden or secretly changing drop rates | Published odds and bad-luck protection |
| Energy meters | Play as long as you like |
| Endless chain with no stopping point | A clear "good place to stop" summary |
| Nag notifications | Off by default; one "bags full" option |
| Grind that only autopilot can bear | Cut the grind; skip cleared content |
| Fear of missing out on events | Events that return |

Loot boxes and slot machines share variable-ratio reinforcement and reveals raise anticipatory arousal [S][(study)](https://link.springer.com/article/10.1007/s11469-019-00070-9). With no money this is far less harmful, but keep reveals short and skippable [I].

## 6. Accessibility

| Area | Rule |
|---|---|
| Flashing | No more than 3 flashes a second [S][(WCAG 2.3.1)](https://w3c.github.io/wcag21/understanding/three-flashes-or-below-threshold.html). Xbox treats faster flashes over about 20% of screen as failing, with a stricter rule for saturated red [S][(XAG 118)](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/118). This matters with spell spam and blood: test the worst-case build. |
| Motion | Let players reduce or disable shake, parallax, blur [S][(XAG)](https://docs.xbox.com/build/game-principles/accessibility/xbox-accessibility-guidelines). Honour the system's reduced-motion setting [I]. |
| Colour | Never carry essential information by colour alone [S][(Game Accessibility Guidelines)](https://gameaccessibilityguidelines.com/basic/). About 8% of men have a colour vision deficiency [M]. Rarity needs shape, sound, beam height. |
| Touch size | WCAG minimum 24×24 CSS px [S][(WCAG 2.2)](https://www.w3.org/TR/WCAG22/); Xbox asks 15×15 mm on phones and adjustable layout [S][(XAG 107)](https://devdocs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-107-input). Moving targets should be bigger: 60 px or more [I]. |
| One hand | In Hoober's observations 49% held the phone one-handed (general phone use, 2013) [S][(UXmatters)](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php). Put controls low, mirror for left hand [I]. |
| Time pressure | Offer game speed control [S][(GAG)](https://gameaccessibilityguidelines.com/basic/); add "auto-catch" at a small cost and longer prompt timers [I]. |
| Sound, text | Captions for announcer and warnings; scalable numbers [I]. |

## Twenty rules for a game worth watching [all I, built on the above]

1. Keep the outcome in doubt at peaks.
2. Small swings early, big swings late.
3. Follow every peak with quiet.
4. Vary beat timing.
5. Show the threat or prize before the hero reaches it.
6. Reveal slowly enough to hope, fast enough to skip.
7. One demand on the player at a time.
8. Every prompt has a default.
9. Watched auto is full value.
10. Active play earns a capped edge and different things.
11. Offer optional risk often; make the price plain.
12. Let choices change what you see, not only numbers.
13. Enemy danger is always the most readable thing.
14. Scale effects to importance.
15. Name combos so watching teaches.
16. The autopilot shows its intent ("retreating: low health").
17. Losing explains itself and suggests a fix.
18. End floors on a high.
19. Offer a clean stopping point with the next hook visible.
20. Check flashing, motion, colour and thumb reach on the worst-case screen.

## Ten traps [I]

1. A fight that cannot be lost.
2. Losses the player could not see coming.
3. Maximum juice everywhere.
4. Screen full of own-spell effects hiding enemy attacks.
5. Pop-ups that stop the action.
6. A tap chore that pays so well it cannot be ignored.
7. One event repeated until it is noise.
8. Numbers growing with no visible change.
9. An autopilot that looks stupid (stuck, walking past loot, wasting ultimates).
10. Borrowing gacha pressure in a game that sells nothing.

## Sources and what each was worth

All seen only as search summaries. "Sch." = scholarly.

| Source | Type | Worth |
|---|---|---|
|[Alharthi, Playing to Wait](https://par.nsf.gov/servlets/purl/10061230)|Sch.|High for vocabulary; no effect data|
|[Cutting et al., Neko Atsume](https://ray.yorksj.ac.uk/id/eprint/7953/1/BusyDoingNothingWhatDoPlayersDoInIdleGames.pdf)|Sch.|Medium; numbers not seen|
|[Pichlmair & Johansen](https://arxiv.org/abs/2011.09201)|Sch.|Framework|
|[Kao 2020](https://www.sciencedirect.com/science/article/pii/S1875952118300879)|Sch.|Very high|
|[Kao et al. 2024](https://people.csail.mit.edu/dkao/pdf/3613904.3642656.pdf)|Sch.|High|
|[Hicks et al.](https://dl.acm.org/doi/10.1145/3311350.3347171)|Sch.|Medium-high|
|[Juul & Begy](https://jesperjuul.net/text/juiciness.pdf)|Sch.|Low (null result)|
|[Abuhamdeh et al.](https://scholar.usuhs.edu/en/publications/enjoying-the-possibility-of-defeat-outcome-uncertainty-suspense-a/)|Sch.|Very high|
|[Ely et al.](https://pdfs.semanticscholar.org/827b/8d5f516a8631cfa9c7ea3d1f5507a3c566f9.pdf)|Sch.|High, theoretical|
|[Kumari et al.](https://eprints.whiterose.ac.uk/149801/1/fp1369_kumariA.pdf)|Sch.|High|
|[Cheung & Huang](https://dl.acm.org/doi/pdf/10.1145/1978942.1979053)|Sch.|High for spectating|
|[Sjöblom & Hamari](https://www.doi.org/10.1016/J.CHB.2016.10.019)|Sch.|Medium; live streams|
|[Hamari & Sjöblom esports](https://www.doi.org/10.1108/INTR-04-2016-0085)|Sch.|Medium|
|[Sweetser & Wyeth](https://ntnu.no/wiki/download/attachments/112986425/GameFlow.pdf?api=v2)|Sch.|Checklist|
|[Gutwin et al.](https://www.cs.mcgill.ca/~jeromew/data/COMP766/CHI2016/p5608-gutwin.pdf)|Sch.|Medium-high|
|[Finserås et al.](https://bora.uib.no/bora-xmlui/handle/1956/23601)|Sch.|Useful caution|
|[Hunicke & Chapman](https://users.cs.northwestern.edu/~hunicke/pubs/Hamlet.pdf)|Sch.|Background|
|[Denisova & Cairns](https://openaccess.city.ac.uk/id/eprint/21352)|Sch.|High for DDA honesty|
|[Zagal et al.](https://gup.ub.gu.se/file/101018)|Sch.|Framework|
|[Deterding et al.](https://eprints.whiterose.ac.uk/156460/1/DiGRA_2020_paper_189.pdf)|Sch.|Counterpoint|
|[Seering et al.](https://josephseering.github.io/papers/Seering_etal_2017_Audience_Participation_Games.pdf)|Sch.|Low for single player|
|[Loop Hero postmortem](https://www.gamedeveloper.com/design/postmortem-loop-hero)|Trade|Medium|
|[Windows Central Loop Hero interview](https://www.windowscentral.com/loop-hero-interview)|Press|Low; not used for claims|
|[Cookie Clicker wiki](https://cookieclicker.fandom.com/wiki/Golden_Cookie?oldid=6162)|Wiki|Timing anchor, may be old|
|[Idleon wiki](https://idleon.wiki/wiki/Game_Mechanics_AFK)|Wiki|Ratio anchor|
|[AFK Arena patch notes](https://www.afk.global/afk-arena/patch-notes/1-30)|Fan|Old numbers|
|[PC Gamer](https://www.pcgamer.com/diablo-immortal-microtransactions-have-sparked-a-brutal-backlash/), [GameRevolution](https://www.gamerevolution.com/news/708086-diablo-immortal-pay-to-win-backlash)|Press|Backlash facts|
|[PoE forum](https://www.pathofexile.com/forum/view-thread/3638737)|Forum|Anecdote on clutter|
|[WCAG](https://www.w3.org/TR/WCAG22/), [XAG](https://docs.xbox.com/build/game-principles/accessibility/xbox-accessibility-guidelines), [GAG](https://gameaccessibilityguidelines.com/basic/)|Standards|Very high|
|[Booth, L4D](https://cdn.fastly.steamstatic.com/apps/valve/2009/ai_systems_of_l4d_mike_booth.pdf)|Talk slides|Pacing model; timings not seen|

**Gaps.** Nothing usable found on: Halls of Torment design, Melvor design post-mortems, Nordic ARPG idle games, Path of Exile spectator research, autobattler agency research, or auto-play in MMORPGs as a studied variable. Backpack Battles, Super Auto Pets and Vampire Survivors rest mostly on [M]. Video search turned up titles only; none is used as evidence.
