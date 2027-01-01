# Running the multiplayer service on IONOS

[Service files](../../tools/online/README.md) · [API contract](API.md) · [Accounts and saves](SAVES.md) · [Test plan](TESTING.md)

## Deployment boundary

| Location | Purpose | Release process |
| --- | --- | --- |
| [velscour.com/v2](https://velscour.com/v2/) | Game files, assets and title screen | The workflow **Publish to velscour.com/v2**: [Hosting](HOSTING.md). GitHub Pages still serves the game at the old address until the owner turns it off; nobody is sent there any more. |
| [Online play landing page](https://velscour.com/multiplayer/) | Player instructions and game link | Upload [index.html](../../tools/online/index.html) to `/public/multiplayer/`. |
| [Service health](https://velscour.com/multiplayer/index.php) | PHP sign-in, saves, room directory and HTTPS relay | Upload [index.php](../../tools/online/index.php) alongside the landing page. |
| Sibling of the IONOS document root | `.velscour-private/parties.sqlite` | Persistent state. Keep outside every public directory and out of Git. |

These are separate deployments. A GitHub merge does not upload PHP to IONOS. The old temporary service redirects visitors to the new landing page. Its previous game API is retired. Do not point clients back to it.

The current document root is `/public` in the hosting account’s file manager. PHP derives storage from `dirname(realpath($_SERVER['DOCUMENT_ROOT']))`. Confirm the configured root before moving to another hosting contract. Changing the root can silently point the app at an empty database. Protect the private directory from every domain on the account.

## Release steps

1. Identify the last working game commit and the exact deployed versions of both service files. Keep their copies privately. Read the changes to request fields, starter kits, migrations and client versions. Run the [offline checks](TESTING.md).
2. Before a schema or data change, make and verify a consistent database snapshot. Test the change against a disposable database first. A service-only rollback can fail if old code cannot read the new schema.
3. Confirm HTTPS, PHP 8.1 or later, PDO SQLite, JSON, mail delivery from the domain, sufficient private disk space and a writable parent of the document root. The app requests private directory permissions and a three-second SQLite busy timeout. Check request size limits if large backups fail.
4. In the IONOS Webspace Explorer, select the hosting space serving **velscour.com**, then **public → multiplayer**. Upload the two files listed above when changed. Do not replace the root home page, root `.htaccess`, unrelated assets or other sites. Never upload test fixtures, database exports, old PHP copies with alternative extensions or a ZIP of the repo.
5. Prefer a backward-compatible service update before releasing a client that needs new fields. Keep old clients working while tabs and caches turn over. A PHP file upload is a live change. Verify it before proceeding.
6. Run the smoke checks below. Merge the game PR, publish it ([Hosting](HOSTING.md#publishing)) and wait for the run to go green, then check the actual game URL and its service client. Record both versions, time and results in the release notes.
7. When only guide or test files change, no IONOS upload is necessary. Neither normal release path requires DNS, billing or mailbox changes.

## Smoke checks

Use an ordinary browser for the landing page and [game link](https://velscour.com/v2/#online). The following read-only checks work from a terminal with curl. The final request intentionally omits credentials. None sends email, starts a party or changes player progress.

```sh
endpoint=https://velscour.com/multiplayer/index.php
origin=https://velscour.com
curl -fsS "$endpoint"
curl -sS -i -H "Origin: $origin" -H 'Content-Type: text/plain;charset=UTF-8' \
  --data '{"action":"list"}' "$endpoint"
curl -sS -i -H "Origin: $origin" -H 'Content-Type: text/plain;charset=UTF-8' \
  --data '{"action":"roster"}' "$endpoint"
```

| Check | Expected result | What it proves |
| --- | --- | --- |
| Landing page | Instructions and a link ending in `/v2/#online` | Correct path and static entry page |
| Service GET | HTTP 200, `Velscour 2`, API version 4 | PHP is executing. This path skips SQLite. |
| Directory POST | HTTP 200, `rooms` array and allowed origin matching velscour.com | Database opens, directory query works and cross-origin response is enabled. |
| Anonymous roster | HTTP 401, sign-in required | The account handler rejects anonymous reads. |
| Game | Title has both multiplayer modes. The [service client](https://velscour.com/v2/src/lan/service.js) targets IONOS. | The game deployment contains the intended client. |

An empty public room list is normal. Never publish private request bodies or a capture containing real party credentials. Use the fixture for routine sign-in, save and relay changes. For a planned live delivery check, use a consenting recipient and enter the code only in the requesting game tab.

## Data inventory

Service GET version **4** and SQLite `PRAGMA user_version` **3** describe different things. A fresh database creates schema 1 for room tables, then schema 2 for accounts and schema 3 for login credentials and remembered devices on the first valid database request. The schema 2 to 3 upgrade adds tables and indexes without rewriting heroes or changing the seed. The seed is generated when creating schema 2. Preserve it for the lifetime of the accounts.

| Tables | Contents | Recovery implications |
| --- | --- | --- |
| `settings` | Private seed for stable account IDs | Essential. A new seed makes existing accounts unreachable by email. |
| `accounts` | Account ID, revision, shared chest, encrypted offline backup, backup timestamp, active lease and save receipt | Restore together with heroes and settings from the same snapshot. |
| `heroes` | Owned slot, online hero JSON, update time | Contains progress and character names. Keep it private. |
| `credentials` | Unique username and password hash tied to the original account | Keep with the account seed, heroes and shared chest. Preserve PHP support for the stored algorithms. |
| `devices`, `device_sessions` and `setups` | Remembered-device digests, linked sessions and short-lived email setup grants | Revoke stale grants and device links after a security incident. Never publish cookie values. |
| `sessions` and `challenges` | Hashed login records, expiry and attempts | Treat as sensitive. Expired records can remain until cleanup. |
| `games` and `pipes` | Room capabilities, password verifiers, directory state, latest relay packets and timestamps | Transient and sensitive. Closing a game cascades to pipes. Never promise to resume a party after recovery. |
| `limits` | Request counters and expiry | Fixed-window abuse controls. A shared IP can affect several players. |

Expired rooms are ignored after 45 seconds. Cleanup runs on room creation and occasionally on other database traffic. Mailbox cleanup also runs during host updates. Account and hero records have no automatic expiry in this version. There is no self-service account transfer, email change or administrative recovery panel. Never edit identifiers by hand as an improvised account transfer.

## Snapshot and restore drill

A player’s encrypted offline export cannot restore the server. A complete server backup includes settings, accounts, heroes and the other SQLite tables in one consistent snapshot. Do not copy only a busy database file while a journal or WAL may contain pending work.

Use a backup facility that supports consistent SQLite snapshots, or the Python example below on a machine with authorized filesystem access. A hosting dashboard may not provide a terminal. With file-manager-only access, use a consistent provider snapshot or quiesce writes and obtain a complete private copy including associated SQLite files before working locally. Never create a public download endpoint for the database.

### Create a private snapshot

This example needs Python 3 with SQLite. Run it from a private directory outside the repository and web roots. Set `SOURCE` to the existing database and `DEST` to a **new**, protected location on encrypted storage. The source opens read-only. The script refuses to overwrite another file and prints no account contents.

```sh
python3 - "$SOURCE" "$DEST" <<'PY'
from contextlib import closing
from pathlib import Path
import os, sqlite3, sys
source = Path(sys.argv[1]).resolve(strict=True)
dest = Path(sys.argv[2]).resolve()
os.umask(0o077)
with closing(sqlite3.connect(source.as_uri() + '?mode=ro', uri=True)) as src:
    with dest.open('xb'):
        pass
    with closing(sqlite3.connect(dest)) as copy:
        src.backup(copy)
        if copy.execute('PRAGMA integrity_check').fetchall() != [('ok',)]:
            raise SystemExit('Snapshot failed integrity check')
        if copy.execute('PRAGMA foreign_key_check').fetchone():
            raise SystemExit('Snapshot contains a broken foreign key')
        if copy.execute('PRAGMA user_version').fetchone()[0] != 3:
            raise SystemExit('Unexpected schema version for this release')
        if copy.execute('SELECT count(*) FROM settings WHERE id=1 AND length(seed)=48').fetchone()[0] != 1:
            raise SystemExit('Missing account seed')
        if copy.execute('SELECT count(*) FROM heroes h LEFT JOIN accounts a ON a.uid=h.uid WHERE a.uid IS NULL').fetchone()[0]:
            raise SystemExit('Orphaned heroes')
print('Verified SQLite snapshot')
PY
```

A failed run can leave an incomplete destination. Quarantine it and use a fresh filename for a new attempt. Store a verified snapshot separately from the hosting account. Record its timestamp, schema and corresponding service commit. Decide a backup frequency and retention policy based on acceptable progress loss and available private storage. This repo does not schedule backups.

### Rehearse recovery away from production

1. Use a private test environment with outbound mail disabled or redirected to a local test mailbox. Use synthetic records for routine drills. Never commit a production copy, seed or mail log.
2. Restore into a new, empty private directory beside the test document root. Keep the source snapshot untouched. Do not combine database files with journal files from another generation.
3. Run the integrity, foreign-key, seed and orphan checks above. Compare aggregate account and hero counts with the expected snapshot. A structurally healthy database can still be the wrong snapshot.
4. With a known test account, verify that the same username and password find the same online hero and chest, an encrypted offline backup downloads, and another account cannot open the slot. Save a small change, release and reopen. Confirm the expected revision and progress. Use [the isolated fixture](../../tools/online/fixture.mjs) as the local layout reference.
5. A backup can contain active sessions, remembered devices, setup grants, challenges, rooms and leases as of its timestamp. For a live recovery, invalidate obsolete authentication and room state under a reviewed maintenance plan before accepting traffic. Preserve account identifiers, player data and revision history. Require fresh sign-in and party creation.

### If a release fails

- **Bad client, healthy data** — revert the affected client changes through GitHub, wait for Pages, then check a fresh tab and an existing browser profile.
- **Bad PHP, compatible schema** — avoid reverting password-enabled accounts to an email-only authentication policy. Roll forward an authentication fix where necessary. Otherwise restore the previous known-good PHP and landing files in the multiplayer directory only. Repeat the smoke checks. Preserve current saves.
- **Possible corruption or wrong database** — stop writes, retain the current state privately and compare the document root, seed continuity and schema before considering restoration. Restoring an older database can lose newer progress for every player. Confirm the recovery point and loss window before any replacement. Restore in a clean directory, verify, then reopen writes.

## Incident checklist

| Symptom | Check first | Next action |
| --- | --- | --- |
| GET works, POST returns 503 | Writable private parent, SQLite extension, disk, schema and locks | Check restricted host logs. The service hides exceptions. Do not delete the database to force recreation. |
| Sign-in accepted but no message | Sender domain, spam folder, recipient spelling, queue and delivery settings | PHP mail acceptance confirms handoff only. Preserve the matching From and envelope sender at `noreply@velscour.com`. Observe cooldowns. Never ask a player to send their PIN. |
| Browser forgets login | Device cookie settings and opt-in on a personal device | Check the exact allowed origin and credentialed responses. A browser can block the cross-site cookie. Offer password autofill. Never store passwords in local storage. |
| Browser reports a connection error | Exact HTTPS endpoint, origin, redirects, response type and certificate | Compare the directory smoke check with the page’s origin. Avoid wildcard CORS or exposing credentials in logs. |
| Everyone appears to have a new account | Document root or seed changed | Pause writes. Locate the matching original snapshot and database before creating new accounts. |
| One person sees old progress | Account, local versus online roster, tab and lease | Ask them to finish the other session and reopen the roster. Preserve any unsaved tab until they understand reload loss. |
| Backup alone fails | Encoded body, uploader limits, timestamp and 6 MiB decoded limit | Preserve the current backup. Refresh metadata and test with a synthetic roster. |
| Rooms disappear or feel slow | Host tab suspension, relay use, POST times and 429/503 rates | Compare direct and relay-only runs. Check concurrent PHP requests, disk and SQLite write contention before changing polling. |
| Website shows PHP source or private data | PHP execution or document-root configuration | Disable exposure immediately, preserve incident evidence privately and assess affected credentials and records before restoring service. |

For routine monitoring, keep request counts by action, status, latency, disk usage, database size and delivery failures. Exclude payloads, PINs, sessions, room secrets, SDP and save data. No monitoring service is installed by this guide.
