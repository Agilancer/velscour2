# Character building in Diablo III, IV, Immortal, PoE 1 and PoE 2: research for a shared giant tree (20 classes, 36 active skills each, 6-piece sets, legendaries, auto-play)

Research date: 25 December 2026.

## 0. How to read the evidence

- **[S + link]** = I read it in a **search-engine extract or summary of that page**, not the full page. Direct page fetching was blocked by this session's network (tried: www.poewiki.net, maxroll.gg), so **no page was read in full**. Treat exact numbers as "check before quoting".
- **[M]** = from my own memory of the games. Not checked here. Version drift is likely.
- **[D]** = my design recommendation or inference.
- **Videos:** I watched none. I read no full transcript; one search extract surfaced lines from a Game Maker's Toolkit subtitle file.
- To verify properly, allow these hosts in the session's network settings: www.poewiki.net, www.poe2wiki.net, poedb.tw, maxroll.gg.

---

## 1. Path of Exile 1's passive tree

### 1.1 Numbers

| Item | Value | Evidence |
|---|---|---|
| Size | Official page long said "1325 skills"; a current third-party guide says 2,831 nodes at 3.30 (likely counting cluster/ascendancy/mastery data) | [S [official](https://pathofexile.com/passive-skill-tree)], [S [rpgstash](https://www.rpgstash.com/blog/poe-passive-skill-tree-guide)] |
| Points at 100 | 123 = 99 from levels + up to 24 from quests (122 with one bandit choice) | [S [senseos](https://senseos.gg/guides/path-of-exile/passive-points-from-quests/)] |
| Ascendancy points | 8, separate | [S [senseos](https://senseos.gg/guides/path-of-exile/passive-points-from-quests/)] |
| Classes/starts | 7 classes, each a different start; Str, Dex, Int regions, hybrids between, Scion in the centre | [S [forum/guides](https://www.pathofexile.com/forum/view-thread/3153271)] |
| Jewel sockets | About 21 on the base tree | [M] |
| Keystones | Roughly 30–50 on the base tree, more via timeless and cluster jewels | [M] |

### 1.2 Anatomy

- **Small passives** are prerequisites; **notables** are the payoff at the end of a cluster; **keystones** change rules; **masteries** unlock from a cluster; **jewel sockets** hold jewels. [S [wiki extract](https://pathofexile.fandom.com/wiki/Passive_skill)]
- **Highways:** long chains of +10 Str/Dex/Int nodes joining regions. **Wheels:** ring-shaped clusters (life wheels, weapon wheels) entered at one side, with 1–3 notables. [M]
- **Masteries (patch 3.16):** clusters with a notable can carry one; allocating the first notable unlocks it; it costs 1 point; the option list is shared by cluster family and the same option can't be taken twice. [S [poedb](https://poedb.tw/Passive_mastery), [forum](https://www.pathofexile.com/forum/view-thread/3186774)] The rework answered clusters that offered the same thing with only location and size differing. [S [poewiki extract](https://www.poewiki.net/wiki/Passive_skill)]
- **Cluster jewels** grow the tree outward from outer sockets: Large 8–12 passives (up to 3 notables, 1–2 inner sockets), Medium 4–6 (up to 2 notables, 1 socket), Small 2–3 (up to 1 notable). Added nodes don't interact with radius jewels. [S [craftcalc](https://craftcalc.gg/poe-cluster-jewel), [maxroll](https://maxroll.gg/poe/resources/cluster-jewels-explained)]
- **Typical path cost [M, estimate]:** of ~120 points, a build often spends 25–40 purely travelling; a far keystone costs 5–12 points from the nearest route. Life builds traditionally spend 30+ on life/defence "tax".
- Why it works [D]: **position is identity**. Every class *can* reach everything, but distance prices it.

### 1.3 PoE 2's changes

- Over 1,500 skills. [S [poe2db](https://poe2db.tw/Dual-specialise)]
- **Weapon-set specialisation:** up to **24** weapon-set points from the campaign; they come out of your normal point total; the tree switches with the active weapon set; they can't be used on keystones or jewel sockets. [S [PoE2 wiki](https://www.poe2wiki.net/wiki/Passive_Skill_Points), [mobalytics](https://mobalytics.gg/poe-2/guides/dual-specialisation)]
- **Attribute nodes:** +5 Str/Dex/Int, chosen on allocation; one guide counts ~305 on the 1.0 tree and says they cost half to refund. [S [guide](https://cfnboost.com/blog/path-of-exile-2/guides/poe-2-passive-tree-guide)] This turns dead highways into a choice. [D]
- **Ascendancy:** two points per trial difficulty, max 8. [S [wiki/gamesradar](https://www.gamesradar.com/games/action-rpg/path-of-exile-2-ascendencies-ascendency-points)]
- **Life nodes and masteries removed** from the PoE2 tree. [S [mein-mmo](https://mein-mmo.de/en/path-of-exile-2-skill-tree-explained-how-the-system-works,1206309/)]
- **1.0 (December 2026):** tree rebuilt; reported 38 keystones; jewel radius −30%; most crit nodes moved off the tree; free full refund for existing characters. [S [allthings.how](https://allthings.how/path-of-exile-2-passive-skill-tree/), [conquestcapped](https://conquestcapped.com/guides/path-of-exile-2/passive-tree/)] (Guides disagree on the release day.)

### 1.4 What new players hate, and the fixes tried

| Complaint | Evidence | Fix tried |
|---|---|---|
| Respec cost makes experimenting feel punished (PoE2 early access: ~1.7k gold per node around level 50; ~80k for a clean slate; a Reddit complaint drew 3,600+ upvotes) | [S [forum](https://www.pathofexile.com/forum/view-thread/3603458), [Steam](https://steamcommunity.com/app/2694490/discussions/0/563661652036250307/)] | Costs lowered in 0.1.0e; free refunds on big patches; half-price attribute refunds [S [guide](https://www.gamebrief.net/blog/path-of-exile-2-respec-skill-tree-cost)] |
| "Huge but mostly illusion of freedom" | [S [Steam](https://steamcommunity.com/app/2694490/discussions/0/830448456536473009)] | Masteries (PoE1); attribute choice (PoE2) |
| Overwhelming at first sight | GGG's side: complexity and weighty choices are intentional, and hiding it risks a bait-and-switch [S [interview](https://www.fandom.com/articles/2050-interview-chris-wilson-on-path-of-exile-2s-origins)] | Search, path preview, external planners [M] |
| Life/defence node tax; boring travel | [M] | PoE2 removed life nodes |

### 1.5 Twenty-six keystones and the builds they made

PoE1 wording unless marked. Effects are paraphrased; verify before copying numbers. Build links are [M].

| # | Keystone | Effect | Builds it created | Ev. |
|---|---|---|---|---|
|1|Resolute Technique|Hits can't be evaded; never crit|Cheap "no-crit" melee|[S](http://www.vhpg.com/keystone-passive-skill/)|
|2|Chaos Inoculation|Max life is 1; immune to chaos damage|Pure energy-shield casters|[S](https://poedb.tw/Keystone)|
|3|Blood Magic|No mana; skills cost life|Life-cost casters, aura tricks|[S](https://allthings.how/path-of-exile-2-passive-skill-tree/)|
|4|Elemental Overload|40% more elemental damage if you crit in past 8 s; crits add no extra damage|Trigger casters, totems|[S](https://pathofexile.com/passive-skill-tree)|
|5|Iron Reflexes|All evasion becomes armour; Dex gives no evasion|Rangers turned tanks|[S](https://www.poewiki.net/wiki/Iron_Reflexes)|
|6|Acrobatics (old)|30% dodge attacks; 50% less armour, 30% less ES, 30% less block|Evasive bow builds|[S](https://pathofexile.com/forum/view-thread/2873767) (reworked since)|
|7|Mind Over Matter|30–40% of damage (by version) taken from mana first|Mana-stacking tanks|[S](https://www.poewiki.net/wiki/Keystone)|
|8|Eldritch Battery|Older: spend ES before mana; 50% less ES recharge. PoE2: 100% ES becomes mana, costs doubled|Expensive-skill casters|[S](http://www.vhpg.com/keystone-passive-skill/)|
|9|Vaal Pact|PoE2: 50% more leech, slower leech, no other life recovery|Hit-to-live melee|[S](https://www.poe2wiki.net/wiki/Keystone)|
|10|Ghost Reaver|Life leech goes to energy shield|ES melee|[S](https://www.poe2wiki.net/wiki/Keystone)|
|11|Zealot's Oath|Life regeneration applies to ES instead|Regenerating ES, aura support|[M]|
|12|Avatar of Fire|50% of other damage converted to fire (PoE2: 75%); deal only fire|Conversion builds|[S](https://poedb.tw/Keystone)|
|13|Ancestral Bond|You deal no damage yourself; +1 totem (PoE2: totem limit doubled)|Totem builds|[M]/[S](https://allthings.how/path-of-exile-2-passive-skill-tree/)|
|14|Pain Attunement|30% more spell damage on low life (PoE2 has since reworked it)|Low-life casters|[M]|
|15|Iron Will|Strength's damage bonus applies to spells|Strength casters|[S](https://poedb.tw/Keystone)|
|16|Iron Grip|Strength's bonus applies to projectile attacks|Strength bows|[M]|
|17|Point Blank|Projectiles: up to 30% more damage close, falling with distance|Face-range archers|[S](https://poedb.tw/Keystone)|
|18|Minion Instability|Minions explode in fire at low life|Suicide-bomber summoners|[S](https://www.poewiki.net/wiki/Keystone)|
|19|Arrow Dancing|Much better evasion vs projectiles, worse vs melee|Anti-ranged mappers|[S](https://www.poewiki.net/wiki/Keystone)|
|20|Glancing Blows|Double block chance; blocked hits still deal 65%|Block-trigger builds|[S](https://www.poewiki.net/wiki/List_of_timeless_jewel_keystone_passive_skills)|
|21|The Agnostic|No ES; converts mana into life while not full|Mana-fed sustain|[S](https://www.poewiki.net/wiki/List_of_timeless_jewel_keystone_passive_skills)|
|22|Supreme Ego|Auras affect only you; 40% more reservation|Selfish aurastackers|[S](https://www.poewiki.net/wiki/List_of_timeless_jewel_keystone_passive_skills)|
|23|Wind Dancer|Less attack damage taken if not hit recently, more if hit|Dodge-and-strike|[S](https://www.poewiki.net/wiki/List_of_timeless_jewel_keystone_passive_skills)|
|24|Call to Arms|Warcries give no buffs/charges but last twice as long|Warcry taunt/utility|[S](https://www.poewiki.net/wiki/Keystone)|
|25|Necromantic Aegis|Your shield's bonuses apply to minions|Shield-fed armies|[S](http://www.vhpg.com/keystone-passive-skill/)|
|26|Giant's Blood (PoE2)|Wield two-handers one-handed; triple weapon attribute requirements; halve Str life|Dual two-hander|[S](https://senseos.gg/guides/path-of-exile-2/poe2-keystones/)|

**Lesson [D]:** the great ones are *a rule change with a price*: they forbid something (crits, mana, personal damage) and so tell you what to build around.

---

## 2. The other systems: what players love and hate

### 2.1 Diablo III

**Parts.** Six active skills with runes and four passives [M]; legendary affixes that alter skills; class sets with 2/4/6 bonuses; **Kanai's Cube** with 3 extracted-power slots (weapon, armour, jewellery) [S [Icy Veins](https://icy-veins.com/d3/kanais-cube-guide)]; legendary gems (3 worn: two rings and amulet [M]; most can only go in jewellery [S [wiki](https://diablo.fandom.com/wiki/Legendary_Gems)]); endless paragon.

**Numbers.**
- Tal Rasha 4-piece: 100% all resist for 8 s per element used, stacking to 400%; 6-piece described as a huge damage multiplier (one extract says 4,000%; values changed across seasons). [S [maxroll](https://maxroll.gg/d3/guides/tal-rasha-meteor-wizard-guide)]
- **Legacy of Dreams** (anti-set gem): with no set bonus active, each legendary gives 3.75% damage and 2% damage reduction, doubled for Ancient items at gem rank 25; up to +375% base multiplier at rank 99 and quoted maxima of 9,750%. [S [wiki](https://diablo.fandom.com/wiki/Legacy_of_Dreams), [maxroll](https://maxroll.gg/d3/guides/lod-death-nova-necromancer-guide)]
- **Ring of Royal Grandeur:** set bonuses need one piece fewer; so useful it became near-mandatory. [S [Icy Veins](https://www.icy-veins.com/d3/items/ring-of-royal-grandeur-drop-farming-explanations)]
- Community maths: past GR70 monster life ×~1.17 per level but damage ×~1.023, so ten levels = ×4.8 life, ×1.26 damage; damage creeps, toughness doesn't. [S [forum](https://us.forums.blizzard.com/en/d3/t/paragon-damage-and-torment-levels/1050)]

**Loved.** "Loot 2.0" (drop fewer, drop better, make legendaries legendary: items had been stat sticks) [S [GDC 2015 write-up](https://www.purediablo.com/josh-mosqueira-diablo-3-presentation-gdc-2015)]; the Cube ("an experimentation ground with three extra slots") [S [d3guides](https://www.d3guides.de/en/news/patch-2-3-0-kanais-cube-bounty-rewards-and-more)]; speed, screen-clearing, free respec [M].

**Hated.** Endless paragon as a treadmill [S [forum](https://us.forums.blizzard.com/en/d3/t/paragon-cap-sucks/61877?page=5)]; number bloat [S [forum](https://us.forums.blizzard.com/en/d3/t/remove-the-power-creep-nerf-everything-by-100/2938)].

**Why sets took over [D, with M].** A 6-piece multiplying *one named skill* by thousands of percent means (a) the set picks your skill, rune, element, weapon and cube; (b) anything unsupported is 10–100× weaker, so it isn't a choice; (c) the only fix is another, bigger set. A Blizzard developer argued big skill bonuses needn't kill diversity, but warned that once one build is clearly stronger there is a "right answer". [S [DiabloFans](https://www.diablofans.com/news/48599-wyatt-on-large-skill-bonuses-kanais-cube-indicator)] Legacy of Dreams was added to widen variety [S [forum quoting dev post](https://us.forums.blizzard.com/en/d3/t/legacy-of-dreams-is-trolling/2766)], but it is one more multiplier that must be priced against every set.

### 2.2 Diablo IV

- **Original shape [M]:** a mostly linear class tree with key passives; then **paragon boards** (tile boards chosen and rotated at gates) with **glyphs** socketed to scale nearby nodes; **aspects** (legendary powers extracted into a codex and imprinted on gear); uniques; **tempering** (add affixes from recipes) and **masterworking** (upgrade ranks).
- Paragon: guides quote up to 342 points (300 from levels + 42 from season rank); glyphs are upgraded in the Pit; guides conflict on glyph rank cap (50 vs 150). [S [senseos](https://senseos.gg/guides/diablo-4/diablo-4-paragon-and-glyphs/), [neuralboost](https://neuralboost.gg/blog/diablo-4-paragon-and-leveling-explained)]
- **Runewords (Vessel of Hatred):** a Ritual rune (generates Offering on a condition) + an Invocation rune (spends it; overflow adds effect). Any pair works; effects include other classes' skills. [S [Icy Veins](https://www.icy-veins.com/d4/guides/runewords-guide/)] This is a user-built trigger machine, the best idea D4 added. [D]
- **Lord of Hatred (28 April 2026):** skill trees rebuilt, passive nodes removed in favour of branching skill variants, 20+ new transformative variants per class for owners. [S [GameSpot](https://www.gamespot.com/articles/diablo-4-lord-of-hatred-is-completely-removing-passive-skills/1100-6538191/), [Icy Veins](https://www.icy-veins.com/d4/news/diablo-4-skill-tree-rework-deepens-buildcraft-like-never-before/)]
- **Sets return as Talismans:** a Seal plus up to six Charms in their own panel, sets at 2/3/5 pieces, some generic sets capped at 3; e.g. a 2-piece that summons a bear, a 3-piece that shares your damage taken with it. [S [diablobytes](https://www.diablobytes.com/diablo-iv/lord-of-hatred/talismans/), [guide](https://gamertagmythras.com/blog/diablo-4/diablo-4-talismans-guide)] Sets no longer compete with gear legendaries. [D]
- **Hated:** tempering bricking an item through repeated bad rolls; "the real boss is the blacksmith"; masterwork crit-fishing as the main progression. [S [Icy Veins](https://www.icy-veins.com/d4/news/why-tempering-masterworking-make-diablo-4-a-crafting-nightmare/), [forum](https://us.forums.blizzard.com/en/d4/t/masterworking-and-tempering-kill-the-enjoyment-of-endgame/214672)] Season 11 cut tempering to one affix and removed masterwork affix jumps; some testers then said what wasn't broken got "fixed". [S [Sportskeeda](https://www.sportskeeda.com/mmo/iablo-4-season-11-release-date-known-features)]
- **Loved:** codex of aspects (find once, apply often), cheap respec, build-changing uniques [M].

### 2.3 Diablo Immortal

- Six *secondary* slots (neck, 2 rings, hands, waist, feet) carry sets with **2/4/6** bonuses; sets aren't class-bound; two copies of the same ring don't count. [S [Wowhead](https://www.wowhead.com/diablo-immortal/guide/sets-and-set-items-gear-farming)] Example: Windloft Perfection, +15% move speed buff at 2, damage while buffed at 4, limited-charge shield while buffed at 6. [S [Icy Veins](https://www.icy-veins.com/diablo-immortal/set-items)] A clean **engine → amplify → twist** ladder. [D]
- **Legendary essences:** primary-slot legendaries rewrite a skill; the essence can be extracted and transferred [M; transfer mentioned S [game8](https://game8.co/games/Diablo-Immortal/archives/378942)]. Loved: a skill can play completely differently [M].
- In 2026 essences were **retired** (powers switched off) to shrink the pool; off-meta players lost the odd pieces their builds needed; Blizzard paid 5 Legendary Crests and kept the change. [S [news](https://www.diabloz.net/2026/08/diablo-immortal-5-legendary-crests-essence-retirement.html), [forum](https://us.forums.blizzard.com/en/diablo-immortal/t/legendary-essence-remove-makes-the-devs-look-clueless/14307)] **Never delete a build-enabling effect.** [D]
- **Legendary gems:** the most hated part; paid power, resonance adding ~0.05% base attributes per point, community cost estimates from ~$50,000 up. [S [PC Gamer](https://www.pcgamer.com/diablo-immortal-microtransactions-have-sparked-a-brutal-backlash), [Sportskeeda](https://www.sportskeeda.com/esports/how-legendary-gem-system-diablo-immortal-make-game-completely-pay-to-win)]

---

## 3. Thirty beloved builds

"Trick" = the mechanic it rests on. The descriptions are [M]; a [S] link only shows that the build exists or is discussed, not that it supports every detail. "beloved" is editorial judgement, not a measured ranking. (Hammerdin is originally Diablo II [M]; its D3 heir is listed.)

| # | Build (game) | Delight to PLAY | Delight to WATCH | Trick |
|---|---|---|---|---|
| **Movement-as-attack** |||||
|1|Whirlwind/Rend Barbarian (D3) [S](https://diablobytes.com/diablo-iii/builds/)|Steer a blender; never stop|Red spiral, bleed trails|Channel while moving; DoT applied in passing|
|2|Cyclone (PoE) [S](https://www.poebuilds.cc/poe1?skill=Cyclone)|Hold one button|Screen-wide blade storm|AoE grows with stages/weapon range|
|3|Flicker Strike (PoE)|You are the projectile|Teleport blur between packs|Charges remove cooldown|
|4|Whirlwind Barbarian (D4) [S](https://www.sportskeeda.com/mmo/fun-to-use-builds-diablo-4)|Constant motion|Dust devils|Fury loop|
|5|Whirlwind Barbarian (Immortal) [S](https://game8.co/games/Diablo-Immortal/archives/378942)|Thumb-friendly gathering|Dragged crowds|Sprint to group, spin to kill|
| **Chain-reaction clear** |||||
|6|Tornado Shot (PoE)|One shot clears the screen|Fractal arrows|Secondary projectiles split again|
|7|Detonate Dead / corpse explosion (PoE; D3 Necro) [S](https://www.poe-vault.com/poe2/witch/blood-mage/witch-detonate-dead-leveling)|Harvest then detonate|Dominoes of gore|Damage scales off corpse life|
|8|Spark (PoE2 Stormweaver) [S](https://primagames.com/tips/best-stormweaver-spark-build-in-path-of-exile-2)|Fill the room, walk|Skittering lightning|Bouncing, long-lived projectiles|
|9|Lightning Arrow Deadeye (PoE2) [S](https://www.sportskeeda.com/mmo/path-exile-2-meta-builds-0-3-0-best-endgame-options-for-each-class)|Sub-2-minute huge maps|Forked chains|Chain + speed|
|10|Explode-on-kill Multishot (D3 LoN DH) [S](https://labs.invenglobal.com/articles/7534/diablo-iii-legacy-of-nightmares-what-to-go-for-each-class)|Huge AoE|Arrow walls|Area damage procs|
| **Minion army** |||||
|11|Summon Raging Spirit (PoE) [S](https://www.poewiki.net/wiki/Summon_Raging_Spirit)|Keep the swarm fed|Homing flaming skulls|Short-lived, constantly re-summoned|
|12|Minion Necromancer (D4) [S](https://www.destructoid.com/all-diablo-4-classes-ranked-by-most-fun-class-to-play/)|Relaxed command|A marching host|Army inherits your stats|
|13|Helltooth Gargantuans (D3 WD)|Buddies with verbs|Giants stomping|Pet-only multiplier + permanent pets|
|14|Infernalist minions (PoE2) [S](https://mobalytics.gg/poe-2)|Demon form + army|Burning legion|Spirit reservation buys minions|
| **Trigger machine** |||||
|15|Cast on Crit Discharge (PoE Cospri) [S](http://www.pathofexile.com/forum/view-thread/2302730/page/1)|Spin and the gem casts for you|Novae every beat|Crit → linked spell; spend all charges|
|16|Mjölner (PoE)|Melee that throws lightning|Hammer storms|On-hit casting gated by stat requirement|
|17|Cast when Damage Taken (PoE) [S](https://poedb.tw/us/Cast_when_Damage_Taken_Support)|Retaliation for free|Automatic shields and blasts|Damage-threshold trigger|
|18|Cast-on-freeze Comet (PoE2)|Freeze, then skyfall|Meteors on statues|Ailment fills a trigger meter|
| **Low-life gamble** |||||
|19|Low-life aura caster (PoE, Shavronne's)|Ride the edge safely|Stacked auras|Reserve life to switch on bonuses|
| **Stack one odd stat** |||||
|20|Aurastacker (PoE)|Numbers climb absurdly|Halo of rings|Effect-of-auras multiplies itself|
|21|Headhunter mapper (PoE) [S](https://www.poe2wiki.net/wiki/Monster_modifier)|Every rare is a gift (20 s in PoE1)|You grow, glow, speed up|Steal rare monsters' modifiers|
|22|Thorns Invoker Crusader (D3) [S](https://us.forums.blizzard.com/en/d3/t/favourite-builds-past-and-present/56959)|Run *into* danger|Enemies die on your armour|**Reflect**: thorns as main damage|
| **Transformation** |||||
|23|Vyr Archon Wizard (D3) [S](https://www.icy-veins.com/d3/builds)|Build up, then ascend|Beam-wielding giant|Stacks make the form near-permanent|
|24|Pulverize Werebear (D4)|Heavy, weighty slams|Bear shockwaves|Form lock + overpower|
| **Orbiting** |||||
|25|Blessed Hammer Crusader (D3) [S](https://diablobytes.com/diablo-iii/builds/)|Position the spiral|Golden helix|Projectiles persist on a curved path|
| **Damage-over-time field** |||||
|26|Righteous Fire (PoE) [S](https://www.poebuilds.cc/poe1?skill=Righteous+Fire)|"One-handed gaming"|Walking bonfire|You burn too; out-regenerate it|
|27|Toxic Rain (PoE) [S](https://www.pathofexile.com/forum/view-thread/3229622/page/63)|Seed and kite|Blooming spore pods|Overlapping DoT zones + totems|
| **One enormous hit** |||||
|28|Hammer of the Ancients Barb (D4) [S](https://www.sportskeeda.com/mmo/fun-to-use-builds-diablo-4)|Charge the swing|One crater, one giant number|Multiplier stacking on a slow hit|
| **Rotation / element dance** |||||
|29|Tal Rasha Wizard (D3) [S](https://maxroll.gg/d3/guides/tal-rasha-meteor-wizard-guide)|A four-element rhythm|Colour-cycling meteors|Stacks per element used|
| **Self-made storm** |||||
|30|Ball/Chain Lightning Sorcerer (D4) [S](https://wp-prod.icy-veins.com/?p=85775)|Become the weather|Orbs and arcs|Lucky-hit procs feeding casts|

**What the thirty share [D]:** (1) you can describe the fantasy in five words; (2) a visible **meter or state** tells you it is working; (3) power shows up as *more things on screen*, not only bigger numbers; (4) there is a moment of release (detonate, transform, discharge).

**For auto-play [D]:** each archetype needs its own autopilot behaviour: spinners path through the densest pack; corpse builds hold the detonation until N corpses; transformers hold the form for elites; reflect builds taunt; DoT fields kite in loops. A build whose trick auto-play ignores is a broken build.

---

## 4. Sets and combos

### 4.1 What thresholds do

| Pattern | Effect on choice | Example |
|---|---|---|
|Single 6-piece carrying most power|Removes choice; one item list|D3 [M]|
|2/4/6 on 6 slots|Allows 6, 4+2, 2+2+2|Immortal [S](https://www.wowhead.com/diablo-immortal/guide/sets-and-set-items-gear-farming)|
|2/3/5 in a separate panel|Sets don't fight legendaries|D4 Talismans [S](https://www.icy-veins.com/d4/news/diablo-4-brings-set-bonuses-back-with-talismans/)|
|"Counts as one more piece"|Great joker; mandatory if unique in kind|RoRG [S](https://primagames.com/gaming/how-to-get-the-ring-of-royal-grandeur-in-diablo-3)|
|"No sets" bonus|Second lane, but one more thing to balance|Legacy of Dreams [S](https://diablo.fandom.com/wiki/Legacy_of_Dreams)|

With *s* usable sets and interchangeable pieces there are s full sets + s(s−1) 4+2 mixes + C(s,3) 2+2+2 mixes. Six sets give 6+30+20 = **56 layouts**, before legendaries. That is your cheapest diversity engine **if the mixes are competitive** [D].

### 4.2 Rules for behaviour-changing bonuses [D]

1. **2-piece = a verb or resource** that works with any build ("kills leave an ember you can collect").
2. **4-piece = a consumer or converter** of that resource, or of *another set's*.
3. **6-piece = a rule change** with a visible cost ("your embers become a familiar; you no longer crit").
4. Use shared **tags** (ember, corpse, mark, echo, orbit, ward, form) as the only interface: sets refer to tags, never to skill names.
5. Budget: full 6 ≈ best 4+2 ≈ best 2+2+2 within ~15% in simulation. 6 wins on spectacle and focus, mixes on flexibility.
6. Put the damage multiplier mostly in **generic** places (level, weapon, tree), and keep the set's total contribution around 1.5–3×, never 50×.
7. Interchangeable pieces: the **slot must not matter to the bonus**, but the slot should carry different affix pools, so *where* you put set vs legendary is itself a decision.
8. Legendaries modify **skills**; sets modify **loops**. Then they multiply in interest rather than compete.
9. Offer at most one "needs one fewer" item, and give it a price (e.g., it takes your amulet's best affix).
10. Every set should suit at least 5 of the 20 classes, plus optionally one class-flavoured line per set.

---

## 5. Diversity testing, auto-allocation, and tree shapes

### 5.1 Testing

- An ARPG balance paper defines the goal as different builds having similar typical encounter times. [S [Beyerl](https://faculty.uca.edu/jbeyerl/Papers/ARPG_Balance.pdf)]
- Guild Wars 2 study (surveys + data): players want diverse *and viable* options; dominant choices make the rest irrelevant; perceived difficulty strongly shapes perceived balance. [S [arXiv 2308.07576](https://arxiv.org/html/2308.07576v1)]
- **Top-D Diversity** counts compositions playable within a tolerated win-value gap; **Top-B Balance** counts meaningful counters. [S [arXiv 2408.17180](https://arxiv.org/pdf/2408.17180)]
- Simulation-based meta-balancing [S [arXiv 2006.04419](https://arxiv.org/pdf/2006.04419)]; diversity as the number of loadouts arising as budgets change [S [arXiv 2106.11538](https://arxiv.org/pdf/2106.11538)].
- **Choice overload** is conditional (task difficulty, a dominant option, prior preference) and hurts newcomers most. [S [Wikipedia](https://en.wikipedia.org/wiki/Overchoice), [Game Developer](https://www.gamedeveloper.com/design/spoiled-for-choice-the-psychology-of-choice-overload-in-games-and-how-to-avoid-it)] Seeing options together rather than one by one raised satisfaction in one study discussed for talent trees. [S [Psychology of Games](https://www.psychologyofgames.com/2013/05/a-tale-of-two-talent-trees/)]
- I found no solid academic study of passive-tree theorycrafting.

**A practical harness [D]** (auto-play makes this cheap):
1. Headless fights, fixed seeds, per difficulty tier. Measure clear time, deaths, time-below-30%-life, boss kill time.
2. Search the build space (random walks on the tree + an evolutionary search over tree/sets/legendaries/skills), **20 classes separately**.
3. Report per class: number of **distinct archetypes** within 80% of the best (cluster by damage source and keystones); **effective number of builds** = exp(Shannon entropy) of top-1000 usage; pick rate of every notable/keystone (flag >60% or <2%); win-rate lift of each node when present.
4. Fail the build if fewer than 6 archetypes per class reach the bar, or any item appears in >70% of top builds.
5. Simulators overrate what the AI pilots well; cross-check with human telemetry.

### 5.2 Casual help without killing depth

- D4 players have asked for automatic paragon allocation; external planners fill the gap. [S [forum](https://eu.forums.blizzard.com/en/d4/t/suggestion-re-automatic-paragon/21561)]
- [D] Offer **goals, not autopilot-only**: pick a build card ("Ember Orbit"), see its destination notables lit, and spend points one tap at a time along the path, or toggle auto-spend. Show **why** ("+orbit count; feeds your set"). Allow free respec, or free for the last 10 points and cheap otherwise. Let the player **pin a keystone** and have the router find the best path. Ship several cards per class including one odd one.

### 5.3 Tree shapes

| Shape | Game | Strength | Weakness |
|---|---|---|---|
|Shared web, many starts|PoE|Position = identity; huge variety|Overwhelming, travel tax|
|Web with two states|PoE2 weapon sets|One character, two kits|More to plan|
|Per-skill trees + compact class passives|Last Epoch: each skill's tree can radically change it; passive grid fits one screen [S [dev blog](https://forum.lastepoch.com/t/passive-skill-systems/1270)]|Readable depth|Less shared-world feel|
|Constellations with affinity|Grim Dawn: up to 55 points; finished constellations grant affinity that unlocks bigger ones; procs bind to your skills [S [repo doc](https://github.com/tednaleid/grimdawn-devotions/blob/main/docs/devotion-system.md)]|Order matters; gorgeous|Affinity arithmetic|
|Rotating concentric rings|Wolcen Gate of Fates [S [guide](https://odealo.com/articles/wolcen-class-archetypes-passive-system-guide)]|Reconfigurable routes|Hard to reason about|
|Placeable boards + glyphs|D4 paragon|Modular, spatial puzzle|Guides become mandatory [M]|
|Sphere grid|FFX: 828 nodes but largely linear, some stretches 50+ nodes unbranched [S [Kotaku](https://kotaku.com/final-fantasy-x-was-less-complex-than-it-seemed-5766535)]|Tactile journey|Illusory choice|
|Big web, small game|Salt and Sanctuary [M; GMTK lists it among "monster skill forests" S [subtitles](https://amara.org/subtitles/jBBCGG1NrHDT/en/1/download/Building%20Better%20Skill%20Trees%20%20Game%20Makers%20Toolkit.en.vtt)]|Physical exploration|Stat filler [M]|
|Several small talent boards + hero trait|Torchlight Infinite [M]|Mobile-friendly|Less wonder|
|Extendable sockets|PoE cluster jewels|Endless endgame growth|Spreadsheet play|

**Freshest for your case [D]: a "turning sky".** A shared star map: 20 class suns on an outer ring, a few *rotatable* rings between (Wolcen), clusters drawn as constellations that grant **affinity** when completed (Grim Dawn), a handful of **movable constellations** you earn from bosses (cluster jewels, but visible and themed), and travel stars where you choose what they give (PoE2). Rotation changes which keystones are your neighbours. Keep rotation to 2–3 rings with 6–12 detents each so it stays readable.

**Sizing [D]:** ~1,600–2,000 nodes; ~120 points; 20 starts (about 8 unique nodes each before joining); ~60 keystones (3 near each class); ~350 notables; ~40% of nodes should be *choose-one-of-three*. Target travel ≤20% of points, so put something small but real on every travel node. 36 active skills per class should hook into the tree by **tags**, never by name, or you must balance 720 bespoke links.

**Scaling rule [M/D]:** copy PoE's split of additive "increased" and multiplicative "more"; let small nodes be additive only, let multipliers come from a capped number of keystones/sets/legendaries, and compute the top-end product before shipping. Endgame difficulty should raise enemy damage and add behaviours as well as life, avoiding D3's lopsided curve.

---

## 6. Giant trees on phones

- Current community planners: canvas with drag to pan and pinch/scroll zoom, recentre button; **tap for details, hold (or tap again) to allocate**; shortest path auto-allocated; a **lock** toggle against accidents. [S [Solved Exile manual](https://app.solvedexile.com/manual/passive-tree), [POB-Mobile](https://github.com/NinoCK/POB-Mobile), [poe.ninja](https://poe.ninja/)]
- Real bugs: the second finger also panning, so pinch jumps; whole tree unreadable on phone without zoom buttons. [S [PR](https://github.com/lordgreg/exilefoundry/pull/484), [PR](https://github.com/vibinintheritzcar/PoETool/pull/12)]
- PoE Mobile, Torchlight Infinite and Immortal: I found no usable source on their UIs. [M]: Immortal's paragon is several small themed trees shown one at a time; Torchlight Infinite shows one talent board at a time. Both chunk the tree instead of shrinking it.

**Recommended phone design [D]:**
- Three zoom levels with **semantic zoom**: sky (20 suns, your path, keystone icons) → sector (constellations as named shapes) → cluster (nodes with text).
- Bottom sheet for details with a big **Allocate** button and stat deltas ("+12% clear, +4% toughness").
- Search by plain words ("orbit", "corpse"); matching stars pulse, with cost in points.
- Ghost-path preview with point count before committing; undo until you leave the screen.
- List view as an accessible alternative; touch targets ≥44 px; landscape keeps the sheet at the side.

---

## Twenty rules for a great tree and great sets

1. Start position is identity; distance is the price.
2. Every keystone changes a rule and takes something away.
3. Put each keystone where at least 3 classes can reach it and exactly 1–2 find it cheap.
4. No dead travel: every node offers something or a choice.
5. Notables are named, readable in one line, and visibly do something.
6. Skills, sets, legendaries and nodes talk only through tags.
7. Additive small stuff; scarce multipliers.
8. Simulate the maximum-gear product before adding any multiplier.
9. Each class gets ≥6 viable archetypes, ≥1 of them weird.
10. Cover all archetypes: movement, chain, minion, trigger, low-life, odd stat, form, reflect, orbit, field, big hit.
11. 2 = verb, 4 = converter, 6 = rule.
12. 6, 4+2 and 2+2+2 all within ~15%.
13. Legendaries change how a skill behaves; show it on screen.
14. Power should show as more, different things on screen, plus a readable state meter.
15. Auto-play understands each mechanic (hold, detonate, taunt, kite).
16. Respec is free or trivial; loadouts are saved.
17. Find a legendary power once, keep it in a codex.
18. Recommended paths teach; they never lock.
19. Difficulty tiers add enemy behaviours that reward different builds (swarms, shields, anti-projectile), never hard immunities.
20. Re-run the diversity report on every balance change and publish the changes.

## Ten traps

1. 6-piece bonuses multiplying one named skill by thousands of percent.
2. An "anti-set" or joker item that becomes mandatory.
3. Endless uncapped stat paragon.
4. Huge tree, mostly identical +10s: complexity without choice.
5. Life/defence node tax every build must pay.
6. Expensive respec.
7. RNG crafting that can ruin a finished item.
8. Removing effects players built around.
9. Paid or grind-gated power gems.
10. Enemy life scaling much faster than enemy damage, so only damage matters.

---

## Sources and what each was worth

All read as search extracts only.

| Source | Worth |
|---|---|
|[pathofexile.com tree](https://pathofexile.com/passive-skill-tree)|Official but dated count|
|[senseos: passive points](https://senseos.gg/guides/path-of-exile/passive-points-from-quests/)|Good: 123 and 8|
|[rpgstash tree guide](https://www.rpgstash.com/blog/poe-passive-skill-tree-guide)|Node count; unverified|
|[poedb keystones](https://poedb.tw/Keystone) / [mastery](https://poedb.tw/Passive_mastery)|Best for exact text; fetch to confirm|
|[poewiki](https://www.poewiki.net/wiki/Keystone)|Authoritative; only extracts|
|[poe2wiki points](https://www.poe2wiki.net/wiki/Passive_Skill_Points)|Good: weapon-set 24|
|[vhpg keystones](http://www.vhpg.com/keystone-passive-skill/)|Old wording|
|[allthings.how PoE2 1.0](https://allthings.how/path-of-exile-2-passive-skill-tree/), [conquestcapped](https://conquestcapped.com/guides/path-of-exile-2/passive-tree/), [cfnboost](https://cfnboost.com/blog/path-of-exile-2/guides/poe-2-passive-tree-guide)|Current 1.0 details; fan/commercial, medium-low|
|[craftcalc cluster](https://craftcalc.gg/poe-cluster-jewel)|Good numbers|
|[PoE respec forum](https://www.pathofexile.com/forum/view-thread/3603458)|Player sentiment|
|[Chris Wilson interview](https://www.fandom.com/articles/2050-interview-chris-wilson-on-path-of-exile-2s-origins)|Design intent|
|[D3 GDC 2015 write-up](https://www.purediablo.com/josh-mosqueira-diablo-3-presentation-gdc-2015)|Very useful, second-hand|
|[DiabloFans dev reply](https://www.diablofans.com/news/48599-wyatt-on-large-skill-bonuses-kanais-cube-indicator)|Rare developer view|
|[Diablo wiki LoD](https://diablo.fandom.com/wiki/Legacy_of_Dreams)|Good numbers|
|[maxroll D3 guides](https://maxroll.gg/d3/guides/tal-rasha-meteor-wizard-guide), [DiabloBytes](https://diablobytes.com/diablo-iii/builds/), [Icy Veins](https://www.icy-veins.com/d3/builds)|Build descriptions|
|[D3 scaling forum](https://us.forums.blizzard.com/en/d3/t/paragon-damage-and-torment-levels/1050)|Community maths|
|[D4 rework: GameSpot](https://www.gamespot.com/articles/diablo-4-lord-of-hatred-is-completely-removing-passive-skills/1100-6538191/), [Icy Veins runewords](https://www.icy-veins.com/d4/guides/runewords-guide/), [talismans](https://www.diablobytes.com/diablo-iv/lord-of-hatred/talismans/)|Good overview|
|[D4 crafting critique](https://www.icy-veins.com/d4/news/why-tempering-masterworking-make-diablo-4-a-crafting-nightmare/)|Opinion, consistent with forums|
|[Wowhead Immortal sets](https://www.wowhead.com/diablo-immortal/guide/sets-and-set-items-gear-farming)|Good structure, old|
|[Essence retirement](https://www.diabloz.net/2026/08/diablo-immortal-5-legendary-crests-essence-retirement.html)|News blog, medium|
|[PC Gamer Immortal](https://www.pcgamer.com/diablo-immortal-microtransactions-have-sparked-a-brutal-backlash)|Reliable, 2022|
|[Beyerl ARPG paper](https://faculty.uca.edu/jbeyerl/Papers/ARPG_Balance.pdf)|Relevant theory|
|[arXiv 2308.07576](https://arxiv.org/html/2308.07576v1), [2408.17180](https://arxiv.org/pdf/2408.17180), [2006.04419](https://arxiv.org/pdf/2006.04419), [2106.11538](https://arxiv.org/pdf/2106.11538)|Methods; not about passive trees|
|[Game Developer choice overload](https://www.gamedeveloper.com/design/spoiled-for-choice-the-psychology-of-choice-overload-in-games-and-how-to-avoid-it)|Practical|
|[Last Epoch dev blog](https://forum.lastepoch.com/t/passive-skill-systems/1270), [Grim Dawn doc](https://github.com/tednaleid/grimdawn-devotions/blob/main/docs/devotion-system.md), [Wolcen guide](https://odealo.com/articles/wolcen-class-archetypes-passive-system-guide), [FFX critique](https://kotaku.com/final-fantasy-x-was-less-complex-than-it-seemed-5766535)|Tree shapes|
|[Solved Exile manual](https://app.solvedexile.com/manual/passive-tree), [POB-Mobile](https://github.com/NinoCK/POB-Mobile)|Phone interaction|

**Open gaps:** exact current keystone text; PoE1 socket/keystone counts; measured path lengths; D3 current set values; D4 aspects/codex details; Immortal essence examples; PoE Mobile / Torchlight / Immortal interface sources; Torchlight Infinite's tree.
