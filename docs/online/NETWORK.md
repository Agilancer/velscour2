# Party simulation and networking

[Player guide](../ONLINE.md) · [HTTP API](API.md) · [Account boundaries](SAVES.md) · [Tests](TESTING.md)

The host’s game runs the world and owns seat 0. Guests take seats 1–7 when a desktop hosts and 1–3 when an iPhone or iPad does. Each guest connects to the host independently. A party can have direct and relayed guests at the same time. The host plays in the same tab that simulates the world.

```mermaid
flowchart TD
  Pages[velscour.com/v2 game] --> Host[Host’s game and simulation]
  Pages --> Guest[Guest browser]
  Host <-->|Account and room requests| API[IONOS PHP service]
  Guest <-->|Account and room requests| API
  API <--> DB[Private SQLite database]
  Host <-->|Optional direct WebRTC| Guest
  Host <-->|sync| Mail[HTTPS relay through PHP]
  Mail <-->|pipe| Guest
```

The relay and the account service share one PHP endpoint. A direct connection still needs the service for room state and online saves. An online solo session skips all party setup.

## Which connection is used?

| Entry point | Discovery and admission | Game traffic | Roster |
| --- | --- | --- | --- |
| Online Multiplayer | IONOS directory, code or invitation, verified account | HTTPS relay, with optional direct WebRTC upgrade | Online |
| Local Network Multiplayer from velscour.com/v2 | PeerJS introduction by code, QR or optional shared-gateway discovery | Direct WebRTC. No IONOS gameplay relay. | Device |
| [Optional offline LAN helper](../LAN.md) | Desktop loopback host, local IP or mDNS on port 8787 | Local WebSocket through the desktop helper | Device for that origin |

The public LAN page can need internet even when players share Wi-Fi. Automatic discovery depends on browser network visibility. A failed probe should leave code and QR joining available. The online menu deliberately uses room codes instead of private IPs.

## Source map

| Change | Start here |
| --- | --- |
| Title entry and invitation routing | [front.js](../../src/ui/front.js), [menu.js](../../src/lan/menu.js), [device.js](../../src/lan/device.js) |
| Local discovery, invite alphabet and IP handling | [discovery.js](../../src/lan/discovery.js), [protocol.js](../../src/lan/protocol.js), [link.js](../../src/lan/link.js) |
| Host seating, input routing, dial and resume | [BrowserLink](../../src/lan/browser.js) |
| Online directory, mailbox polling and room controls | [OnlineLink](../../src/lan/online.js), [service.js](../../src/lan/service.js), [index.php](../../tools/online/index.php) |
| Ordering, resends, ICE negotiation and fallback | [Channel](../../src/lan/channel.js) |
| Accepted identities, commands and online snapshots | [identity.js](../../src/lan/identity.js), [protocol.js](../../src/lan/protocol.js), [packets.js](../../src/lan/packets.js) |
| Party simulation, travel, rewards and guest rendering | [Party](../../src/lan/party.js), [Mirror](../../src/lan/remote.js) |

## From invitation to first frame

1. The title recognizes `#online`, `#online=XXXXXXXX` or `#party=XXXXXXXX`. Online mode loads the account UI before creating a party. `hostSeats` answers 8 for a desktop, 4 for an iPhone or iPad (iPadOS in desktop mode and with a trackpad too) and 0 for everything else, which hides the host button.
2. The host creates a room, receives the owner capability, installs seat 0 and starts polling while the gallery is open. Public listing is optional. The password never goes into the QR or link.
3. A guest joins by code, receives a mailbox ID and proof, creates a connection ID and sends `hello`. The service checks admission. The host checks protocol version, capacity, lock state and resume credentials before returning `seat`. It carries `cap`, the size of this party. A guest that hears none, from an older host, takes 8. Racing join requests cannot increase the host’s gameplay capacity.
4. The host publishes `list` on membership changes. Selecting a hero sends only name, class and build. A guest can wait in the gallery. The host starts through the normal character selection flow.
5. On arrival the host sends `world`. The guest loads that area and seed, creates a temporary kit, then applies matching snapshots. A late joiner gets the current world after seating.
6. Each area change increments `epoch`. The guest discards old-area state and re-creates its mirror. The host rejects commands from the old epoch. Keep the host simulation and guest visual world on the same game version.

## Delivery and ordering

A channel envelope is serialized JSON. The relay stores that string as `data`. Direct WebRTC carries the same string. The sender increments its packet number across both transports, so a late relay response cannot rewind a newer direct packet.

| Field | Meaning |
| --- | --- |
| `sid` | Fresh 24-hex connection identifier. A reconnect gets a new channel and counters. |
| `n` | Increasing packet number. Discard a duplicate or older packet. |
| `rows` | Ordered pairs of reliable sequence and serialized message. Repeat outstanding rows until acknowledged. |
| `ack` | Highest contiguous reliable sequence accepted from the other side. Ignore values beyond the sent sequence. |
| `fast` and `snapshot` | Most recent disposable update and its sequence. A newer update supersedes a stale one. |
| `allow`, `signal` and `direct` | Consent to negotiate, optional SDP description and the direct-mode heartbeat flag |

**Reliable messages** include joining, hero choice, membership, world changes, pause, guest actions such as casting or selecting a target, and leaving. An already processed row is skipped. A gap or more than 64 outstanding rows closes the channel. The application implements these retransmissions even though the underlying direct data channel is unordered with no transport retries.

**Replaceable messages** include directional movement and world frames. The sender retains the latest unsent state. A new world clears the pending frame. When a slow guest skips frames within one epoch, preserve up to 96 recent visual events and the last unsent scenery update for that guest only. The host serializes an ordinary frame once and reuses it. Reliable acknowledgement does not guarantee delivery of every particle or frame.

**Example.** Movement 1, cast 2, movement 3 and movement 4 arrive at the sender before the next relay poll. The outgoing envelope carries cast 2 as a reliable row and movement 4 as the latest state. Repeating the packet after a lost response must not fire cast 2 twice. [channel.test.mjs](../../tools/online/channel.test.mjs) exercises this case.

## Direct connection and fallback

Both peers initially exchange HTTPS messages. If both allow direct play, the host offers a WebRTC data channel labeled `party` after admission. ICE can query Google and Cloudflare STUN. The peers exchange SDP through their authenticated mailboxes. There is no TURN dependency. **Always use the relay** suppresses direct negotiation for that connection.

An open channel sends directly while the service receives slower heartbeats. A failed, disconnected or timed-out connection falls back to HTTPS. The same channel keeps its ordering state. Another direct attempt requires a new channel. A guest can check **Direct connection** or **Connected by relay** in the party panel.

| Timing or limit | Purpose |
| --- | --- |
| ~20 frames/s, ~25 control updates/s | Host target interval 50 ms. Guest target interval 40 ms with immediate casts, movement destinations and target changes. |
| 55 ms in play, 180 ms in gallery | Relay delay **after** the preceding poll completes. End-to-end delay includes both peers’ requests and network time. |
| 1,150 ms or 3,400 ms | Host polling when no active relay guest needs fast updates. A locked or full host polls less often. Direct guests use 3,400 ms heartbeats. |
| 4 seconds, 20 seconds | ICE gathering wait cap and negotiation timeout. Normal relay play can continue during negotiation. |
| 65,536 bytes | Above this direct send buffer size, defer a flush. Keep current state instead of building a backlog of old frames. |
| 2.2 seconds | Online guest ping interval. The displayed millisecond value is a round trip, not a frame rate. |
| 700 ms | Host clears stale guest controls, including auto-play. |
| 14 seconds, 20 seconds | Channel inactivity check and host seat reservation after disconnect. A resume needs the seat token and same ticket. |
| 15, 25, 45 seconds | Relay mailbox activity window, stale mailbox cleanup threshold and room expiry. Cleanup occurs on service activity. |

The host batches guest mailboxes in one `sync` call. A fully relayed eight-player group also sends seven separate guest `pipe` requests per cycle. Shared hosting, database contention, browser suspension and distant players affect throughput. The settings above are scheduling targets. Measure actual delivery and service load before raising them.

## Game messages

| Direction | Messages | Rule |
| --- | --- | --- |
| Guest → host | `hello`, `hero`, `input`, `ping`, `leave` | The connection determines seat identity. The host accepts a class/build/name and bounded controls. |
| Host → guest | `seat`, `list`, `world`, `frame`, `pause`, `pong`, `end` | Validate remote world, membership and snapshot structure before rendering. |

`input` includes `seq, epoch, x, z, fire, auto, aim, to, target, cast`. Movement axes are limited to [-1, 1] and normalized. Aim and destinations are finite pairs. Cast values are -1 for none, 0–5 for skill slots, 6 for flask and 7 for ultimate. The host checks walkability and target range and executes the skill from the host-side kit. A guest cannot supply a position, damage amount or item grant through this message. The browser host accepts guest messages up to 768 JS characters with a credit limit of 80 and a refill of 55 per second.

`world` includes `epoch, area, seed, field, level, lvl, night`. `level` is the host hero level used for guest scaling. `lvl` is the area level. `frame` contains `epoch, players, foes, shots, events` and occasional `scenery`. The current sender includes scenery about every tenth frame. Unknown visual effects can be dropped independently. A malformed core snapshot can close the connection.

### Snapshot array layout

| Indices | Player | Enemy |
| --- | --- | --- |
| 0 | Seat | Spawn ID |
| 1–6 | x, z, height, yaw plus spin, vx, vz | Same |
| 7–10 | HP, maximum HP, dead flag, scale | Same |
| 11–14 | MP, max MP, smite, flasks | Kind, champion flag, asleep flag, animation |
| 15 | Skill cooldown array | Birth animation flag |
| 16 | Cumulative XP, gold and kill totals for the seat when present | Condition mask |
| 17–18 | Latest guest input sequence, condition mask | Unused |

Positions, rotations, velocities, scale and cooldowns are rounded in hundredths. Health rounds upward. Shots use `[x,y,z,element]` with coordinates in hundredths. Scenery transmits broken object and opened chest indices plus an optional portal point. Keep the condition mask ordering aligned with [afflictions.js](../../src/game/afflictions.js).

Guests predict their own directional movement, ease toward the latest confirmed position and snap on first receipt or errors over 2.5 units. Other moving units in online play can project up to 120 ms and 0.6 world units along a clear navigable path. This is visual compensation. The host owns collisions, health, cooldowns, enemy behavior and death.

## An iPhone or iPad as the host

| What | Where | Why so |
| --- | --- | --- |
| Four seats | `hostSeats` in `device.js`, `BrowserLink.cap`, checked in `accept` | The client counts, so the IONOS service needs no new release. The service itself still stops at eight. |
| A full party leaves the public list | `OnlineLink.sync` sends `listed: false` at `cap` | The service only hides rooms of eight. Freeing a seat lists it again. |
| The screen stays on | `awake.js`, from the tap on **Host a game** to the end of the party | Safari may ask for a touch before it grants a wake lock and takes it back when the page is hidden. It is asked for again on return and on the next touch. |
| The room is kept while hidden | `Away.hosts`, `OnlineLink.nudge` | A host who is writing to a friend from the hall has no fight that would keep the page alive. |
| An expired room opens again | `OnlineLink.reopen`, on a 404 to the host | Same code, listing and password, new owner key. All guest seats are emptied, because their proofs belong to the old key and the service has turned them out. If the answer is lost, our own orphan holds the code for up to 45 seconds, so the host keeps trying for about 90 before it gives up. Works for desktops too. |
| Sleep is not failure | `OnlineLink.tried` | The half minute without the service counts only while the host is really trying, so one bad request on waking does not end the party. |
| A pause is the last word | `Channel.send` | A picture still waiting is dropped, or it would arrive behind the pause and clear "Host paused" at once. |
| Thirty pictures a second under strain | `Party.ease`, `calm` in `main.js` | Each guest costs the host about 1.2 ms of script a step (measured in Chromium in a cloud container, 16 foes: 4.4 ms alone, 6.4 with one guest, 7.6 with three). Over 12 ms for five seconds on end, a phone draws 30 a second until the guests have gone. |
| Parties don’t move the quality ladder | `verdict` in `main.js` | How a phone does with a party says nothing about how it does alone. |

What a sleeping host’s guests see: **Host paused** at once, **Reconnecting…** after 14 seconds, and the end of the party after about 33. A host who returns before that finds everybody still seated. Whether iOS lets the page run on is not known until it is tried on a device.

## Party rules and failure cases

- The host advances quests and travel. Guest kits use the host’s level, world seed and seat. The guest’s saved hero is retained separately for [reward persistence](SAVES.md#choosing-the-writer).
- A guest farther than 19 world units regroups near the host. A downed guest revives after about 4.2 simulation seconds. On host pause, gameplay stops.
- The host accumulates XP, gold and kill totals for active guests. Ordinary enemies grant one gold, champions five and bosses 25. Guests apply the difference from the previous accepted totals. A replay of the same totals cannot pay twice.
- Removing a player blocks that ticket and locks new joins. Hiding a room only removes its directory listing. Owner and guest capabilities are scoped to the room and expire with it.
- Direct or relay interruption can first fall back, then attempt seat resume. A reload loses the connection credentials. Ending the host tab ends the party. There is no host migration or authoritative simulation on IONOS.
- An expired online room is reopened by its host as described above. A LAN party has no room: the code stays reachable for as long as the host’s page lives.
- Keep changes to the encoder, decoder, validations and tests together. Incompatible game packets require a deliberate version change in [protocol.js](../../src/lan/protocol.js). The game protocol version, HTTP version, SQLite schema version and backup format version are independent.
