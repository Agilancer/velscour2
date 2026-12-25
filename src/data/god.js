// The Flayed God: the great passive tree. It was hung up before there were people to hang it, and it is not entirely dead. Every hero wakes with their brand
// somewhere on it. Each level is one nail. Nails go into its nerves, from the brand outward; organs hold the great names; far out sit the stigmata,
// which change a rule and take something for it. A body can bear five of those. Enough nails in one part of it, and that part wakes.
//
// This file is only words: where things are and what they do, in the language of power.js. tree.js turns it into a body and finds the ways through it.
// tools/tests/tree.mjs checks every line; tools/tests/builds.mjs plays every build in it to the top.

/** The parts. ways: where its nerves run (x right, y down; the heart is 0,0). small: what a nerve gives on the way through. wake: at 12 nails, and at 26. */
export const PARTS = {
  spine: { name: 'The Spine', css: '#d8c8a8', ways: [[[0, -900], [30, -500], [-30, -100], [30, 300], [-20, 700], [0, 1050]]], small: 'dmg+3 lifeP+2', wake: ['lifeP+8 dmg+10', 'skills+1 lifeP+10'] },
  heart: { name: 'The Heart', css: '#e02a30', ways: [[[-30, -100], [-240, -170], [-420, -60], [-430, 130], [-280, 240], [30, 300]]], small: 'lifeP+3 blood+3', wake: ['tick/10: heal 6', 'tick/10: rush.dmg 24 5 1; regenP+1'] },
  ribsL: { part: 'ribs', ways: [[[30, -500], [-300, -640], [-700, -560], [-880, -260]], [[-20, 700], [-360, 640], [-720, 420], [-880, 80], [-880, -260]]] },
  ribs: { name: 'The Cage', css: '#b9b4a6', ways: [[[30, -500], [330, -640], [720, -560], [900, -260]], [[-20, 700], [360, 640], [740, 420], [900, 80], [900, -260]]], small: 'armorP+5 lifeP+2', wake: ['ward+10', 'reduce+8; hurt@8: ward 20'] },
  throat: { name: 'The Throat', css: '#c99a7a', ways: [[[0, -900], [-60, -1130], [0, -1360]], [[-60, -1130], [-330, -1160], [-520, -1010]], [[-60, -1130], [280, -1180], [500, -1010]]], small: 'word+4 area+1.5', wake: ['dur+18 area+8', 'cast/12: cast.word 100, stun 1'] },
  skull: { name: 'The Skull', css: '#cfa8ff', ways: [[[0, -1360], [-330, -1480], [-470, -1830], [-330, -2180], [0, -2310], [330, -2180], [470, -1830], [330, -1480], [0, -1360]]], small: 'arcane+4 manaP+3', wake: ['cdr+8 mregenP+20', 'cast/9: cool 2'] },
  eyes: { name: 'The Eyes', css: '#ffe08a', ways: [[[-470, -1830], [-180, -1800], [0, -1720], [180, -1800], [470, -1830]]], small: 'critD+5 crit+.4', wake: ['crit+5', 'crit@4: mark, rush.critD 40 4 1'] },
  jaw: { name: 'The Jaw', css: '#ff8f7a', ways: [[[330, -1480], [640, -1420], [860, -1600], [900, -1880]], [[-330, -1480], [-640, -1420], [-860, -1600], [-900, -1880]]], small: 'hand+4 leech+.1', wake: ['leech+1 ail+16', 'exec+5; kill: heal 1.5'] },
  halo: { name: 'The Halo', css: '#ffd060', ways: [[[0, -2310], [0, -2640]], [[-900, -1880], [-820, -2280], [-480, -2570], [0, -2640], [480, -2570], [820, -2280], [900, -1880]]], small: 'find+3 gold+4', wake: ['find+25 horn+15', 'champion: coin 3, rush.dmg 40 10 1'] },
  bellows: { name: 'The Bellows', css: '#ff7a2a', ways: [[[-300, -640], [-420, -380], [-640, -200], [-600, 120], [-430, 130]]], small: 'fire+4 dot+2', wake: ['fire+16; hit.fire%10@1: burn 60', '[burning] dmg+24; kill.fire@1: spread'] },
  drowned: { name: 'The Drowned Lung', css: '#7ad0ff', ways: [[[330, -640], [440, -380], [640, -200], [560, 120], [300, 200], [30, 300]]], small: 'cold+4 hold+2', wake: ['cold+16; hit.cold%8@1: freeze .8', '[chilled] dmg+24; hold@1: ward 4'] },
  gut: { name: 'The Gut', css: '#9ad84a', ways: [[[-20, 700], [-300, 860], [-560, 760], [-760, 980], [-520, 1160], [-240, 1080], [0, 1050]]], small: 'poison+3 acid+3 dot+1', wake: ['dot+14 flask+20', 'kill%25: burst 40; ail+20'] },
  grave: { name: 'The Grave Below the Navel', css: '#8fd8b0', ways: [[[-20, 700], [280, 860], [560, 780], [780, 990], [540, 1180], [260, 1080], [0, 1050]]], small: 'call+4 lifeP+1', wake: ['call+16', 'calls+1; allydie: raise 8'] },
  handR: { name: 'The Right Hand', css: '#f0b070', ways: [[[500, -1010], [900, -1120], [1340, -1180], [1780, -1300], [2160, -1460], [2500, -1420]], [[2160, -1460], [2380, -1700]], [[2160, -1460], [2300, -1180]]], small: 'hand+4 phys+2', wake: ['as+8 hand+10', 'crit.hand/4: echo 50'] },
  handL: { name: 'The Left Hand', css: '#8fb0ff', ways: [[[-520, -1010], [-900, -1120], [-1340, -1180], [-1780, -1300], [-2160, -1460], [-2500, -1420]], [[-2160, -1460], [-2380, -1700]], [[-2160, -1460], [-2300, -1180]]], small: 'round+2 ground+2 line+2', wake: ['area+10 dur+10', 'cast.round/4: echo 60; cast.line/5: echo 60'] },
  wingR: { name: 'The Black Wing', css: '#6fa0c8', ways: [[[900, -260], [1300, -420], [1760, -480], [2180, -300], [2360, 80], [2140, 480], [1700, 700], [1280, 860], [780, 990]], [[1340, -1180], [1400, -800], [1300, -420]], [[2180, -300], [1840, 60], [1420, 260], [900, 80]], [[1840, 60], [1760, 420], [1700, 700]]], small: 'missile+4 light+2', wake: ['missile+12 as+6', 'proj+1; crit.light@.5: again 30'] },
  wingL: { name: 'The White Wing', css: '#ffe6b0', ways: [[[-880, -260], [-1300, -420], [-1760, -480], [-2180, -300], [-2360, 80], [-2140, 480], [-1700, 700], [-1280, 860], [-760, 980]], [[-1340, -1180], [-1400, -800], [-1300, -420]], [[-2180, -300], [-1840, 60], [-1420, 260], [-880, 80]], [[-1840, 60], [-1760, 420], [-1700, 700]]], small: 'holy+4 ward+.6', wake: ['holy+12 ult+15', 'ult: safe 4, rush.dmg 40 10 1; cast.holy: smite 1'] },
  legR: { name: 'The Leg That Ran', css: '#a8e0a0', ways: [[[0, 1050], [330, 1260], [520, 1600], [470, 1980], [330, 2380], [470, 2740], [760, 2860]]], small: 'step+4 speed+1', wake: ['speed+8 evade+4', 'step: rush.dmg 20 4 2; evade@1: cool 1'] },
  legL: { name: 'The Leg That Stood', css: '#c0a080', ways: [[[0, 1050], [-330, 1260], [-520, 1600], [-470, 1980], [-330, 2380], [-470, 2740], [-760, 2860]]], small: 'ground+3 armorP+3', wake: ['[still] reduce+10; armorP+10', 'hit.ground%12@1: stun 1; [stunned] dmg+20'] },
  root: { name: 'The Shadow Beneath', css: '#8a6ad0', ways: [[[0, 1050], [0, 1500], [40, 1900], [-40, 2300], [0, 2700]], [[330, 2380], [0, 2700], [-330, 2380]], [[0, 2700], [-260, 3060], [0, 3300], [260, 3060], [0, 2700]]], small: 'shadow+4 evade+.6', wake: ['shadow+12; [low] reduce+10', '[low] dmg+30; low: safe 2, heal 15'] },
};

/** The organs: name | part | shape | small nails, in turn | great nails, each "Name: what it does". */
export const WHEELS = `
The Cracked Lens|skull|ring|arcane+10/area+4|Refraction: arcane+30 area+10|Second Sight: cast.arcane/6: echo 70
Cold Arithmetic|skull|eye|cdr+3/mregenP+8|Nothing Wasted: <cds*6> dmg+5|The Sum of It: cdr+10; cast/8: cool 1.5
The Open Fontanelle|skull|spiral|manaP+7/mregenP+9|The Well Behind the Eyes: manaP+24 mregenP+24|Brimful: [brim] dmg+32
Grey Matter|skull|ring|round+9/area+3|Expanding Thought: round+28 area+12; cast.round/4: echo 60
The Long Equation|skull|chain|line+10/dur+4|Sustained Reasoning: line+34 dur+14|Fork in the Thought: jump+2 line+15
Night School|skull|fan|ground+9/area+3|Meteorology: ground+30; cast.ground/5: echo 55|Fault Lines: ground+20 area+14|Patience: [still] ground+42
The Migraine|skull|claw|critD+9/arcane+6|Aura of Glass: [unhurt] critD+70|Blinding Pain: crit+4 critD+30
The Unblinking|eyes|eye|crit+1/critD+8|It Never Looks Away: crit+5 critD+25; [marked] crit+10
The Weeping Duct|eyes|chain|find+6/gold+8|Tears of Gold: find+30 gold+40; champion: coin 3
The Evil Eye|eyes|ring|word+8/hold+6|The Look: word+22; crit@3: mark|Unlucky: curse: rush.crit 8 6 1; [marked] dmg+20
The Iris of Knives|eyes|spiral|critD+10|Cruelty: critD+45; crit.hand: bleed 35
The Far Look|eyes|fan|missile+9/crit+1|Long Sight: [far] missile+42|Held Breath: [still] crit+9 critD+30|Between the Eyes: crit.missile/4: stun 1, amp
Milk Teeth|jaw|ring|hand+9/ail+6|First Blood: [fresh] hand+60; crit: bleed 40
The Gnawing|jaw|eye|leech+.4/lifeP+4|Fed: leech+2; kill: heal 2|Full Belly: [full] dmg+28
Wisdom Teeth|jaw|claw|blood+9/phys+9|Pulled by the Root: [bleeding] dmg+34|Marrow: kill.blood: tear 4; blood+14
Lockjaw|jaw|chain|hold+8/hand+8|Do Not Let Go: hold+35; [stunned] dmg+36
The Underbite|jaw|spiral|exec+.6/dmg+5|Finish Your Plate: exec+6; [dying] dmg+42
The Row of Thirty-Two|jaw|fan|as+3/hand+6|Chatter: hit.hand: rush.as 2 3 9|Grind: hand+28; cast.hand/5: echo 75|Gritted: [bloody] hand+34 reduce+5
The Unsaid Word|throat|ring|word+9/dur+5|Said at Last: word+30; cast.word: rush.dmg 20 6 1
The Choirmaster's Cut|throat|fan|round+8/area+4|Resonance: cast.round/3: echo 45|Carry: area+18|Dead Air: cast.round@3: stun .8; round+16
The Hoarse Blessing|throat|eye|word+7/regenP+.2|Litany: dur+30 word+18|Amen: cast.word: heal 5, ward 5
Black Phlegm|throat|claw|word+7/shadow+8|Malediction: <curses*4> dmg+14|Contagion: kill@.5: spread; ail+16
The Swallowed Bell|throat|chain|hold+6/holy+7|Toll: tick/9: stun 1, amp, rush.dmg 20 4 1
Vocal Cords|throat|spiral|sig+8/ult+6|Encore: sig+30; sig: smite 10|Standing Ovation: ult+26; ult: rush.as 30 10 1
The Left Ventricle|heart|ring|lifeP+5/regenP+.25|It Goes On: lifeP+18 regenP+1.2
The Right Ventricle|heart|ring|blood+10/lifeP+3|The Bloodletter's Share: blood+30; <missing*7> blood+6
The Murmur|heart|eye|leech+.4/blood+8|Thirst: leech+1.5; [bleeding] leech+3|Taste for It: blood+20; [bleeding] blood+24
The Aorta|heart|fan|blood+9/area+4|Burst Vessel: kill.blood%40: burst 60|Haemorrhage: ail+34 dot+16|Red Rain: kill@2: tear 5; area+8
The Pericardium|heart|eye|ward+3/lifeP+4|Scar Tissue: hurt@6: ward 14|Thick-Skinned: reduce+6 lifeP+10
Palpitation|heart|spiral|as+3/blood+6|Racing: [low] as+30 speed+20 leech+2|Adrenal: low: heal 20, rush.dmg 40 8 1; as+8
The Transfusion|heart|chain|regenP+.25/flask+10|Give Until It Hurts: flask+40 flasks+2; flask: rush.dmg 35 8 1
The Coal Lung|bellows|ring|fire+10/area+3|Banked Fire: fire+30; [burning] dmg+22
Pilot Light|bellows|claw|ail+8/fire+6|Slow Roast: ail+30 dot+26|Wildfire: kill.fire@.5: spread; fire+16
The Forge Breath|bellows|fan|fire+8/as+3|Stoke: cast.fire: rush.fire 8 6 6|Backdraft: cast.fire/5: echo 60|Ash Cloud: area+14 fire+16
Fired Clay|bellows|eye|armorP+6/fire+7|Kiln: armorP+24 fire+18; hurt@3: burn 80|Glazed: ward+10; [warded] fire+30
The Last Breath|bellows|chain|dot+9/fire+6|Everything Burns: dot+34; <ails*4> dmg+8
Frost on the Glass|drowned|ring|cold+10/hold+5|Hoar: cold+30; hit.cold%12@1: freeze 1
Black Ice|drowned|eye|cold+8/ward+3|Thin: [chilled] dmg+32|Under the Ice: hold: ward 5, cool .5; cold+14
Rime|drowned|claw|hold+8/cold+7|Shatter: kill.cold: burst 50; [chilled] critD+40|The Long Winter: hold+40 cold+14
Stillness|drowned|spiral|dmg+5/res+3|Snowblind: [still] dmg+30 reduce+10|Hush: [unhurt] dmg+22 regenP+1
Pneumonia|drowned|chain|cold+7/dot+7|Cold Snap: cast.cold/6: echo 70, cool 1; cold+14
The Barred Window|ribs|ring|armorP+8/lifeP+3|Nothing Gets Out: armorP+34 reduce+4
The Floating Rib|ribs|eye|block+2/armorP+5|Turned Aside: block+9; block: heal 2|Answer: block@.4: cast.hand 60
Breastplate Fused to Bone|ribs|claw|thornP+14/armorP+5|Iron Maiden: thornP+50; hurt@.3: spikes 60|Come Closer: [crowd] thornP+70 reduce+7
The Reliquary in the Side|ribs|ring|holy+10/ward+3|Relic: holy+30; cast.holy/6: echo 60
True Rib|ribs|fan|ward+4/wardR+8|Glass Saint: ward+20|Reglaze: wardR+50 ward+6|Shards: wardgone: shove, stun 1, rush.dmg 40 6 1
The Twelfth Pair|ribs|chain|res+4/lifeP+4|Tempered: res+16 lifeP+8; [unhurt] regenP+2
The Wall That Walks|ribs|spiral|block+1.5/hand+7|Front Rank: [shield] hand+34 armorP+18|Rebuke: block/3: stun 1, cast.any 60
Barbed Wire|ribs|claw|thornP+12/lifeP+4|Skin of Nails: <block*60> thornP+2|Bleed on Me: hurt@.5: bleed 90; thornP+24
Atlas|spine|ring|lifeP+4/dmg+5|Holds It All Up: dmg+18 lifeP+12
Cervical|spine|eye|as+2/dmg+4|Straightened: as+9 dmg+10|Cricked: evade+5 as+6 speed+4
The Slipped Disc|spine|claw|evade+1.5/speed+3|Wrong Angle: evade+8; evade: rush.dmg 14 4 3|Out of Joint: speed+10 as+6
Cauda Equina|spine|chain|dmg+4/res+3|Pith: skills+1 dmg+8
The Cord|spine|spiral|cdr+2/as+2|Reflex: cdr+8 as+8; hurt@5: cool 2|Habit: <nails*12> dmg+2
Bile|gut|ring|acid+10/dot+5|Heartburn: acid+30; [poisoned] dmg+20
The Long Gut|gut|spiral|poison+10/dur+5|Slow Work: dot+34 dur+14|Digested: kill.poison@.5: spread; poison+16
The Appendix|gut|chain|ail+8/poison+6|Something Burst: kill.poison%50: burst 55; kill.acid%50: burst 55
The Ulcer|gut|eye|dot+9/regenP+.2|Eats Its Own: [low] dot+60|Cast-Iron: res+12 dot+20
A Stomach for It|gut|fan|flask+12/lifeP+4|Second Helping: flasks+2 flask+30|Drunk: flask: rush.as 25 8 1, rush.speed 20 8 1|Purge: flask: cast.ground 100, poison 100
The Spleen|gut|claw|acid+8/area+4|Splenetic: acid+22 area+14|Corrode: hit.acid@2: amp; acid+16
The Quickening|grave|ring|call+10/lifeP+3|One More Mouth: calls+1 call+16
The Stillborn Army|grave|fan|call+9/as+2|Drill: [army] as+16 call+10|Forced March: call+30|No Leave: dur+26 calls+1
The Potter's Field|grave|eye|call+8/shadow+6|Dig: kill%14: raise 10|Nothing Rests: <corpses*8> dmg+5
The Umbilical|grave|chain|call+8/leech+.3|Shared Blood: allyhit@.3: heal .6; call+20
Afterbirth|grave|claw|blood+7/call+7|They Die for You: allydie: heal 6, rush.dmg 12 8 5|Bursting: allydie: burst 120
The Midwife|grave|spiral|call+8/word+6|Firstborn: call+36|Labour: cast.call: rush.call 20 8 2, cool .5
Corpse Gas|grave|ring|area+4/shadow+8|It Only Needs a Spark: kill%25: burst 45
The Nail Through It|handR|ring|hand+10/critD+7|Drive It Home: hand+32; crit.hand: amp
The Knuckle|handR|eye|hand+9/hold+5|Haymaker: cast.hand/4: stun .8, echo 50|Backhand: hand+20 as+6
The Trigger Finger|handR|claw|as+3/missile+8|Itch: as+10; hit.missile/10: cast.missile 60|Quick Draw: [fresh] missile+54
The Grip|handR|fan|phys+10/crit+1|Overpower: phys+28|White Knuckles: [still] hand+38|Both Hands: [twin] as+14 hand+14
The Lifeline|handR|chain|hand+8/leech+.4|Palm Reader: leech+1.5; <missing*7> hand+6
The Broken Thumb|handR|spiral|hand+9/area+4|Wide Swing: area+16 hand+18|Follow Through: kill.hand: rush.hand 10 5 6
The Butcher's Palm|handR|ring|phys+8/ail+7|Cleaver: kill.hand%30: burst 60; phys+14
The Open Palm|handL|ring|round+10/dur+5|Keep Them Turning: round+28 dur+18
The Ring Finger|handL|eye|round+8/holy+6|Vow: [warded] dmg+26|Band: cast.round: ward 4; round+18
Ink-Stained|handL|fan|ground+9/dur+4|Long Division: dur+28 ground+12|Groundwork: ground+30|Buried Things: cast.ground/3: echo 40
The Index|handL|chain|line+9/crit+1|Point: line+28; [marked] line+30
The Sinister|handL|claw|shadow+9/word+5|Left-Handed: cast.word/2: cast.any 70|Underhand: shadow+26 evade+5
A Fist Around Nothing|handL|spiral|arcane+8/cost-3|Empty Hand: cost-18|Nothing Left: [dry] dmg+46
Quadriceps|legR|ring|step+10/speed+3|Spring: step+30; step: rush.as 14 4 1
The Runner's Wound|legR|eye|speed+3/evade+1.5|Never There: evade+8 speed+6|Momentum: <speed*60> dmg+.6
The Kneecap|legR|claw|step+9/hold+5|Land Hard: step: stun .8; step+16|Again: step%35: cool 1.5; step+14
The Achilles|legR|chain|evade+1.5/crit+1|The One Weak Place: evade: rush.critD 40 5 3, rush.crit 5 5 3
Shin Splints|legR|fan|dmg+5/speed+2|On the Move: [move] dmg+28|Trail: step: cast.ground 60|Slipstream: speed+14 as+6
From Above|legR|spiral|step+8/phys+7|Falling: step+24 area+14|Twice Fallen: cast.step/3: echo 60
Bedrock|legL|ring|ground+8/armorP+5|Rooted: [still] reduce+12 dmg+22
The Iron Boot|legL|eye|hand+8/hold+6|Stamp: hit.hand%15@1: stun .8; hand+14|Under Heel: [stunned] dmg+40
Gangrene|legL|claw|shadow+8/poison+7|It Spreads: dot+28; kill@.6: spread|Numb: reduce+8 lifeP+6
The Slow Leg|legL|chain|lifeP+5/hand+6|Juggernaut: lifeP+20 armorP+20 speed-6
The Old Break|legL|spiral|lifeP+4/regenP+.25|Set Badly: regenP+1.6; [low] reduce+16|Knits Harder: hurt@4: rush.armorP 20 8 4
Tectonic|legL|fan|ground+9/area+4|Aftershock: cast.ground/3: echo 45|Crust: ground+28|Sinkhole: cast.ground@4: pull; ground+14
Primary Feathers|wingR|ring|missile+10/as+2|Volley: proj+1 missile+10
Static|wingR|claw|light+10/crit+1|Arc: jump+2 light+18|Overcharge: crit.light: rush.light 8 5 6
Hollow Bones|wingR|eye|evade+1.5/missile+7|Weightless: speed+9 evade+5|Kite: [far] dmg+32
The Torn Sail|wingR|fan|light+8/area+4|Thunderhead: light+30|Stormcrow: cast.light/6: echo 70|Lightning Rod: hurt@1.5: cast.any 70
The Quill|wingR|chain|missile+8/critD+8|Barbed: hit.missile%20: bleed 45; missile+16
Ammunition|wingR|spiral|missile+8/cost-3|Never Empty: cost-14 missile+10|Spent Brass: kill.missile/8: cast.missile 90
Fletching|wingR|ring|missile+8/crit+1|Twice Loosed: cast.missile/4: echo 70; missile+12
Powder Burn|wingR|eye|fire+7/missile+7|Point-Blank: [near] missile+48|Shrapnel: kill.missile%30: burst 45; fire+14
Unsinged|wingL|ring|holy+10/lifeP+3|White Heat: holy+30; cast.holy: heal 1
The Pinion|wingL|fan|ground+7/holy+7|Descent: cast.holy/5: echo 60|Judgement: [marked] dmg+32|Dawn: ult+24 holy+14
Down|wingL|eye|ward+3/wardR+8|A Soft Place: ward+12; kill: ward 1.5|Fallen Soft: wardgone: safe 1.5, heal 12
Vow Feathers|wingL|claw|word+8/holy+6|Oathbound: word+22; cast.word: ward 6|Zeal: hit.holy/6: rush.as 4 5 5
The Broken Pinion|wingL|chain|holy+8/lifeP+4|Martyr: [low] dmg+55 reduce+10
The Host|wingL|spiral|call+8/holy+6|Banner: [army] dmg+24 reduce+6|Legion of One: [alone] dmg+30
The Shadow It Casts|root|ring|shadow+10/evade+1|Dark Matter: shadow+30; kill.shadow: rush.evade 3 5 4
Under the Nail|root|claw|crit+1/shadow+7|Where It Is Soft: [fresh] crit+22|From Behind: [stunned] critD+60 crit+6
The Dregs|root|eye|leech+.3/dmg+5|Nothing Left to Lose: [low] dmg+58|Clinging: low: safe 2, heal 15; lifeP+6
Mandrake|root|spiral|poison+8/shadow+8|Nightshade: poison+24 shadow+24|Scream: kill.shadow%12@2: fear 2; shadow+14
The Deep Root|root|chain|dot+8/hold+6|Drawn Down: [marked] dot+46; dot+10
The Worm's Share|root|fan|find+5/regenP+.2|Grave Goods: champion: coin 3, tear 10|Scavenger: orb: heal 2, rush.dmg 5 8 6|Soft Earth: kill%20: tear 6
The Thorn Crown|halo|eye|thornP+12/crit+1|Crown of Thorns: <armor*40> thornP+3|Pricked: hurt: rush.crit 4 5 5
Gilt|halo|ring|find+7/gold+10|Gilded: <find*40> dmg+1.6
The Hair Shirt|halo|chain|res+4/lifeP+4|Penitent: [cursed] dmg+24 find+30
A Halo of Flies|halo|claw|call+8/poison+6|Swarm: calls+1; allyhit%12: poison 60|Crown of Maggots: [army] poison+40
Stained Glass|wingL|spiral|holy+7 light+4/area+3|Rose Window: holy+24 light+24|The Light Comes In: crit.holy/3: cast.holy 60; holy+12
The Long Fall|wingL|ring|step+8/holy+6|First to Fall: step+24 holy+18; step: burn 80
The Moulted Skin|wingR|chain|evade+1.5/res+4|Leaves It Behind: evade@4: safe .8, rush.speed 30 3 1; evade+4
The Weathervane|wingR|ring|light+6 cold+6/dur+4|Turns with It: cast.light: rush.cold 20 6 1; cast.cold: rush.light 20 6 1; area+8
Eclipse|halo|eye|shadow+7/holy+7|Night and Day: cast.holy: rush.shadow 26 6 1; cast.shadow: rush.holy 26 6 1|Corona: arcane+20 shadow+20
The Prism|halo|fan|fire+5 cold+5 light+5|Threefold: cast.fire: rush.cold 24 6 1; cast.cold: rush.light 24 6 1; cast.light: rush.fire 24 6 1|Fourth Colour: <ails*4> dmg+9|White Light: fire+16 cold+16 light+16 arcane+16
Let Them In|halo|spiral|horn+8/dmg+4|Guest Room: horn+26; [frenzied] dmg+26|Possessed Twice: [frenzied] as+16 leech+2
`.trim().split('\n');

/** Stigmata: rules with a price. name | part it hangs from | what it does. Words for each ! rule are in FLAG. */
export const STIGMATA = `
The Open Wound|heart|!bloodmagic; lifeP+15; more.dmg+12
True Hand|handR|!truehand; more.dmg+34
The Empty Chalice|ribs|!chalice; wardR+40
Mind Before Flesh|skull|!mindshield; manaP+25
One Fire|bellows|!onefire; more.fire+18
One Winter|drowned|!onecold; more.cold+18
Glass Heart|heart|more.dmg+45; lifeP-40; reduce-10
The Slow God|legL|more.dmg+55 area+15 as-32 speed-10
The Quick and the Dead|legR|[move] more.dmg+32; [still] more.dmg-30; speed+15
Ancestor's Burden|grave|!proxy; more.call+80
Lone Wolf|jaw|!alone; more.dmg+26 reduce+8
Face to Face|wingR|[near] more.missile+42; [far] more.missile-30
The Long Shot|eyes|[far] more.dmg+34; [near] more.dmg-25
Blood Tithe|jaw|!onlysteal; leech+4 dmg+30
The Headsman|jaw|exec+14; [fresh] more.dmg-15
Last Rites|root|!halfcap; [low] more.dmg+48; reduce+8
The Zealot|throat|!aura; word+30
Echo Chamber|throat|cast/3: echo 65; cdr-25
Chain Reaction|grave|kill%50@.05: burst 80; more.dmg-10
Iron Reflex|ribs|!ironreflex; armorP+20
The Pyre|bellows|!pyre; lifeP+12
The Storm Vessel|wingR|!vessel; light+20
The Orrery|handL|!orrery; round+20
The Wall|ribs|!wall; armorP+20
The Mirror|ribs|!mirror; thornP+60
Famine|gut|!noflask; kill: heal 1.5; regenP+1.5 dmg+20
The Glutton|gut|!glutton; flasks+3 flask+20
Plague Father|gut|!stackdots; ail+20
The Frozen Clock|drowned|hold+60; [chilled] more.dmg+30; [burning] more.dmg-20
The One Behind You|root|!twin; shadow+15
The Stopped Watch|skull|cdr+55 cost+60
Overflow|skull|manaP+70; <manaB*25> dmg+3; lifeP-20
Gravity|legL|tick/3: pull; reduce+10 armorP+15 speed-10
Wanderlust|legR|!freesteps; step+20
Firing Squad|wingR|proj+3 more.missile-22
The One Thing|handR|!onething; crit+5
The Many|spine|!many; cdr+10
Martyrdom|wingL|hurt@.3: smite 5, sig 1; reduce-12 lifeP+15
The Hive|halo|calls+3 more.call-18 call+30
The Alpha|grave|!alpha; call+20
The Godeater|halo|!godeater; find+15
Midas|halo|find+50 gold+100 more.dmg-10; <find*80> dmg+1.2
The Debt|halo|!debt; lifeP+8
The Second Heart|heart|!secondheart; lifeP+10
The Bell of the Hour|throat|!bell; dur+15
The Cannibal|jaw|!cannibal; blood+15
The Candlebearer|wingL|<candles*7> find+18 dmg+7; [cursed] more.dmg+14
The Vow of Silence|handL|!silence; more.dmg+30 ward+10
`.trim().split('\n');
export const FLAG = {
  wardhold: 'Your ward never fades by itself, and what overfills it is kept, up to your whole life', bloodmagic: 'You have no mana. Skills are paid for in blood: a skill costs life instead', truehand: 'You can never strike critically', chalice: 'Half of your life is taken away; one and a half times as much stands around you as ward', mindshield: 'A third of all harm is taken from your mana first', onefire: 'All your damage is fire', onecold: 'All your damage is cold', proxy: 'You do half damage with your own hands', alone: 'You may call nobody', onlysteal: 'Only what you steal and drink heals you', halfcap: 'You cannot be healed above half of your life', aura: 'Every blessing you carry is always upon you. Each keeps an eighth of your mana for itself', ironreflex: 'Your chance to slip blows becomes armour: 6% armour for each 1%', pyre: 'You are on fire. You lose 3% of your life each second, and everything within reach burns for it, harder the more life you have', vessel: 'Walking gathers lightning. After eight metres the next hit lets it all go through everything near', orrery: 'Rings that circle you stay twice as long and grow in number by two; other skills do 15% less', wall: 'Block counts half again, up to 75%. You can never slip a blow, nor run', mirror: 'Your own blows do half damage. Your thorns strike three times as hard, reach everything near you and can be critical', noflask: 'You carry no flasks', glutton: 'Flasks need no time between them. While one works you do 35% more damage', stackdots: 'Hits do 45% less. Bleeding, burning and poison pile up, eight deep', twin: 'Your shadow stands up behind you. Every fourth skill, it does the same at 70% strength', freesteps: 'Leaps and charges need no time to recover. Each costs 3% of your life', onething: 'The skill in your first slot does 80% more damage. All others do 35% less', many: 'Each skill that differs from the last four does 8% more than the one before, up to 48%. Repeat one, and it starts again', alpha: 'You may call only one. It has the strength of all you could have called, and half again', godeater: 'When a champion dies you take what marked it, for 40 seconds', debt: 'Half of all harm is not felt at once but over five seconds. Every kill forgives a quarter of what is owed', secondheart: 'Once every 60 seconds you do not die. You stand up with half your life, and everything near is thrown down', bell: 'A bell only you can hear. Every 12th second your next skill strikes five times', cannibal: 'You eat the dead you walk over: each heals 2% and adds 4% damage for 10 seconds, up to 15 times', silence: 'You cannot use blessings, curses or cries',
};

/** The brands: where each class wakes, and the four arms of its mark, one for each of its schools. at: a part and how far along its first nerve (0..1). small nails come before each. */
export const BRANDS = {
  paladin: { at: ['ribsL', 0, .52], arms: ['holy+9/area+4|Sun Behind the Visor: holy+26; cast.holy/6: cast.any 60', 'block+2/armorP+6|Shieldmate: block+7; block: ward 3, rush.holy 8 6 4', 'hand+9/holy+5|Red Crusade: hand+24; hit.hand/8: smite 4, heal 2', 'ult+7/holy+7|Dawn Comes Anyway: ult+24; ult: rush.dmg 40 10 1, heal 30'] },
  ranger: { at: ['wingR', 0, .45], arms: ['missile+9/crit+1|One Shaft, One Name: crit.missile: rush.critD 12 5 5; missile+20', 'call+9/poison+5|The Pack Eats First: [army] call+30 leech+1', 'ground+9/hold+5|Everything Here Is Bait: [stunned] dmg+30; cast.ground: rush.missile 20 5 1', 'light+7/missile+6|Shot at the Moon: cast.missile/5: cast.any 70; light+16'] },
  wizard: { at: ['skull', 0, .74], arms: ['fire+10|Burnt Eyebrows: fire+22; kill.fire%25: burst 50', 'cold+10|Slow Reader: cold+22; hold: cool 1, mana 4', 'light+10|Finger in the Socket: light+22; crit.light/5: cast.light 70', 'arcane+10|All of It at Once: arcane+22; <cds*6> arcane+7'] },
  necromancer: { at: ['grave', 0, .30], arms: ['phys+7 blood+7|Ossuary: hit.phys/9: burst 50; phys+16 blood+16', 'call+10|Mother of Pearl Buttons: calls+1 call+16; allydie: cool .5', 'word+6 poison+6|Bad Neighbour: [marked] dmg+30; curse: rush.poison 26 6 1', 'call+7 armorP+4|Parade Rest: [army] call+24 reduce+6; call+10'] },
  barbarian: { at: ['handR', 0, .30], arms: ['hand+10/as+2|Red Mist: hit.hand: rush.as 1.5 3 12; hand+14', 'word+8/lifeP+4|Louder: cast.word: rush.dmg 26 8 1, stun .6; lifeP+8', 'ground+7 step+5|The Earth Owes Me: cast.ground/3: echo 50; ground+16', 'blood+9/leech+.4|Drinks First: blood+20; [low] blood+40 leech+3'] },
  dragoon: { at: ['legR', 0, .28], arms: ['hand+8/phys+6|Point First: hand+20; [far] step+20; crit.hand: amp', 'step+10|Never Lands Twice: step: rush.step 18 6 3; step%25: cool 2', 'fire+9/leech+.3|Wyrm at the Table: fire+20 leech+1; kill.fire: rush.fire 6 6 6', 'ground+8/phys+6|A Forest of Shafts: cast.ground/4: echo 70; [stunned] ground+30'] },
  totem_master: { at: ['legL', 0, .26], arms: ['call+9/dur+5|Grove: calls+2 call+10', 'holy+7 call+5|Grandfather Is Watching: allyhit@.5: ward 1; holy+18 call+12', 'light+7 ground+5|Weather in the Hands: light+20; cast.ground/4: cast.any 60', 'arcane+9/evade+1|Half a Step Away: step: safe .6, rush.arcane 28 5 1; arcane+14'] },
  death_knight: { at: ['ribs', 0, .52], arms: ['cold+10|Grave Frost: cold+20; [chilled] hand+30', 'shadow+7 poison+6|It Walks Behind Him: call+26; kill.shadow%20: raise 10', 'blood+8 lifeP+3|No Blood of His Own: leech+1.2 blood+16; low: heal 25', 'hand+7 shadow+6|The Sword Is the One Talking: cast.hand/4: cast.any 60; shadow+18'] },
  arcane_sorcerer: { at: ['handL', 0, .34], arms: ['arcane+10|Starved Star: arcane+22; crit.arcane: rush.arcane 5 5 6', 'ground+9 area+2|Everything Falls: ground+20; cast.ground/4: echo 60', 'shadow+7 ground+5|Dinner Plate, Ocean: tick/5: pull; [near] ground+30', 'arcane+6 line+6|Join the Dots: <curses*2> arcane+14; cast/5: cast.ground 60'] },
  carrion_witch: { at: ['gut', 0, .30], arms: ['poison+9 dot+3|Best Served Late: dot+28; kill.poison@.4: spread', 'shadow+8 call+4|Unkindness: calls+2 shadow+16', 'word+7 shadow+5|Pins: <curses*4> dmg+13; word+10', 'shadow+6 ground+6|Tide Table: tick/9: cast.ground 80; shadow+16'] },
  bard: { at: ['throat', 0, .5], arms: ['word+10/dur+4|Everyone Knows the Words: word+22; cast.word: rush.as 14 8 1', 'round+7 line+5|Feedback: cast.round/3: echo 50; round+14', 'ground+6 evade+1|Misdirection: evade+6; evade: cast.any 60', 'light+7 ult+5|House Lights: ult+20; ult: cast.any 100, cool 4; light+12'] },
  slime_lord: { at: ['gut', 0, .72], arms: ['acid+10|Puddle: acid+20; hit.acid@1.5: poison 60; dur+12', 'call+9/lifeP+3|More of Me: calls+1; allydie: heal 5; call+12', 'hand+7 lifeP+4|Room for One More: <missing*6> armorP+8; lifeP+16 hand+14', 'acid+6 area+3|The First Soup: area+16 acid+14; kill.acid%30: burst 50'] },
  boomerang_knight: { at: ['handR', 0, .62], arms: ['missile+10|It Comes Back: hit.missile/8: cool 1; missile+20', 'hand+8 as+2|Edge Alignment: as+10 hand+16; [twin] crit+5', 'area+3 phys+6|Tailwind: speed+12; <speed*50> area+.5', 'round+10|Eight Moons: round+20 dur+16; cast.round: rush.evade 5 6 2'] },
  lancer: { at: ['wingL', 0, .52], arms: ['line+7 hand+6|Through and Through: line+20 hand+14; crit.line: amp', 'block+2 thornP+8|Shieldwall of One: block+6 thornP+30; block@.5: spikes 100', 'call+7 word+5|The Order Still Rides: call+20; cast.word: rush.call 24 8 1', 'holy+8 missile+4|Noon: holy+20; [full] holy+26'] },
  dragon_knight: { at: ['bellows', 0, .48], arms: ['fire+10|Pilot Flame: fire+20; hit.fire/10: burst 60', 'armorP+7 thornP+7|Hide: armorP+20 thornP+30; [bloody] fire+20', 'call+7 fire+5|Clutch: calls+1 call+14; [army] fire+20', 'fire+5 arcane+6|Something Older: [form] dmg+30 reduce+8; dur+18'] },
  gunner: { at: ['wingR', 0, .86], arms: ['missile+8 as+2|Full Magazine: as+10 missile+14; [still] as+10', 'fire+8 area+3|Shorter Fuse: cast.fire/4: echo 60; area+10', 'call+9/dur+4|Spare Parts: calls+1; allydie: cast.any 90; call+14', 'line+5 ground+6|Danger Close: [near] dmg+26; kill%20: burst 50'] },
  monk: { at: ['spine', 0, .40], arms: ['hand+9 as+2|A Hundred and One: hit.hand/12: cast.hand 80; as+8', 'holy+8 regenP+.2|Quiet: [unhurt] holy+30 regenP+2; holy+10', 'fire+6 step+6|Tiger, Tiger: step: rush.hand 24 5 1; kill.fire: cool .4', 'holy+7 round+5|Seven Doors: sig+24; sig: heal 15, rush.dmg 30 8 1'] },
  rogue: { at: ['root', 0, .62], arms: ['crit+1 blood+7|Between the Third and Fourth: [fresh] crit+16 critD+30; blood+14', 'shadow+8 evade+1|Nobody Did It: evade+6; evade: rush.critD 40 5 1; step: rush.evade 10 3 1', 'missile+8 crit+1|Drawer of Knives: proj+1; crit.missile%20: cast.missile 60', 'blood+9 ail+4|Arterial Script: ail+30; [bleeding] critD+34; kill.blood@.5: spread'] },
  ninja: { at: ['legR', 0, .70], arms: ['hand+7 critD+7|One Breath: crit.hand: cool .4; hand+16 critD+16', 'shadow+9 evade+1|Nine Selves: evade: cast.any 60; shadow+18', 'missile+7 poison+5|Full Sleeves: cast.missile/4: echo 60; hit.missile%12: poison 80', 'step+6 fire+5 light+5|Weather Report: cast.step: rush.dmg 22 5 2; fire+14 light+14'] },
  vampire: { at: ['heart', 0, .42], arms: ['blood+10|Vintage: blood+22; <missing*7> leech+.4; [bleeding] blood+16', 'shadow+9 evade+1|The Guest Is Already Inside: shadow+18; [low] evade+14; step: rush.evade 10 3 1', 'hand+7 blood+6|Good Manners: evade+4; evade: cast.hand 90; hand+16', '[form] dmg+10; blood+6|What Waits: [form] dmg+34 leech+3; sig+20'] },
};
