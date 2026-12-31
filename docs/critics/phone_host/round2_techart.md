### menus (lan, online): 8 APPROVE
Works: the old [must] is gone: "Back" stands whole at the foot of both sideways menus, nothing is cut by the iron any more; the check boxes, the placeholders and "Password, to host or join (optional)" now belong to the game.
1. [should] `host_land_online` x 109-735, y 295-308: the fade runs through the lower edge of the password field, which looks like a field without a floor; nothing else says that the party code, Join, the relay and the public list lie below → at `max-height:520px` put "Play solo online" and "Host a game" side by side in one row (54 px saved): the whole password field and the top of the code row then show.

### hall with the invite badge (hall, hallfull): 8.5 APPROVE
Works: there was no [must]. 7 to 9 px of air on either side of the letters, one line on all three screens, "Party full · 4/4" says what is so, and the hero's head stays free.
1. [should] `host_ipad_hall` (badge, "TMHQ P95K"; also "6DQ2" and "HQLS"): the tail of Cinzel's Q runs under the next sign and fills the gap, so that it reads "TMHQ_P95K" → set the code alone in Alegreya Sans 700, as the panel does.

### invite panel (invite, invitefull, fightpanel): 8 APPROVE
Works: both old [must] are gone: the way back and "End party" stand side by side in a fixed foot on every screen, upright the full party fits whole, and on its side all four players are seen beside the code. The list has its own column; "Ready" is quiet, "Remove" is a deed.
1. [should] `host_land_invitefull`, `host_land_fightpanel` x 298-732, y 299-302: of the next row of buttons only the upper 2 to 3 px look out, two stray grey lines that do not read as "there is more" → `li:has(.v2kick)` stays at 44 px, but take 12 px from the head (code and "Public party" in one line), so that a readable piece of the buttons shows; or let the fade begin at the last line of the list.
2. [should] all full ones, "Copy invite link" beside "Party full": the link still looks useful although nobody can come in → dim it at 4/4 as well.
3. [should] `host_iphone_invitefull` x 275-338, y 530-645: "Remove" stands 4 px further right in the row with two lines than in the others, and in none does it end where "Host" ends → `.v2kick { flex:none; padding-right:0; }`, `.v2players small { flex:none; }`.
The code picture at 160 px was not seen: the pictures still show 170, with a grey lower edge at y 291-297. By the numbers in `css/party.css` it ends above the fade.

### party badge in a fight (fight, badge_*): 7 REJECT
Works: there was no [must] in round 1. At 390 px and wider it touches nothing, the message stands in one line on every screen, and from 1000 ms on it writes seconds.
1. [must] `badge_360x740`, `badge_360x740_says` x 173-188, y 18-55: the hero's name is sawn off in the middle of a letter ("Maximilian Asl"), and so is the "o" of "Halo"; with a message up it is cut although the place beside it is empty. The rule for `max-width:389px` in `css/party.css` (line 69) does it, so every iPhone 375 px wide is under it too, for as long as the party lasts → (a) exclude `.v2says` in both `:has()`; (b) with the badge there, set the name smaller until it fits, 13 px at the least, and what is still too long gets `white-space:nowrap; text-overflow:ellipsis` on the name itself, never a bare `overflow:hidden` on the column; (c) hide the word "Halo" there, or put it under its gauge; (d) without "ms" the badge can be 52 px wide, which gives 8 px to the name.
2. [should] STILL `badge_1112x834`, `badge_1112x834_says` x 777-800, y 66-72: 1 to 2 px between the lowest spike of the guardian's skull and the badge; the bar itself lies over the bag button (older than this work) → badge 8 px lower at 780 to 1200 px wide and over 520 high; end the bar before the bag.
3. [should] `badge_740x360_says` x 470-502, y 107-109: 2 to 3 px between the same spike and the message → top +112 px instead of +108.

## Across all of them
1. [must] A hard `overflow:hidden` in place of a layout that fits: the hero's name on phones under 390 px.
2. [should] On its side the fade falls across a field or a row of buttons instead of between two lines (`host_land_online`, `host_land_invitefull`, `host_land_fightpanel`); the guide wants it to begin where a line ends.
3. [should] Iron and spikes 1 to 3 px apart at the guardian's bar (1112x834, 740x360).
