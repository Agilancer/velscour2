# Online Multiplayer

[Open Online Multiplayer](https://agilancer.github.io/velscour2/#online) or select it on the title screen. Enter your email and the eight-digit code sent to you. Your first successful sign-in creates the account. The code lasts ten minutes. Enter it only in the game. After a reload, sign in again with the same email.

## Which heroes can I play?

| Choice | Heroes and storage |
| --- | --- |
| New Game, Continue, [Local Network Multiplayer](LAN.md) | Offline heroes on this browser and device. No account required. |
| Play solo online | Online heroes on your account. You need a connection even when adventuring alone. |
| Host a game, Join or Public parties under Online Multiplayer | The same online heroes you use for solo online play. |

Your first online hero starts at level one. The two rosters have separate equipment and shared chests. You cannot import a local hero into an online party.

Choose **Offline backup** from the online menu to store one encrypted copy of your device's offline roster and shared chest on the account. Use a passphrase of at least ten characters and keep it somewhere safe. Restoring adds offline copies, keeps existing heroes and preserves a populated shared chest. You can also save an encrypted file to your device from the local backup screen. Clearing site data can erase local saves even if you agreed to store resources.

## Playing together

1. On desktop, choose **Host a game** and pick your hero. The host plays too. By default the party is unlisted. To make it public, check **Show my party in the public list** before hosting. Set a party password for access control.
2. Share the eight-character party code, invitation link or QR code. Share the party password separately. A guest on desktop, tablet or phone signs in and either joins by code or selects a listed party.
3. Guests choose their heroes and can wait while the host chooses. When the host enters the world, the group follows. There are eight places including the host. Use the party badge to manage invitations and members.

The desktop runs the fight, leads travel and advances its story. Guests use temporary loadouts scaled to that world and keep earned XP, gold and kill progress on their own heroes. The host must keep the game running. Leave normally to finish saving. If a connection fails during a save, choose **Retry save** once it returns. Reloading can lose unsaved changes. After an abrupt disconnect it can take 45 seconds to open the account on another device.

## Connections and trust

The [IONOS service](https://velscour.com/multiplayer/) handles email, saves, invitations, public listings, connection setup and the HTTPS relay. Parties can switch to direct WebRTC using Google and Cloudflare STUN. This can expose your network address to the other endpoint. Select **Always use the relay** before hosting or joining to keep your address private from other players. The relay can add delay and depends on shared hosting capacity.

The game validates guest controls and remote snapshots. The service assigns starting kits, checks save ownership, limits implausible progression and rejects stale writes. A modified client or host can still falsify gameplay. Treat parties as cooperative games with people you trust.

## Maintenance

Keep the game on GitHub Pages. On IONOS, deploy only `tools/online/index.html` and `tools/online/index.php` under the existing site's `multiplayer/` directory. Use HTTPS, PHP 8.1 or newer, PDO SQLite and mail delivery for the domain. PHP needs a writable private directory outside the document root. The service creates `.velscour-private/parties.sqlite` there. Protect and back up that database, including the account identifier seed. Keep all database files and backups outside web roots and version control.

The browser holds a session in memory for up to 12 hours. Neither email nor session credentials go into game invitations or offline exports. The service stores keyed email identifiers, online saves and optional encrypted offline backups. Save requests use a revision and a renewable account lease. A repeat of the latest successful request can recover a lost response. Keep the PHP starter table in sync with all twenty classes.

Run these from the repo root with Node, PHP CLI and Playwright Chromium. The tests use isolated SQLite and a local mail capture. Set `PHP` and `CHROME` to override executable locations.

```sh
node --test tools/online/*.test.mjs
node tools/tests/lan-lobby.js --online
node tools/tests/online-solo.js
node tools/tests/lan-lobby.js
```

Run browser checks one at a time on port 8787. For a field test, have desktop and mobile players join from separate networks, try direct and relay-only connections, suspend and resume a phone, and check rewards after a boss and an area change.
