# Round 79, the look: do the living stand out? The Technical Art Lead

Seen: 13 before/now pairs, the eight interface pictures, WebGPU beside WebGL2; cropped, enlarged, and shrunk to 130 (phone) and 320 pixels (wide). Numbers are display lightness 0 to 1, the middle value in a box laid on the picture (a box holds some surroundings: directions, not exact sizes). Code was read only to compare the two renderers.
**Not shown this time, so not judged again:** forsaken_wilds and desecrated_cathedral (8 and 8 in round 77; the light has changed since). The guardian's body, as asked.
**The musts of round 77:** stone props wear no key any more: cured. Pale bodies go to chalk: cured. Reedmaze and the cellars: cured by their own dark floors. Red light swallowing the hero: no picture of this round has him standing in strong red light in a clean view, so that one is **not proven**, neither way.

### amber_wastes: 8 APPROVE
Works: the stone beasts step back (.31 to .24) while the Barbarian's fur comes forward (.51 to .56) and the plates behind him sink (.55 to .40); at thumb size he is found first.
1. [should] the round warning is still a flat grey-olive sheet over half the floor → its filling a third weaker, edge as it is.

### black_wood: 8 APPROVE
Works: the brute has light on his shoulders and keeps his dark hollows (.21 to .17 in the tenth); the Necromancer's teal hood (.32 to .39) is found even behind a fading tree.
1. [should] the tree before the hero dissolves in a coarse dot pattern that breaks up his body below the chest → within a hand of the hero let the trunk fade to a tenth instead of about half.
2. [should] light single pixels on the brute's left shoulder → the shared point about the edge.

### charnel_vaults: 8.5 APPROVE
Works: the crawling dead by the candles have pale skulls and red flesh on dark boards, and the Paladin in his ring of fire shows shield, arm and skirt where before he was part of the glow.
1. [should] five opaque orange flames circle him and are brighter than he is → the three nearest to the eye at 60% cover.

### frozen_reach: 8.5 APPROVE
Works: the best cure of the round. The stone beasts go down (.35 to .29) with every crack back in them, the flagstones too (.43 to .28), and the Barbarian's fur goes up (.46 to .53). In wide and on the phone the eye goes to him first.
1. [should] the dead at the candles, at the upper edge of the wide picture, are dimmer than they could be: dark violet on dark blue → for foes further than 6 m from the hero the same share of the key as for him.

### gallows_oak: 8 APPROVE
Works: goat-men .33 to .41 on steps that fall from .20 to .13; horns, axe and ribs read at thumb size, and the grass keeps its blades.
1. [should] the Paladin in his own orange light is a soft glow with lightning through it; the man himself is hard to make out → while he casts, tint on his own body at half.

### herrington_hollow: 8.5 APPROVE
Works: cobbles a quiet blue, the Paladin's arm, skirt and sun shield clear of them, the keeper's hood, hands and coat with form; the lamp still owns the warm corner.
1. [should] a hanging thing in the foreground dissolves in coarse dots → finer dots.

### moth_cathedral: 8 APPROVE
Works: two heroes shown. The Barbarian is the lightest thing on a dark floor, and the moths keep brown, violet and their blue eyes.
1. [should] the Paladin beside the pillar: pillar and candle crown share gold and brightness, so he is lost at thumb size, before and now → a pillar within 1.5 m of the hero on the screen steps back further (`place` .6).
2. [should] the white double edge of the lane is brighter than either fighter → edge at .85.

### reedmaze: 8 APPROVE
Works: the floor falls from .43 to .23 while the Paladin stays at .50: before he was the colour of the planks, now skirt, arm and mace stand on dark slate. The reed-men show their arms.
1. [should] his chest and head lie behind the white sweep of a blow, candle crown and dust; only skirt and mace are quickly read → the sweep at half cover where it crosses him.
2. [should] a thin grey veil over the whole floor; here the place looks a little milky, though the figures do not → `mist` of this mood down by a third.

### salt_flats: 8 APPROVE
Works: dark coats on pale salt, unchanged, and rightly left alone; warnings have a dark inner line now and read.
1. [should] the Paladin is still a brown lattice (.43) between hammers and lightning → a narrow pool under his feet, `pool` .35, on pale places too.

### alchemist_cellars: 8 APPROVE
Works: from the worst place to a dramatic one. The floor falls from .73 to .15; flesh brutes, aproned men and glass stand on it like lit sculpture, black blood has depth, and blue stays blue. The Necromancer's teal and bone are found at the edge of the phone picture.
1. [should] wide picture: I cannot find the Barbarian at all. Where he should be there are tan slabs, dust, two stone beasts and a fading lamp, all of them nearer to the eye or lighter than he would be. No light on a figure cures that, and one frozen moment does not say how long it lasts → if it is longer than a third of a second, fade what is his own and stands between him and the eye to a third.
2. [should] the floor is black with hard white patches, and the white wall tops glare → the lightest tenth of this floor and of the wall tops 30% down.
3. [should] the Necromancer before a pale flesh brute: bone on flesh → the shared second point.

## The look as a whole: 8 APPROVE
Works: it does what the owner asked for. Hero and enemy stand out with no line round them, blacks stay black, pale flesh keeps its folds, and it looks like light and not like a filter. With the interface (fight, boss, stagger, broken, both sizes) the Paladin in gold on blue stone is found at once, and the "+31" over him no longer hides him. No must is left in what I was shown.

1. [should] prove the red light: one picture of a hero in a blood-soaked suit beside the red glass of the guardian's hall. It was a must in round 77 and no picture here answers it.
2. [should] his own effects hide the hero more than any floor does now (alchemist_cellars, reedmaze, charnel_vaults) → one rule for all skills: what is opaque, his own, and between him and the eye stays at a third of its cover.
3. [should] WebGPU beside WebGL2: place, hero, warnings and brightness are the same to my eye, and the formulas in both files agree. One difference: the goat-man at the upper left is grey under WebGL2 and violet under WebGPU. The two pictures are not the same instant (the sparks differ), so it may be another element or a hit → take both with the same foe of the same element before "reads the same" is written down.
4. [should] single light pixels along lit edges (brute in black_wood, flesh brute in alchemist_cellars) → soften `band` by `fwidth(e)`.
5. [should] coarse dots where trees, pillars and walls fade near the hero → a finer pattern, or a fade to a tenth.
