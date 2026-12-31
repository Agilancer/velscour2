# Multiplayer testing and release checklist

[Player guide](../ONLINE.md) · [Networking](NETWORK.md) · [Save rules](SAVES.md) · [Live smoke checks](OPERATIONS.md#smoke-checks)

Run the API and relay checks first. They create isolated data, send no real emails and do not need a browser. The browser tests then exercise the actual menus, account switch and game entry. Physical-device and internet tests cover network conditions that loopback cannot reproduce.

## Local setup

Use a full checkout, a recent Node.js with `node:module.registerHooks`, PHP CLI 8.1+ with PDO SQLite and a POSIX shell. The release checks used Node 24 and PHP 8.4. The LAN helper requires Node 22.18 or later. Run from the repository root. Set `PHP` to a PHP executable if it is not on PATH, and `CHROME` to the Chromium executable for the login, lobby and solo scripts if needed.

```sh
node --version
"${PHP:-php}" -r 'echo PHP_VERSION, " ", implode(",", PDO::getAvailableDrivers()), PHP_EOL;'
"${PHP:-php}" -l tools/online/index.php
node --test tools/online/*.test.mjs
```

Look for `sqlite` in the driver list and eight passing tests. [fixture.mjs](../../tools/online/fixture.mjs) creates a temporary public root, copies the production PHP file there, starts a loopback PHP server on a free port and redirects sendmail to a local file. It removes the temporary directory on close. Use `example.invalid` identities. Never paste a live code into a test.

| File | Failure it is designed to catch |
| --- | --- |
| [password.test.mjs](../../tools/online/password.test.mjs) | Upgrade a code-only account with an existing hero, reject duplicate usernames, verify login and revocation, protect the device cookie and exercise password recovery |
| [account.test.mjs](../../tools/online/account.test.mjs) | Reused or wrong PINs, unauthorized room creation, drift between 20 starter kits, cross-account slot access, lease takeover, stale writes, duplicate saves, invalid progress, backup conflicts, password checks and mailbox ownership |
| [channel.test.mjs](../../tools/online/channel.test.mjs) | Missed scenery on slow connections, old-area events, repeated actions, stale envelopes, malformed snapshots and unknown visual effects |
| [eight.test.mjs](../../tools/online/eight.test.mjs) | Seven guests joining a private relay room, ninth-player rejection, world and command delivery, duplicate or wrong-epoch inputs, reconnect, removal, lock and closure. A phone’s party of four: turns a fifth player away, leaves the public list while full, and opens again under its code after the room has run out |

The eight-seat example uses a single synthetic login and eight independent transport links. It bypasses WebRTC deliberately and sends small synthetic frames. It tests room and protocol behavior. Use the separate browser and account tests to verify different users’ saves. Use the field matrix to evaluate rendering and network quality.

## Browser checks

Install the LAN dependencies first. The scripts resolve `playwright` from Node’s module path. If your workspace does not already supply it, a disposable setup on a POSIX development machine is shown below. This keeps the game root free of new package files.

```sh
(cd tools/lan && npm ci)
test_tools=$(mktemp -d)
npm install --prefix "$test_tools" playwright
export NODE_PATH="$test_tools/node_modules${NODE_PATH:+:$NODE_PATH}"
"$test_tools/node_modules/.bin/playwright" install chromium
```

The lobby tests below bind to port 8787. The login and solo tests use a free port. Stop an existing local helper and run them one at a time. No IONOS credentials are necessary. The online scripts intercept the service URL and send the request body to the disposable PHP fixture. If you change the service URL, update those route matchers **before** running these tests.

```sh
node tools/tests/online-login.js
node tools/tests/lan-lobby.js
node tools/tests/lan-lobby.js --online
node tools/tests/online-solo.js
node tools/tests/phone-host.js part=hall      # also part=fight and part=room, side by side; device=ipad|land
node tools/tests/badge.js
```

| Run | Required outcome |
| --- | --- |
| Login | Portrait, landscape and desktop forms, username and password autofill fields, automatic sign-in after navigation, sign-out, blocked cookie fallback and verified recovery. Confirm native password-manager prompts manually on each target browser. |
| LAN lobby | Desktop hosts directly from the gallery. The simulated Android phone has no host button. It waits for the desktop and both enter the same world with their chosen heroes. |
| Online lobby | Two test email accounts, public listing, rejection of a wrong party password, waiting guest, matching world seed, isolated online saves, empty local rosters, frame and input delivery, removal and lock. The expected 403 for the wrong password is part of the test. |
| Phone host | An emulated iPhone or iPad offers hosting for four in both menus, sends the invitation by the share sheet, holds the wake lock until the party ends, keeps its room while hidden, seats three and turns a fourth guest away. Hidden in a fight it plays on and relayed guests keep receiving frames. An expired room reopens under its code. With `shots=<dir>` it takes pictures. |
| Party badge | In play it lies on no part of the interface at eight sizes. |
| Solo online | Encrypt and store a device roster, restore copies only to offline slots, start a separate online hero, save 73 gold, return to the title and reopen the same online character. |

The lobby checks control animation scheduling and advance selected updates manually. They are not performance measurements. A slow software renderer may need several minutes. Keep the first browser error and the failing action when reporting timeouts.

### Related regressions

```sh
node tools/tests/syntax.mjs
node tools/tests/style.mjs
node tools/tests/forge.mjs
(cd tools/lan && npm test)
node tools/tests/title.js 390 844 touch
node tools/tests/title.js 844 390 touch
node tools/tests/title.js 1280 720
git diff --check
```

The title scripts use Playwright’s default installed Chromium. Check both phone orientations and desktop for readable buttons, scrollable dialogs, reachable actions, directional logo taps and return paths. Verify that neither the one-time code nor party password is visible in screenshots shared for review.

## Field test matrix

Use consenting testers, fresh test heroes and non-sensitive names. Keep real accounts, cookies, codes and private invitations out of bug reports. Record the commit, deployed API version, devices, browser versions, orientation, host network, guest networks and connection type.

| Scenario | Procedure | Pass condition |
| --- | --- | --- |
| Across networks | Desktop on home broadband, phone on mobile data. Join an unlisted game by link, then by QR. | The phone signs in, chooses a hero and enters the host’s seed. No LAN IP or setup prompt is required. |
| Mixed party | Fill one desktop-hosted party with seven distinct guest accounts. Use phones, tablets and desktops. Set at least one guest to relay-only. | Host plays, every guest receives controls and snapshots, each badge shows the expected mode, and a ninth participant cannot enter. |
| Phone as host | An iPhone and an iPad host four on Wi-Fi, then the iPhone on mobile data. Play 15 minutes with a guardian in it. Watch frame rate and heat with `?frames`. | Nobody but the four gets in. The screen never locks by itself. The fight stays playable for the guests throughout. |
| Phone host leaves | Send an invitation from the hall by the share sheet, then by switching to Messages. In a fight, lock the phone for 10, 30 and 90 seconds. Take a call. | Up to 30 seconds everybody keeps their seat. After 90 the same code works again. Record whether the fight went on meanwhile. |
| Public and private | List a password-protected game, try a wrong password, join with the correct one, hide, lock, remove and unlock. | Hidden games leave the directory. Locked games reject fresh joins. Removing a player also locks admission. |
| Guest progress | Play solo first. Record level, gold, kills, gear and location. Join a higher-level host, clear a group and a boss, travel, leave and reopen solo. | Rewards persist once. The temporary kit and host campaign state never replace the guest’s original items or location. |
| Journey and recovery | Change areas while someone is joining. Pause, resume, die as a guest and move away from the host. | No old-area damage or enemies persist. Guest revives, regroups and sees current party members. |
| Network change | Start with a direct guest, interrupt connectivity briefly, then restore it while keeping the tab alive. Also test a longer interruption and a full reload. | Observe relay fallback or seat resume on a brief drop. An expired seat requires a fresh join. No duplicate rewards. |
| Background behavior | Rotate a phone, switch apps and return. Separately background the host, then return. | The guest UI remains usable or explains how to rejoin. Record suspension length and reconnect result. |
| Save conflict | Open the same test account in two profiles. Save on one, attempt to start on the other, exit normally and reopen the second roster. | Second writer is blocked during the lease. Latest hero and chest survive the switch. |
| Backup recovery | Download a file, also store an account copy, then use a fresh browser profile. Try a wrong passphrase, then restore with the right one. Repeat into a populated chest. | Failed imports change nothing. Offline copies and personal chests appear. Existing shared contents survive. Online roster stays unchanged. |
| No account | Decline optional caching. Create an offline hero, reload the same profile and run a LAN game. | Normal local saving and LAN entry require no email. |
| Failure recovery | Interrupt an online save on a disposable account, restore connectivity and retry without reloading. | The warning prevents continued unsaved play. Retry commits once or reports a clear conflict. |
| Host departure | End normally, then repeat with abrupt tab closure. | Normal exit closes the room. An abandoned room disappears after service expiry. No guest silently becomes host. |

## Performance measurements

For comparable results, keep the area, enemies and camera workload consistent. Measure direct and relay-only play separately with two and eight players, and with four when an iPhone or iPad hosts. Record a quiet minute and a busy fight for each group. Repeat on the same devices after a change.

- Record median and 95th-percentile round trips, longest snapshot gap, reconnect duration, frame time and large position corrections. A badge ping alone cannot distinguish rendering delay from network delay.
- Review aggregate request counts, response times, bytes transferred, 429/503 responses and memory growth. Never attach raw request bodies, relay payloads or sensitive network captures.
- Compare host frame production with guest frame arrival. The relay coalesces frames by design. A lower delivered frame count can be expected while one-shot actions, world changes and saves must survive.
- If only a relayed guest stutters, check both ends’ polling and server load. If every guest stalls at once, check host frame time, tab visibility, uplink and the common service. If motion is smooth but saves fail, inspect the account action independently.

## Release gate

- [ ] Confirm the changed code paths pass their local tests. Record any missing physical-device coverage explicitly.
- [ ] If the service changed, follow the [IONOS procedure](OPERATIONS.md#release-steps). Rehearse migrations and recovery on disposable data.
- [ ] Check anonymous roster rejection and directory access from the actual game origin. Live delivery tests require an approved recipient.
- [ ] Verify the merged Pages deployment, title controls, invitation route, service URL and published source versions.
- [ ] Keep [the player guide](../ONLINE.md), [API limits](API.md), [packet layout](NETWORK.md) and [save format](SAVES.md) in step with the release. Record the game commit separately from any IONOS upload.
