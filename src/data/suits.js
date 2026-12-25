// What a suit gives for two, four and six of its pieces, whoever wears them. Two is a habit, four bends how one fights, six is a rule of its own.
// Six of one, four and two, or two and two and two should come out near each other: tools/tests/builds.mjs measures it. Language: power.js.
const S = `
paladin_pilgrim|lifeP+8 regenP+.3|hurt@5: ward 10; armorP+20|low: heal 30, safe 1.5; more.dmg+20 reduce+10
paladin_dawnguard|hand+25|hit.hand/6: heal 2, smite 2|cast.hand/3: echo 90; more.hand+45
paladin_reliquary|round+25 dur+15|cast.round: rush.holy 30 8 2|kill.holy%25@.2: burst 60; more.round+60 area+20
paladin_cathedral|block+8|block@.4: ward 5, spikes 120|[shield] more.dmg+55; <block*60> thornP+4 dmg+1
paladin_bluewindow|word+25 cdr+8|cast.word: rush.dmg 30 10 2, heal 6|!aura; [warded] more.dmg+45; ward+15
paladin_seraph|ult+25 holy+15|step: rush.holy 45 5 1, safe .5|ult: cast.holy 120, cool 6; more.holy+45
paladin_candlemartyr|ail+20 dur+12|kill.holy%30: burst 55, heal 3|[low] reduce+15; <ails*5> dmg+16; more.holy+35
paladin_ossuarian|thornP+3 lifeP+6|kill@.4: ward 8, spikes 90|!wardhold; [warded] more.dmg+45 armorP+25; ward+20
paladin_blacksun|holy+12 fire+12|cast.holy: rush.fire 45 6 1; cast.fire: rush.holy 45 6 1|kill.fire%30: burst 80; more.holy+30 more.fire+30; crit.holy@.5: burn 90
ranger_poacher|missile+18 speed+4|[fresh] missile+70|[far] more.missile+35; kill.missile: rush.speed 6 4 4
ranger_leafcloak|call+25|[army] missile+45 leech+1|calls+2; allyhit/6: cast.missile 70; more.call+50
ranger_whitehart|evade+6 speed+6|evade@.5: cast.missile 80|[unhurt] more.dmg+60; evade: rush.crit 6 6 4
ranger_roseflight|ail+20 poison+15|hit.missile%25: bleed 60, poison 60|[bleeding] more.missile+40; kill@.3: spread
ranger_orchid|light+20 area+6|cast.missile/5: cast.light 100|crit.light/3: again 60; more.light+55
ranger_thornqueen|ground+25 hold+15|cast.ground: rush.missile 40 6 1|cast.ground/2: echo 80; [stunned] more.dmg+45
wizard_cartographer|manaP+15 area+6|<cds*6> dmg+7|cast/6: echo 90, cool 1; more.dmg+20
wizard_inkwarden|line+25|cast.line: ward 6, mana 3|jump+3 more.line+50; cast.line/4: echo 60
wizard_compassrose|fire+10 cold+10 light+10|cast.fire: rush.cold 50 6 1; cast.cold: rush.light 50 6 1; cast.light: rush.fire 50 6 1|<ails*4> dmg+20; more.dmg+35
wizard_midnightatlas|cold+25 hold+15|hold@.5: cool 1.2, ward 5|[chilled] more.dmg+50; hit.cold%8@1: freeze 1.2
wizard_lostcity|fire+25 ail+15|kill.fire%35: burst 70|more.fire+50; cast.fire/5: echo 100; area+12
wizard_foldedsky|step+20 cdr+10|step: rush.arcane 60 6 1, cool 1|cast.arcane/3: echo 80; [move] more.dmg+30
necromancer_archivist|call+15 lifeP+6|allydie@.5: heal 5, cool .5|<allies*12> dmg+4 reduce+1; more.call+25
necromancer_bonelace|phys+25 armorP+10|hit.phys/7: burst 70|more.phys+50; <armor*40> phys+3
necromancer_indexer|word+30|curse: rush.dmg 12 8 4|<curses*4> dmg+28; curse@.2: cast.any 60
necromancer_waxseal|poison+25 dot+10|kill.poison@.3: spread, burst 40|[poisoned] more.dmg+40; dot+60 dur+20
necromancer_vertebral|blood+25 leech+1|<missing*7> blood+9|hurt@.8: cast.blood 90; more.blood+50; [low] reduce+15
necromancer_ledgerlord|calls+1 call+15|allydie: raise 12; [army] more.call+25|calls+3 more.call+35; <allies*16> as+1.5
barbarian_pitborn|hand+18 lifeP+6|[crowd] hand+45 leech+1.5|<foes*8> dmg+9 reduce+2; more.hand+15
barbarian_whitebear|lifeP+15 regenP+.5|[bloody] armorP+40 dmg+25|hurt/4: cast.any 110; more.dmg+40; <missing*7> reduce+3
barbarian_prizefighter|as+8 hand+12|cast.hand/3: stun 1, rush.as 10 4 3|[stunned] more.hand+60; hit.hand%20: stun .6
barbarian_glacierheart|cold+20 ground+15|cast.ground: chill, rush.ground 30 6 2|cast.ground/3: echo 90; more.ground+50; [chilled] dmg+30
barbarian_icebreaker|crit+4 critD+20|crit.hand/4: echo 70|<crit*60> critD+2; more.hand+40; [chilled] crit+12
barbarian_frostplume|word+30 dur+15|cast.word: heal 10, rush.dmg 40 10 1|cast.word/2: echo 100, cool 3; more.dmg+45
dragoon_cliffporter|step+22|step: rush.dmg 24 4 2|more.step+45; step%30: cool 2.5
dragoon_skyshrine|light+20 step+12|cast.step: rush.light 60 6 1|cast.step/2: cast.light 120; more.light+50
dragoon_whitecrane|evade+6 speed+6|step: rush.evade 15 4 1, heal 3|evade@.4: cast.step 80, cool .5; more.dmg+45
dragoon_bellwing|ground+20 hold+15|cast.ground/3: echo 80|[stunned] more.dmg+55; cast.ground@2: stun 1
dragoon_heavenfall|area+12 step+12|cast.step/3: echo 100|kill.step%50: burst 60; more.step+65
dragoon_bloodwyrm|fire+20 blood+20|[burning] leech+3 dmg+30|[form] more.dmg+40; kill.fire: rush.dmg 5 8 10; hit.fire%15: bleed 60
totem_master_carver|call+18 dur+15|cast.call: rush.call 30 10 2|calls+2 more.call+30; [army] reduce+10
totem_master_riverbark|regenP+.8 lifeP+8|[army] regenP+1.5 call+30|heal; allyhit/5: ward 3, cast.any 50; more.call+30
totem_master_maskbearer|word+30 shadow+10|curse@.5: cast.arcane 90|[marked] more.dmg+50; curse: rush.dmg 14 8 4
totem_master_moonfeather|arcane+25 evade+5|step: cast.arcane 90, safe .6|cast.arcane/3: echo 80; more.arcane+50
totem_master_spiritwing|call+15 holy+15|allyhit@.4: heal 1, ward 1|allydie: burst 200, heal 8; more.call+50; calls+1
totem_master_stormantler|light+25 area+6|cast.ground: cast.light 70|crit.light@.3: again 40; more.light+55
death_knight_honourguard|armorP+15 hand+12|hurt@4: ward 14, rush.hand 40 6 1|[warded] more.dmg+40; block+8 reduce+8
death_knight_coffinlid|lifeP+10 blood+15|low: heal 40, ward 30|<missing*7> dmg+12; more.blood+40 leech+3
death_knight_nightvigil|shadow+25|cast.shadow/4: echo 80|kill.shadow%25: raise 12; more.shadow+50
death_knight_hourglass|cold+20 hold+20|hold@.5: rush.dmg 18 6 4|[chilled] more.dmg+55; tick/7: freeze 1.2
death_knight_drownedking|cold+15 round+20|cast.round: heal 4, chill|cast.round/3: echo 100; more.cold+50 area+15
death_knight_ribvault|call+20 poison+15|[army] hand+45|calls+2 more.call+45; allyhit%15: poison 90
arcane_sorcerer_orrerykeeper|round+20 arcane+12|cast.round: rush.arcane 35 8 1|!orrery; more.round+35
arcane_sorcerer_crimsoncourt|fire+20 blood+10|[burning] arcane+45|cast.fire/3: cast.arcane 110; more.fire+45
arcane_sorcerer_monocle|crit+4 critD+25|crit@.5: mark, mana 3|[marked] more.dmg+40; <crit*60> critD+1.5
arcane_sorcerer_planetarium|ground+25 area+8|cast.ground/4: echo 100|more.ground+55; cast.ground@2: pull
arcane_sorcerer_violetshard|shadow+25|[near] shadow+50 reduce+6|kill.shadow@.2: burst 60; more.shadow+50
arcane_sorcerer_starcrescent|line+25 mregenP+15|curse: cast.line 90|jump+2; cast.line/3: echo 90; more.line+45
carrion_witch_crowwife|call+15 shadow+12|cast.shadow: rush.call 35 8 1|calls+2; allyhit%20: bleed 80; more.call+30
carrion_witch_ravenmantle|shadow+20 evade+6|evade@.5: cast.shadow 90|step: safe 1, rush.shadow 80 6 1; more.shadow+45
carrion_witch_gravelace|word+30|<curses*4> dmg+18|curse@.3: cast.any 80; [marked] more.dmg+40
carrion_witch_plaguebell|poison+25 dot+12|tick/6: poison 150, stun .6|!stackdots; more.dot+0; ail+60 dot+60
carrion_witch_mothqueen|light+15 poison+15|[poisoned] crit+10 critD+40|kill.poison: rush.dmg 6 8 10; more.poison+45
carrion_witch_ossuary|call+20 phys+15|kill%18: raise 14|<corpses*10> dmg+9; more.dmg+30; kill%30: burst 60
bard_tragedian|word+20 dur+12|cast.word: rush.dmg 24 8 2|<foes*8> dmg+7; more.dmg+30; low: cast.any 150, heal 20
bard_ruffmaster|as+7 evade+4|cast/8: echo 100, mana 6|!many; more.dmg+25; as+10
bard_scorebearer|cdr+10 manaP+12|<cds*6> dmg+7|cast.word/2: cool 3, echo 100; more.word+0 more.dmg+45
bard_pipeorgan|round+25 area+8|cast.round: stun .7|cast.round/2: echo 80; more.round+50; [stunned] dmg+40
bard_grandfan|call+20 light+15|[army] light+45 as+8|calls+2; ult: rush.dmg 90 10 1, cast.any 150; more.dmg+30
bard_violoncello|line+25 dur+10|cast.line/4: echo 90|jump+3 more.line+55; hit.line@.3: amp
slime_lord_runaway|acid+18 lifeP+6|kill: rush.acid 5 6 8|[full] more.dmg+30; <missing*7> armorP+12; acid+30
slime_lord_rustbucket|armorP+20 thornP+20|hurt@.4: spikes 100, poison 120|<armor*50> thornP+5; more.dmg+25; thornP+150
slime_lord_bellglass|call+20|allydie: burst 150|calls+3 more.call+40; allydie@.2: heal 6, cool .4
slime_lord_specimen|fire+12 cold+12 light+12|<ails*4> dmg+16|hit%12@.2: burn 60, chill, poison 60; <ails*4> dmg+14; more.dmg+20
slime_lord_overflow|ground+25 dur+15|cast.ground: rush.area 12 8 2|cast.ground/3: echo 100; more.ground+50
slime_lord_tidecrown|hand+20 lifeP+10|[form] hand+45 leech+2|[form] more.dmg+45; dur+30; kill.hand: heal 2, rush.hand 6 8 8
boomerang_knight_falconer|missile+18 critD+15|hit.missile/9: again 70|more.missile+35; crit.missile/5: cast.missile 90
boomerang_knight_courier|speed+10 missile+10|[move] as+15 missile+30|<speed*60> dmg+1.8; [move] more.dmg+25; step: cast.missile 100
boomerang_knight_whitefeather|evade+7|evade@.5: ward 6, rush.dmg 30 5 2|[unhurt] more.dmg+55; evade%50: cast.any 100
boomerang_knight_peregrine|hand+20 as+6|crit.hand/3: cast.missile 90|cast.missile: rush.hand 40 6 2; cast.hand: rush.missile 40 6 2; more.dmg+30
boomerang_knight_tealstorm|light+20 ground+15|cast.ground/3: echo 80|kill.light%30: cast.light 80; more.light+50 area+12
boomerang_knight_mooncrescent|round+25|cast.round: rush.crit 10 8 1|!orrery; more.round+40; [near] dmg+35
lancer_gatewarden|block+6 armorP+12|[still] reduce+10 dmg+30|[still] more.dmg+45; hurt/6: cast.line 130
lancer_whitegate|holy+20 word+15|cast.word: rush.holy 45 10 1, ward 8|more.holy+45; cast.holy/4: echo 90; heal
lancer_siegetower|line+25|cast.line/4: echo 80|more.line+55; hit.line%12@.5: stun 1, burst 40
lancer_portcullis|thornP+30 block+5|block: spikes 80|!mirror; block+8 thornP+120
lancer_cathedralwall|call+25|[army] block+8 reduce+6|calls+2 more.call+45; block/3: cast.call 100
lancer_lastbastion|ward+12 lifeP+8|wardgone: stun 1.5, cast.any 150|[warded] more.dmg+50; kill: ward 2; wardR+60
dragon_knight_scalesmith|armorP+15 fire+12|<armor*30> fire+2.5|<armor*50> thornP+3 dmg+1.5; more.fire+25
dragon_knight_emberscale|fire+25 ail+15|hit.fire%20@.3: burn 100|[burning] more.dmg+45; kill.fire@.3: spread
dragon_knight_wyrmpriest|word+20 arcane+20|cast.word: cast.fire 100|[form] more.dmg+50; dur+40 cdr+12
dragon_knight_furnaceheart|lifeP+12 fire+12|hurt@1: burn 200|!pyre; more.fire+35 lifeP+20
dragon_knight_jadewyrm|step+20 evade+4|step: rush.fire 50 5 1|cast.step/2: echo 100, cast.fire 80; more.step+45
dragon_knight_dragonqueen|call+25|cast.fire: rush.call 40 8 1|calls+2 more.call+45; allyhit%20: burn 80; [army] fire+40
gunner_powdermaster|missile+16 as+5|hit.missile/12: burst 60|[still] more.missile+40; kill.missile: rush.as 3 5 8
gunner_bellowspack|fire+22 area+6|cast.fire: rush.missile 40 6 1|kill.fire%40: burst 70; more.fire+45
gunner_whitepowder|cold+15 light+15|cast.missile/6: cast.line 100|jump+2; [chilled] more.dmg+40; cast.line/3: echo 80
gunner_blackcartridge|crit+4 critD+25|crit.missile@.4: again 30, mana 2|[fresh] more.dmg+45; crit.missile/3: echo 70; critD+50
gunner_brassboiler|call+25 dur+10|[still] as+12 call+30|calls+2 more.call+50; allyhit/8: cast.fire 80
gunner_redbattery|line+20 ult+20|ult: cast.any 120, rush.as 30 10 1|more.line+45; cast.line: smite 6, cool .6; ult+40
monk_mendicant|hand+16 regenP+.4|hit.hand/8: heal 3, cool .3|[alone] more.dmg+40; [crowd] reduce+15 as+12
monk_temple|round+22 holy+10|cast.round: stun .8, ward 5|cast.round/3: echo 100; more.round+50 area+12
monk_sunscroll|holy+22 word+12|cast.word: rush.holy 40 10 2|more.holy+50; sig: cast.holy 150, heal 15; sig+20
monk_pinegarden|evade+7 res+6|evade: rush.hand 14 5 4|evade@.4: cast.hand 110; more.hand+40; evade+8
monk_cloudstep|speed+8 step+18|step: rush.as 25 5 1|[move] more.dmg+35; step: cast.any 90, cool .6
monk_goldenlotus|fire+22 hand+10|cast.fire: rush.hand 45 6 1|kill%30: burst 60; more.fire+30 more.hand+25; hit.hand%20: burn 80
rogue_nightblade|crit+4 hand+10|[fresh] critD+80|[fresh] more.dmg+50; kill: rush.critD 14 6 6; step: rush.crit 20 3 1
rogue_ashcoat|evade+7 shadow+12|evade@.5: cast.shadow 90|step: safe 1.2, rush.critD 100 5 1; more.shadow+45
rogue_tealshade|poison+20 missile+12|hit.missile%30: poison 90|!stackdots; ail+50 dot+50 more.poison+30
rogue_rustfang|blood+22 ail+15|hit.blood%30: bleed 90|[bleeding] more.dmg+45; kill.blood@.3: spread, tear 5
rogue_bladewing|missile+18 proj+1|crit.missile/4: cast.missile 90|proj+2 more.missile+35; kill.missile/6: again 100
rogue_violetvenom|area+8 blood+14|kill.blood%30: burst 60|<foes*8> dmg+8; more.blood+40; [crowd] leech+3
ninja_shadow|shadow+18 speed+5|cast.shadow/4: echo 80|!twin; more.shadow+30; evade+6
ninja_ironthread|line+20 hold+15|hold@.5: rush.dmg 20 6 3|[stunned] more.dmg+55; cast.line: stun .8, pull
ninja_crescent|hand+20 critD+20|crit.hand/3: echo 80|more.hand+45; crit.hand@.3: cool .6; <crit*60> critD+1.5
ninja_mossghost|poison+20 missile+15|hit.missile%25: poison 100|[poisoned] more.dmg+40; cast.missile/3: echo 80
ninja_hornedmoon|step+22 light+10|cast.step: cast.light 80|more.step+45; step: rush.dmg 40 5 2; step%30: cool 2
ninja_oni|fire+20 round+15|cast.fire: rush.round 50 8 1|[crowd] more.dmg+45; kill.fire: rush.fire 6 8 8; low: rush.dmg 120 8 1
vampire_communicant|blood+18 leech+.6|kill.blood%20: tear 4|<missing*7> blood+10; more.blood+30; orb: sig 1
vampire_nightveil|shadow+20 evade+5|evade: rush.blood 20 5 3|[low] evade+25 more.dmg+30; step: safe 1, rush.shadow 60 5 1
vampire_batlord|call+20 shadow+12|allyhit@.3: heal 1|calls+3 more.call+40; cast.shadow/3: cast.call 100
vampire_bloodglass|!bloodmagic; blood+30|[low] leech+4 blood+40|more.blood+55; hurt/5: cast.blood 120; regenP+1
vampire_roseduke|hand+20 critD+20|evade: cast.hand 100; evade+6|hit.hand/7: echo 90; more.hand+45; [bleeding] crit+12
vampire_firstcommunion|sig+25 dur+12|[form] leech+3 as+15|[form] more.dmg+60; sig+40; kill: rush.dur 2 10 10
`.replace(/; heal(\||\n|$)/g, '; regenP+1$1').replace(/\|heal; /g, '|regenP+1; ').replace(/; more\.dot\+0|more\.word\+0 /g, '');
export const SUIT_GIFTS = {};
for (const l of S.trim().split('\n')) { const [id, ...gifts] = l.split('|'); SUIT_GIFTS[id] = { id, name: '', gifts }; }
