# Accounts, saves and recovery semantics

[Player instructions](../ONLINE.md) · [API fields](API.md) · [Database recovery](OPERATIONS.md) · [Regression tests](TESTING.md)

The game has two playable rosters and one optional backup. They must remain separate through character creation, switching modes, retries, loading, restoring, entering a party and returning to the title.

## Where each record lives

| Record | Owner and lifetime | Code responsible |
| --- | --- | --- |
| Offline heroes, chest and preferences | Browser profile and origin, `localStorage` key `velscour2.1` | [Roster](../../src/ui/roster.js) and [App.keep](../../src/main.js) |
| Optional resource cache | Service worker and browser cache, with opt-in stored at `velscour2.keep` | [Storage UI](../../src/ui/storage.js) and [sw.js](../../sw.js) |
| Session | Current JS page, up to 12 hours. The database stores the session digest. | [Service client](../../src/lan/service.js) and [playerAPI](../../tools/online/index.php) |
| Online characters and shared chest | Account on IONOS. The page has a working copy while the online roster is active. | [OnlineRoster](../../src/ui/account.js), [App.useRoster](../../src/main.js) and PHP |
| Temporary guest kit | Current party area. Regenerated on travel. | [Party.select, visit and kit](../../src/lan/party.js) |
| Portable backup | Player-owned `.v2save` file or one optional encrypted snapshot per account | [Vault](../../src/ui/vault.js), [offlineBackup](../../src/ui/account.js), [restore](../../src/ui/roster.js) |

An account backup is a manual copy. It has no playable online slot, revision or shared inventory link. A normal online save excludes browser preferences and local heroes. The permanent online hero JSON is readable by the PHP service. Only the optional offline backup uses the player’s passphrase encryption.

## Identity and sign-in

1. The client requests a code using an email address. PHP validates it and computes a stable account identifier from the lowercased, trimmed address with HMAC-SHA256 and the private `settings.seed`. No provider-specific alias rules are applied.
2. PHP sends the eight-digit PIN by mail. It returns a random challenge to the requesting tab. The database keeps a challenge digest, a keyed PIN verifier, expiry and failure counter. The newest accepted request replaces the older challenge for that account.
3. Verification consumes the challenge and creates the account row if needed. The current client requests a ten-minute, single-use setup ticket. Only after verification can the service reveal the account’s username or allow password setup. Sign-in by code alone is disabled once a password is assigned.
4. A new or legacy player chooses a case-insensitive unique username and password. A returning player using recovery sees their existing username. Reset changes credentials, revokes old sessions and devices, and releases any play lease. Neither flow changes hero slots, shared chests, offline backup bytes or revisions.
5. Ordinary login uses the username and password directly. The server uses PHP password hashing and verification with Argon2id when available. A bcrypt fallback uses a keyed prehash to cover long passwords. Protect the stored hashes and account seed. Do not log passwords, tickets or session values. Verify algorithm availability before changing PHP environments.
6. The game keeps its normal session in memory for up to 12 hours. Room admission uses that session, then [separate room credentials](API.md#credential-boundaries) authorize transport. Login credentials never belong in a party invite or save file.

### Two separate opt-ins

The username and password form provides standard autocomplete hints. Where the browser exposes the Password Credential API, a separate checkbox requests password-manager storage after successful authentication. The browser controls whether it prompts, stores or fills a password.

**Keep me signed in** opts into a fixed 30-day device record. The service sets a Secure, HttpOnly, SameSite=None, Partitioned cookie named `__Host-v2remember` and stores a digest of its value. The game stores only the paired public selector in `velscour2.device` in local storage, after checking the cookie. A missing cookie leaves the current login usable and reports that persistence is unavailable. A successful resume creates a fresh session capped by device expiry. Signing out revokes the remembered device and linked sessions and clears the selector. This does not remove a password from the browser’s password manager.

The app schema contains no plaintext email column. Delivery providers process addresses, and hosting infrastructure may keep logs. Keep request bodies out of diagnostics. Treat the database seed as essential recovery data. A replacement seed changes the account identifier even for the same email.

## Choosing the writer

`App.useRoster` switches the app, gallery and shared data reference together and invalidates cached previews. `OnlineRoster` passes remote data into the base roster constructor, bypassing the local storage read, and overrides the writer. The client fetches the roster on entering the online menu. Cancelling before choosing a mode does not switch the active roster.

- **Offline** — `Roster.write` checks the previous serialized value before replacing it. A different tab writing first, a failed read or a quota problem triggers a warning. Never fix this by clearing site data.
- **Solo online or host** — `App.enter` calls `begin` before play. New slots come from the server’s level-one table for the chosen class. Existing slots must belong to this account. `App.keep` records the played hero and the writer sends the shared chest together with it.
- **Guest** — `Party.local` holds the selected character. The temporary world hero is a different object. `App.keep` prefers `Party.local`, so a scaled weapon or a host’s quest progress must never replace the owned hero. Guest rewards update that owned character.
- **Exit** — normal transitions wait for pending saves and release the account lease. Returning from the online gallery to the title reinstates the device roster. Closing the page is best effort. A mobile OS can terminate a tab before the last write.

### Example of a conflict

Two devices see revision 8. Device A starts hero A. Device B cannot start hero B during A’s lease, even though it is another hero, because both could update the shared chest. A saves and gets revision 9, then releases. B now has a stale revision and must fetch the roster again. Use the newly fetched revision with its matching data. Never attach a newer revision to an older chest.

A successful start or save sets the lease for 45 seconds. Expiry allows another session to take over. It does not renew login or cause an automatic save. A waiting guest can outlast the lease before gameplay begins. If someone else takes over, the old writer will fail its ownership or revision check.

## Retrying a save

The page attempts a save every ten seconds during play, on ordinary save hooks and on visibility or connectivity transitions. Guest reward changes also schedule a save after 750 ms. Timers can be delayed in background tabs.

1. `write` clones the current hero and shared chest. If a write is busy, the latest snapshot replaces any older pending snapshot.
2. `send` assigns the current revision to a single in-flight snapshot. On success it takes the returned revision, clears the in-flight copy and sends the latest pending snapshot.
3. The server stores a digest of the raw request with the new revision. If the response is lost, resending the identical last request under the same lease returns the committed revision. Reordering fields or editing the payload changes that digest. This handles the most recent write only.
4. A failed save pauses the game. **Retry save** attempts the in-flight data again before sending anything newer. **Reload last save** drops unsaved working data. A stale lease, stale revision, validation rejection or expired account session can require reopening the game.

`start` for an existing hero preserves the revision. Creating, renaming and saving increment it. Backups use a separate `backed` value. Replacing an older snapshot requires the last observed value, and PHP advances it monotonically even for two writes in the same second.

## Progress checks

[PHP validProgress and safeData](../../tools/online/index.php) check whether the stored character can accept an update. These checks catch invalid structure and large jumps. They cannot prove that a boss died or that an item dropped legitimately.

| Check | Current rule |
| --- | --- |
| Ownership | Session owns the account lease and active slot. Revision matches or this is the exact last confirmed request. |
| Structure | Class matches. Name passes server rules. Weapon and ranks are objects. Bag is an array of at most 512 entries. Skill slots are an array of six. |
| Numeric fields | Level, gold, XP, kills and scars are nonnegative integers within JavaScript’s safe range. Equipped item quality is an integer from 0 through 6. |
| Elapsed time | Let `t` be whole seconds since the stored hero update, clamped to 1 through 90. |
| Level | Cannot decrease. Maximum new level is the lesser of 100 and old level plus `3 + floor(t / 2)`. |
| Kill and scar gains | Cannot decrease. Maximum increases are `200 + 80t` kills and `50 + t` scars. |
| Gold | Can be spent. Maximum increase is `1,000,000 + 50,000t`. |
| Nested data | The server rejects selected prototype keys, angle brackets in strings or keys, null bytes in string values, nonfinite floats and string values over 16,384 bytes. A provided shared chest must contain a bag array. |

These are defensive bounds, not progression targets. A modified player can still submit plausible values. Inventory contents, quest state, XP sources and combat are not fully re-simulated on IONOS. Before adding trading, ranked ladders or prizes, design independent verification of item creation, transfers and rewards.

## Encrypted offline backups

[seal and unseal](../../src/ui/vault.js) implement one format for file downloads and account storage. The account path base64-encodes the same bytes and transmits no passphrase. The server checks the prefix and size. The browser authenticates, decrypts and validates the contents.

| Byte range, zero-based | Meaning |
| --- | --- |
| 0–3 | ASCII `V2B1`, also authenticated as additional data |
| 4–19 | Random 16-byte salt |
| 20–31 | Random 12-byte initialization vector |
| 32 to end | AES-256-GCM ciphertext followed by the 16-byte authentication tag |

The key comes from PBKDF2-HMAC-SHA256, 600,000 iterations, using the UTF-8 passphrase. Secure pages use Web Crypto. The optional plain-HTTP LAN helper serves the pinned Noble implementations. Use HTTPS for online play. A local file has a maximum size of 6 MiB including 48 bytes of overhead.

The payload is UTF-8 JSON. The reader accepts the original array of heroes and the newer object with `heroes` and `shared`. It validates the class, level, gear, slots, bag and chest shape before any write. `restore` checks the original local roster again, adds heroes under free keys and writes the combined result once. A populated chest wins over incoming contents. An empty chest keeps the larger expansion count. A failed validation or write leaves the original roster in place.

### When changing the save format

- Update the browser starter definition in [outfitting.js](../../src/game/outfitting.js), the PHP starter table and [all-class parity test](../../tools/online/account.test.mjs) together.
- Keep a reader for previously shipped encrypted files and a migration path for stored online heroes. Test old saves before tightening validation.
- Exercise two sessions changing a chest, a lost save response, a guest returning to solo, an empty and populated restore target, and a failed restore. Confirm no online slot appears under `velscour2.1`.
- Follow the [operations guide](OPERATIONS.md) before any database migration. Do not reset the seed, delete the database or publish a real save as a test fixture.
