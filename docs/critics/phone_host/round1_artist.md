# Phone and tablet as host, round 1: the Character Artist

Judged from pictures only. Sheet: `css/party.css`. The px are those of the picture named.

### (a) The two menus (lan, online): 7 REJECT
Works: iron, red plate and blackletter belong to this game; upright on the iPhone and on the iPad everything is whole, evenly spaced and readable.
1. [must] `host_land_online` y 352-372 and `host_land_lan` y 361-372: the lower iron cuts through the content. Online, the code field and the red Join are sliced through the middle; on the LAN menu 10 px of the Back plate lie on the frame like a second rail. The guide forbids exactly this, and Back, the only way out drawn, is never seen → in `@media(orientation:landscape) and (max-height:520px)`: `.v2lobby h2{font-size:26px} .v2lobby h2::after{height:18px} .v2lobby .v2intro,.v2lobby .host{margin-bottom:6px} .v2lobby{width:min(700px,calc(100vw - var(--sl) - var(--sr) - 24px))}`, and pin Back: `position:sticky; bottom:-14px; z-index:1; background-color:var(--deep); box-shadow:0 -14px 14px var(--deep)`. LAN should then fit whole; Online scrolls under a fade and not under iron.
2. [should] `host_*_online`, the two boxes (iPhone 43,296 and 43,502; iPad 209,439 and 209,644; land 214,262): pure white browser squares, the brightest thing on the panel → `.v2lobby .v2check input{appearance:none;background:#090404;border:1px solid #855b35}`, `:checked{background:#9c2922}` with a bone tick; keep the focus ring.
3. [should] `host_iphone_online` y 332-432: the password (for hosting) stands 8 px over the code (for joining), so the two read as one form → 16 px and a `1px solid var(--edge)` line between them.

### (b) The hall with the invite badge (hall, hallfull): 8 APPROVE
Works: the code is legible at once, the hero's head stays free in all three shapes, and 1/4 to 4/4 moves nothing else.
1. [should] `host_iphone_hallfull` x 111-279, y 5-47: the letters stand 2 to 5 px from the iron on both sides, tight beside the air above and below → in `@media(max-width:780px)` `.partyBadge.v2selecting{padding:1px 8px}`, `max-width:50vw`; there is free room from x 75 to 334.

### (c) The invite panel (invite, invitefull, fightpanel): 6.5 REJECT
Works: code, picture to scan and buttons are in the right order; the picture beside the buttons on a phone on its side is the right idea; the iPad is whole.
1. [must] `host_land_invite`, `_invitefull`, `_fightpanel`, y 340-375, and `host_iphone_invitefull`, `_fightpanel`, y 783-830: what matters most is outside the frame and nothing says so. On its side Choose character / Return to game and End party are missing in all three, and two of the four players in the full ones; in `host_land_invite` the top of the red plate lies on the frame as a stray doubled rail (x 112-732, y 363-370). Upright with four players the red plate sits on the lower iron and End party is gone without a trace → wrap the last two buttons in one `.v2foot` (one row of two when `max-height:520px`) with `position:sticky; bottom:-14px; padding:6px 0 10px; background:var(--deep); box-shadow:0 -14px 14px var(--deep); z-index:1`. Upright also `.v2panel .v2qr{width:min(150px,38vw)}` and `.v2players li{padding:2px 5px}`.
2. [must] `host_land_invitefull` and `_fightpanel`, y 298 against y 347: the list breaks round the picture. The first player begins at x 300, the second at x 114, so one table has two left edges → give the panel two columns in place of the float: `display:grid; grid-template-columns:170px 1fr; column-gap:16px`, the picture in column 1 over all rows, buttons, list and hint in column 2 (heading, code and foot `grid-column:1/-1`).
3. [should] all full panels, "Ready" beside "Remove" (iPhone x 218-338, y 568-687): a state and a deed in the same gold and the same face; on the iPhone the first row also stands 4 px right of the others (281 against 277) → `.v2players small{color:#cdb893}`; `.v2players .v2kick{flex:0 0 auto;padding:8px 6px;text-decoration:underline;text-underline-offset:3px}`, name `flex:1;min-width:0`.
4. [should] `host_*_invitefull`, `_fightpanel`: at 4/4 Send invite is still red, a second red plate for something that can bring nobody in → when full, the dark `chip` plate, and say "The party is full".
5. [should] heading in all of them (iPhone 124,50): the blackletter I reads as "Dnvite players", a trap the guide names → a heading that does not begin with I, "Your party", or `h2::first-letter` in Cinzel.
6. [should] lower edge of every panel (land y 377-381): a brown strip of the ground shows below the iron → `border-width:8px; background-clip:padding-box`.

### (d) The party badge in a fight (fight, badge_*): 8 APPROVE
Works: clear of name, guardian's bar, map and seals in all shapes, worst case included; small, dark, made of the same iron; the message has its own place and leaves the fight free.
1. [should] `badge_390x844` x 230-275, y 50: "148 ms" stands 1 px from the iron left and right → `width:60px` (it grows to the left, the name ends at x 212) or `small{font-size:11.5px}`, which the guide allows for a number in a badge.
2. [should] `badge_390x844_says` x 111-279, y 176-220: "Waiting for / host..." breaks with one word alone → `max-width:56vw`; the seals begin only at x 338.
3. [should] `badge_390x844_says`, `badge_390x844`: a dark fringe of 3 to 4 px stands outside the iron left and right, seen on a light floor → `border-width:3.5px; background-clip:padding-box`, padding 2.5 px larger to keep the size.

Not on trial, only told: in `badge_1112x834` the guardian's bar lies over the bag's seal (x 728-790, y 40-65). The badge itself is clear of it.

## Across all of them
1. Panels scroll as a whole inside their iron: content is cut by the frame and the last buttons vanish without a sign. One pinned foot with a fade cures (a) and (c).
2. The ground reaches out past the drawn frame on panels and badges: `background-clip:padding-box` and a border half as wide as the picture of the frame.
3. Letters stand too near the iron where the badge is narrow on an upright phone.
