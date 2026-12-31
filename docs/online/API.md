# Multiplayer HTTP API

[Player guide](../ONLINE.md) · [Operations](OPERATIONS.md) · [Save lifecycle](SAVES.md) · [Channel protocol](NETWORK.md) · [Test plan](TESTING.md)

The production client in [service.js](../../src/lan/service.js) sends all actions to [index.php](https://velscour.com/multiplayer/index.php). The [server source](../../tools/online/index.php) is deployed separately from the game. Keep the API compatible with already loaded tabs.

## Wire format

- **GET** returns `{"service":"Velscour 2","version":4}`. This branch runs before SQLite opens. A successful GET alone says nothing about database or mail access.
- **POST** carries one JSON object with an `action` field. The browser passes a string body as `text/plain;charset=UTF-8`, omits cookies for ordinary game requests, refuses redirects, sends no referrer and requests no caching. Adding a custom header or changing to `application/json` can trigger a cross-origin preflight. The current PHP entry point handles GET and POST only.
- Responses use JSON objects and `Cache-Control: no-store`. An empty success is `{}`. API errors look like `{"error":"Sign in to play online."}` with a non-2xx status. Hosting errors can arrive as HTML or an empty body.
- Allowed browser origins are `https://agilancer.github.io`, `https://velscour.com` and `https://www.velscour.com`. A request without an Origin header can reach PHP. Credentialed responses require the exact allowed origin. The client includes cookies only for opt-in remembered login, device checks, resume and logout. Resume requires an allowed Origin header. Authentication and ownership checks run independently of CORS.
- Client deadlines are 30 seconds for `request`, `backup` and `download`, 10 seconds otherwise. `close`, `save` and `release` ask for fetch keepalive when the serialized body is under 30,000 JS characters. Closing the browser can still interrupt a write.
- The PHP body limit is 1,650,000 bytes, except `backup` at 8,500,000 bytes. PHP decodes JSON to a maximum depth of 60. Hosting limits can apply first.

## Credential boundaries

| Value | Issuer and scope | Where to use it |
| --- | --- | --- |
| `challenge` | Sign-in request, 48 lowercase hex characters | Send with the matching emailed PIN to `verify`. |
| `setup` | Verified email, 48 hex characters, single use within ten minutes | Create a username or reset the existing password. Never use this as a session. |
| `device` | Public selector for a remembered device | Send with the matching private HttpOnly cookie to `resume`. Neither part works alone. |
| `session` | Successful login, 48 lowercase hex characters | Include only on account operations, `create` and `join`. The game keeps it in module memory. |
| `code` | Host, eight symbols from `23456789ABCDEFGHJKLMNPQRSTUVWXYZ` | Identifies a room. It can be public. Send uppercase without separators. |
| `owner` | Service, 48 lowercase hex characters | Host-only capability for `sync` and `close`. |
| `id` and `proof` | Successful join, 48 hex characters and a keyed proof | Guest capability for one room mailbox. The numeric gameplay seat comes later. |
| `token` | Host browser, returned in the seat message | Resume the same seat on the same ticket. Used in the [game protocol](NETWORK.md) only. |

Credentials travel in POST bodies or private connection messages. Never paste real values in issue reports, automation logs, URLs or examples. A room password is independent of account sign-in.

## Accounts and saves

Unless marked public, include `session` on every action in this table. Times named `backed` are Unix seconds. Hero `savedAt` is Unix milliseconds. A revision is an integer for the account’s online roster and shared chest together.

| Action | Additional fields | Success and effect |
| --- | --- | --- |
| `request`, public | `email` | `{challenge}`. Requests one eight-digit email code valid for ten minutes. A new request for the same account must wait one minute. |
| `verify`, public | `challenge, pin, setup:true` with PIN as a string | `{setup, username}`. Consumes a challenge. The username is null for a new or email-only account. Older clients without the setup flag can receive a session only for accounts with no password yet. |
| `register`, public | `setup, username, password, remember` | `{session, username}` and optional device selector. Attaches credentials to the verified account, including existing email-only heroes. |
| `login`, public | `username, password, remember` | Issues the same response as registration without sending email. Unknown usernames and wrong passwords share a failure message. |
| `reset`, public | `setup, username, password, remember` | Requires the verified account’s existing username. Invalidates previous sign-ins and trusted devices before issuing a fresh session. |
| `resume`, public | `device` and a matching browser cookie, optional `check:true` | `{session, username}` with expiry capped at the device deadline. A check returns only `{ok:true}`. |
| `roster` | None | `{heroes, shared, revision, backed}`. Heroes is an object keyed by opaque slot. No backup content is included. |
| `start`, new | `revision, slot:"", cls, name` | `{slot, revision}`. Creates a canonical level-one hero and increments the revision. The server ignores uploaded starter stats. |
| `start`, existing | `revision, slot` | `{slot, revision}`. Opens an owned slot at the existing revision. Both start paths select the active slot and take a 45-second lease. |
| `rename` | `revision, slot, name` | `{revision}`. Renames one owned hero and increments the revision. |
| `save` | `revision, slot, hero, shared` | `{revision}`. Validates and commits the active hero with its shared chest and renews the lease. `shared` can be null. See [retry rules](SAVES.md#retrying-a-save). |
| `release` | None | `{}`. Clears this session’s lease. A different session cannot release it. |
| `backup` | `file, backed` | `{saved:true}`. Standard base64 of a V2B1 file. Supply the last observed backup timestamp, initially 0. Refresh `roster` after writing. |
| `download` | None | `{file}`. Returns that account’s encrypted backup as base64. |
| `logout` | None | `{}`. Releases this session’s lease and deletes the session. A remembered session also revokes its device and linked sessions. |

### Example account sequence

For a new account, read revision 0, create a hero with `start`, then use the returned slot and revision 1 in `save`. A successful save returns revision 2. `release` leaves it at 2. A second device should fetch `roster` and use revision 2 when opening that slot. Uploading an offline backup changes `backed` independently.

## Rooms and relay

All room actions except `list` include `code`. The service authenticates the account at creation and admission. After that, the separate host and guest capabilities authorize relay traffic.

| Action | Other fields | Success and effect |
| --- | --- | --- |
| `list` | None, public | `{rooms:[{code,size,playing,secured}]}` sorted by most recent heartbeat. Only listed, unlocked, unexpired rooms below eight seats appear. Up to 48 results. The flags are 0 or 1. |
| `create` | `session, listed, password` | `{owner}`. The host chooses the code. Defaults to unlisted with an empty password. Duplicate codes and a full directory return 409. |
| `join` | `session, password` | `{id, proof}`. Checks lock, capacity and password. This grants a mailbox credential. The host still assigns the seat. |
| `pipe` | `id, proof, data` | `{data}`. Posts a serialized guest envelope and reads the most recent host envelope, initially an empty string. `end:true` removes the mailbox and returns `{}`. |
| `sync` | `owner, size, playing, listed, locked, pipes` | `{pipes:[{id,data}]}`. Each request entry has the same shape and writes a host envelope to a guest mailbox. The response carries recent guest envelopes. |
| `close` | `owner` | `{}`. Removes the game and cascades to its mailboxes. |

`data` is a serialized [channel envelope](NETWORK.md#delivery-and-ordering) inside the outer JSON string. Mailboxes hold the latest value in each direction. Do not assume a FIFO message queue. A closing guest can leave a final packet for the host instead of immediately deleting the mailbox.

### Read-only smoke check

This call reads the directory without sending mail or creating a room. A valid empty response is `{"rooms":[]}`. Do not publish the returned room codes in test logs.

```sh
curl --fail --silent --show-error \
  -H 'Origin: https://agilancer.github.io' \
  -H 'Content-Type: text/plain;charset=UTF-8' \
  --data '{"action":"list"}' https://velscour.com/multiplayer/index.php
```

## Capacity and rate limits

| Resource | Current behavior |
| --- | --- |
| Password sign-in | 40 attempts per IP and 15 per case-insensitive username per ten minutes. Registration and reset share a separate 24 requests per IP per ten minutes. |
| Username and password | 3–24 ASCII letters, digits and underscores. Passwords are 15–128 Unicode characters with a 512-byte ceiling. |
| Code requests | 8 per IP per ten minutes, 4 per address per ten minutes, 200 total per hour. The address cooldown applies too. |
| Code verification | 40 attempts per IP per ten minutes and 5 incorrect attempts per challenge |
| Room attempts | 12 creates and 48 joins per IP per minute, separately |
| Names and heroes | 2–18 Unicode characters with at least two letters. Letters, combining marks, numbers, spaces, apostrophe, period and hyphen are accepted. Up to 60 heroes per account. |
| Party password | Game input up to 64 UTF-16 code units, server limit 256 bytes |
| Rooms and seats | At most 256 room rows. Eight players including the host. The service knows no smaller party: an iPhone or iPad seats four, answers the fifth itself with “The party is full.” and sends `listed: false` while it is full. `size` in `list` therefore comes without a maximum. |
| Mailboxes | Up to nine active guest mailboxes for admission and reconnect overlap. A room still has seven guest seats. Each sync accepts at most nine entries. |
| Envelope sizes | Guest data up to 8,192 bytes. Host data up to 180,000 bytes per entry. The client budgets less to allow for framing. |
| Offline backup | 48 through 6,291,456 decoded bytes with V2B1 prefix |

Rate buckets use fixed clock windows. Several players behind the same router can share an IP quota. These are application ceilings, not measured IONOS throughput.

## Error handling

| Status | Common cause | Next step |
| --- | --- | --- |
| 400 / 405 | Malformed input or unsupported method | Correct the request and check versions. |
| 401 | Missing or expired account session | The client forgets its session. Sign in again. |
| 403 | Unsupported origin, expired or wrong code, bad password or invalid room capability | Identify the action first. Rejoin for a new room credential. |
| 404 | Room closed, slot missing or no backup | Refresh the relevant list. Never substitute a different slot. |
| 409 | Lease, revision, backup timestamp, room lock, capacity or duplicate code | Use the error message. Refetch before changing data. Avoid blind overwrites. |
| 413 / 422 | Body too large or rejected progress | Preserve the last confirmed save. Check payload size, class and [progress bounds](SAVES.md#progress-checks). |
| 429 | Cooldown or rate bucket exhausted | Wait for the indicated period. Avoid repeated retries. |
| 503 | Mail could not be handed off or the backend is unavailable | Follow the [incident checklist](OPERATIONS.md#incident-checklist). |
