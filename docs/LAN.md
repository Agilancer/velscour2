# Local Network Multiplayer

One desktop leads the campaign. Up to seven more players can join in desktop or mobile browsers on the same trusted private network. Everyone uses their normal character gallery. The helper serves the game and carries controls and snapshots. It doesn't need a cloud account or a public port.

## Start a party

1. On the desktop, download the full game repository and extract it. Install Node.js 22.18 or later. From the game directory run the following commands.

   ```sh
   cd tools/lan
   npm ci
   npm start
   ```

2. Keep the terminal open. Allow the helper through the firewall on private networks only. Open <http://127.0.0.1:8787/> on that desktop. Choose **Local Network Multiplayer** → **Host on this desktop**. Share the address shown on screen. If there are several, use the one for the Wi-Fi or Ethernet adapter connected to the other players.
3. Guests can open the displayed address, including `:8787`, directly in their browsers. From **Local Network Multiplayer**, choose **Automatically connect to host** or type the private IPv4 address and choose **Join**. Grant local network access if asked. A guest opening the desktop's address needs no install.
4. Choose characters. The host can enter before guests or wait for everyone. Keep the host game in the foreground. Tap the party counter to see the address and roster, leave, or end the party. Stop the helper with Ctrl+C. For another session run `npm start` in the same directory. After updating the game, repeat `npm ci`.

The helper announces `velscour2.local` by multicast DNS while a party is hosted. Automatic join tries the page's own helper, the last connected address and that name. If several hosts are present, use a specific IP. Some browsers block connections from HTTPS pages to local HTTP servers. Open the displayed HTTP address directly if connecting from the public site fails. For discovery failures, try the IP, check the firewall (TCP 8787 and multicast DNS on UDP 5353) and avoid networks with Wi-Fi client isolation. Never forward these ports to the internet. The helper uses HTTP and WebSocket without TLS. Join only on a trusted network with a trusted host.

## What a character keeps

The host chooses the route, advances quests and keeps campaign loot. Guests play their class and build with temporary equipment and skills scaled to the host's level on entering a land. Stay together. Distant companions regroup, fallen guests revive automatically, and pausing on the desktop stops the action. Guests earn XP, kill credit and gold on their own devices. Their solo inventories, gear and campaign locations are preserved. Guest equipment changes during a party are temporary. This is cooperative play, with no trading or competitive rankings.

Each browser profile keeps a separate roster for each web address. The public site, a numeric LAN address and a .local name have separate storage. Use the same address each time or transfer a backup. A reserved DHCP address can help. Avoid playing with the same browser profile in two tabs.

## Protect saves

Choose **Keep resources locally?** on the title screen to allow or decline extra caching. Either choice allows normal local saves. Revisit **Characters & storage** at any time. On supported origins the game registers its asset cache and requests persistent storage. A plain HTTP guest uses the helper's asset caching headers. The browser can decline persistence. Clearing cached images and files is separate from clearing all site data. Removing site data, a browser profile or a private window can still remove saves.

To move or recover heroes, open **Characters & storage** (or **Character backups** on the first prompt). Enter a unique passphrase of at least ten characters twice and choose **Download all characters**. Keep the resulting `.v2save` file outside browser storage and the passphrase somewhere safe. To restore, enter the original passphrase once, select that file and choose **Restore from file**. Imported heroes are added as copies. There is no password reset. Make fresh backups after playing.

## Implementation and tests

- The host browser simulates movement, enemies, health, skills, cooldowns, deaths and rewards. Only loopback may host. Guest messages carry a class, build and name followed by bounded, sequenced controls. The relay assigns identity, rejects stale inputs and limits message size and rate. It never accepts guest-supplied inventory, damage or positions. The host and local save owners remain trusted. File encryption protects a backup, and cannot certify legitimate play.
- The host sends quantized snapshots at up to about 20 Hz. Guests predict directional movement, ease corrections and send controls at about 25 Hz plus immediate actions. Congested sockets skip frames. Each area has its own epoch and generation seed. On a brief network interruption the seat is reserved for 20 seconds. A page reload requires a fresh join.
- Backups use a V2B1 header, a random 16-byte salt, PBKDF2-SHA256 with 600,000 iterations and AES-256-GCM with a random 12-byte IV. The header is authenticated. Web Crypto and the local helper's pinned Noble modules read the same files.
- Run `npm test` inside `tools/lan`. With Playwright and Chromium available, run `node tools/tests/lan.js`, `node tools/tests/lan-crossplay.js` and `node tools/tests/lan-storage.js` separately from the repository root. Set CHROME to override the Chromium executable. The first two tests require port 8787 to be free.
- Before a release test a physical phone and desktop on Wi-Fi. Check discovery, IP join, foreground and background transitions, connection recovery, ordinary combat, summons, scripted bosses, town and travel. The host owns scripted encounters. Some special enemies, summoned allies, quest scenes and effects can differ on guests. Loopback timings do not predict Wi-Fi latency.
