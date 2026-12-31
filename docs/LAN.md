# Local Network Multiplayer

This mode uses offline heroes. For internet parties, solo online play and account backups, see [Online Multiplayer](ONLINE.md).

One player hosts and plays: on a desktop for up to 8 players, on an iPhone or iPad for up to 4, the host included. Friends join on desktop, phone or tablet. Android devices can join but not host. Everyone should use the same trusted Wi-Fi or local network. The regular browser game needs no installation.

## Host a game

1. Choose **Local Network Multiplayer** → **Host a game**. You go straight to the character gallery.
2. Share the eight-character code at the top of the screen. Select the code to show a QR code, copy an invitation link or see who has joined. If your browser exposes its local IP and automatic discovery is available, the invite panel also shows that address.
3. Choose a saved hero and press **Start Game**, or name a new character as usual. You play as the leader. Everyone who is ready enters with you. Others can join during play. Keep the game open and in the foreground. On an iPhone or iPad the screen stays on while you host, and **Send invite** opens the share sheet. [What else to know when a phone hosts](ONLINE.md#hosting-on-an-iphone-or-ipad): on a local network there is no room to reopen, so return within 20 seconds or your friends join again with the same code.

## Join a game

Choose **Local Network Multiplayer** → **Automatically connect to host**. You can also enter the code and press **Join**, or open a link or scan the QR with the phone camera to fill in the code. If the host’s screen shows an IP, you can type that instead. Select your character. If the host is still choosing, the waiting screen shows the party. The game starts automatically when the host enters.

**If discovery fails**, use the code or QR. Those also help distinguish two parties on the same network. Guest Wi-Fi with device isolation, browser restrictions, VPNs or a firewall can block direct connections. Check that both devices can reach each other. Keep your invitation private. To leave, select the party badge. When the leader ends the party everyone disconnects.

The regular browser version needs internet access to introduce players. PeerJS Cloud exchanges WebRTC connection information. The game sends controls and world snapshots directly between players. There is no relay for gameplay. A separate, optional Google STUN lookup on hosting and automatic discovery checks for a shared public IPv4 gateway. It derives a discovery name locally. Blocking this lookup leaves code and QR joining available. No camera, microphone, location or account is required in the game. Browsers can hide private IP addresses. Automatic discovery is a convenience on a trusted network, not identity verification.

## Offline option for maintainers

The existing local server is still available for networks without internet. Install Node.js 22.18 or later on the desktop and run `npm ci` followed by `npm start` inside `tools/lan` before going offline. On that desktop open <http://127.0.0.1:8787/> and select **Host a game**. Only that desktop can host through the helper, for up to 8. Guests open the displayed HTTP address including port 8787. This mode uses HTTP, local WebSocket and multicast DNS at `velscour2.local`. Only allow the helper on trusted private networks. Never forward its ports to the internet. Different web addresses have separate character storage.

## What a character keeps

The host chooses the route, advances quests and keeps campaign loot. Guests play their class and build with temporary equipment and skills scaled to the host's level on entering a land. Stay together. Distant companions regroup, fallen guests revive automatically, and pausing on the host stops the action. Guests earn XP, kill credit and gold on their own devices. Their solo inventories, gear and campaign locations are preserved. Guest equipment changes during a party are temporary. This is cooperative play, with no trading or competitive rankings.

Each browser profile keeps a separate roster for each web address. The public site, a numeric LAN address and a .local name have separate storage. Use the same address each time or transfer a backup. A reserved DHCP address can help. Avoid playing with the same browser profile in two tabs.

## Protect saves

Choose **Keep resources locally?** on the title screen to allow or decline extra caching. Either choice allows normal local saves. Revisit **Characters & storage** at any time. On supported origins the game registers its asset cache and requests persistent storage. A plain HTTP guest uses the helper's asset caching headers. The browser can decline persistence. Clearing cached images and files is separate from clearing all site data. Removing site data, a browser profile or a private window can still remove saves.

To move or recover heroes, open **Characters & storage** (or **Character backups** on the first prompt). Enter a unique passphrase of at least ten characters twice and choose **Download all characters**. Keep the resulting `.v2save` file outside browser storage and the passphrase somewhere safe. To restore, enter the original passphrase once, select that file and choose **Restore from file**. Imported heroes are added as copies. There is no password reset. Make fresh backups after playing.

## Implementation and tests

- The host browser simulates movement, enemies, health, skills, cooldowns, deaths and rewards. The leader is seat zero. Only loopback may claim that seat on the optional local server. Guest messages carry a class, build and name followed by bounded, sequenced controls. The host assigns identity, rejects stale inputs and limits message size and rate. It never accepts guest-supplied inventory, damage or positions. The host and local save owners remain trusted. File encryption protects a backup, and cannot certify legitimate play.
- The host sends quantized snapshots at up to about 20 Hz. Guests predict directional movement, ease corrections and send controls at about 25 Hz plus immediate actions. Congested sockets skip frames. Each area has its own epoch and generation seed. On a brief network interruption the seat is reserved for 20 seconds. A page reload requires a fresh join.
- Backups use a V2B1 header, a random 16-byte salt, PBKDF2-SHA256 with 600,000 iterations and AES-256-GCM with a random 12-byte IV. The header is authenticated. Web Crypto and the local helper's pinned Noble modules read the same files.
- Run `npm test` inside `tools/lan`. With Playwright and Chromium available, run `node tools/tests/lan.js`, `node tools/tests/lan-crossplay.js` `node tools/tests/lan-lobby.js` and `node tools/tests/lan-storage.js` separately from the repository root. Set CHROME to override the Chromium executable. The first three tests require port 8787 to be free.
- Before a release test a physical phone and desktop on Wi-Fi, each once as the host. Check discovery, IP join, foreground and background transitions, connection recovery, ordinary combat, summons, scripted bosses, town and travel. The host owns scripted encounters. Some special enemies, summoned allies, quest scenes and effects can differ on guests. Loopback timings do not predict Wi-Fi latency.

## Browser dependencies

PeerJS 1.5.5 and qrcode-generator 2.0.4 are vendored under `vendor/peerjs` and `vendor/qrcode` with their MIT notices. The peer client loads when connecting. QR generation runs locally when the host opens the invite.
