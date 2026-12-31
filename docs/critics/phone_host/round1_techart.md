### menus (lan, online): 7 REJECT
Works: iPhone and iPad show the whole menu at once, one clear red button to host, "up to 4" in the first line, every button about 46 px high.
1. [must] `host_land_online` y 350-372, `host_land_lan` y 360-372: the frame cuts straight through the party code field and the top of Join, and through the top edge of Back. No fade, and Back is out of sight in both. The guide forbids a cut by the iron and wants what acts pinned → at `max-height:520px` let an inner box scroll (with the fade of `hud.flow()`) and keep Back outside it as a fixed foot; or set the online menu in two columns there (host left, join right) as `.v2auth` already does.
2. [should] all six, "Party password", "Party code": placeholder #757575 on #090404 is 4.4 to 1, just under the 4.5 of the guide, and a cold grey among warm ones → `.v2panel input::placeholder { color:var(--dim); opacity:1; }`.
3. [should] `host_iphone_online` x 43-63, y 296-316 and 502-522 (same on iPad and land): the two check boxes are plain white browser squares, the brightest things in the menu → `appearance:none`, ground #090404, 1 px `--edge`, a gold tick when set; the row stays 44 px.
4. [should] `host_iphone_online` y 332-432: one password field between Host and Join; nothing says that it serves both → placeholder "Password, to host or join (optional)".

### hall with the invite badge (hall, hallfull): 8.5 APPROVE
Works: code and head count are read at once, the badge clears the hero's head, Title and Saves on all three screens, and is 44 px high.
1. [should] `host_iphone_hall`, `host_iphone_hallfull` x 118-272, y 18-32: only 2 to 3 px between the letters and the iron on either side; a code with more wide letters (W, M) will break into two lines → `padding:3px 8px`, `max-width:52vw`, or drop the word to "Invite" over the code in two intended lines.
2. [should] `hallfull`, all three: at 4/4 the badge still says "Invite" though nobody else can come in → "Party full · 4/4", the touch still opens the panel.

### invite panel (invite, invitefull, fightpanel): 7 REJECT
Works: the iPad is exemplary; the QR code is large, on white with its quiet edge; "Send invite" is the right first button; on its side the code stands beside the buttons.
1. [must] `host_land_invite`, `host_land_invitefull`, `host_land_fightpanel` y 320-375: the way back ("Choose character", "Return to game") is below the edge, in the last one while a fight goes on. In the two full ones the panel ends neatly under the first guest, so it looks complete: the host sees two of four players and no way out → pin a foot with "Return to game" and "End party" side by side (46 px), scroll only what is above it, and fade the lower edge while there is more.
2. [must] `host_iphone_invitefull`, `host_iphone_fightpanel` y 783-830: "End party" is wholly below the edge, and the red button sits exactly on the frame, so it reads as the last thing in the panel; nothing says that it scrolls → the same pinned foot with both buttons in one row; it saves 54 px as well. Rows of 59 px may go down to 48 (`li` padding 2px 5px, the button keeps its 44).
3. [should] `host_land_invitefull` y 298 against y 347 (also `fightpanel`): the first player begins at x 300, the second at x 114, because the list flows round the floated picture → a grid of two columns, picture left, everything else right.
4. [should] all full ones, "Ready" and "Remove": both gold Cinzel, 14 px apart, one a state and one a deed that also locks the party → "Ready" in `--dim`, "Remove" on a small dark chip or in `#ef8474`.
5. [should] `host_iphone_invitefull`, `host_land_invitefull`: at 4/4 "Send invite" is still the loud red button → dim it and say "Party full".

### party badge in a fight (fight, badge_*): 8 APPROVE
Works: beside the map upright, under the seals on its side; it touches neither the longest name, the guardian's bar nor a button, and leaves the fight free. Text is bone on near-black, the delay 8.7 to 1.
1. [should] `badge_390x844` x 233-273, y 45-55: "148 ms" has 1 px to the iron on either side; four figures will run over it → from 1000 on write "1.2 s", or hide "ms" in the narrow badge and go to 12 px.
2. [should] `badge_390x844_says` x 116-279, y 178-219: "Waiting for / host…" breaks with one word on the second line though there is room up to the buttons → `max-width:56vw` and `text-wrap:balance`.
3. [should] `badge_1112x834` x 777-800, y 66-74: the badge's upper left corner stands directly under the skull of the guardian's bar, which itself lies on the bag button (that is older than this work) → at 780 to 1200 px wide and over 520 high set the badge 8 px lower, and end the bar before the bag.
Seen only at 390x844: a message on its side and on the iPad. Not judged.

## Across all of them
1. [must] `.v2panel` scrolls as a whole, frame and all: no fade, no pinned foot, so on a phone held sideways, and upright with a full party, the way out is hidden and buttons are cut by the iron. One cure in `dialog()` (inner scrolling box, fixed foot) heals both rejected items.
2. [should] A full party looks like one that still seeks players: "Invite" and the red "Send invite" remain at 4/4.
3. [should] Browser defaults show through: white check boxes, grey placeholders.
4. [should] Narrow badges have 1 to 3 px between letters and iron; give them 6.
