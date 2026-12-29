# Velscour 2 multiplayer service

The game runs on [GitHub Pages](https://agilancer.github.io/velscour2/#online). This folder contains the [IONOS service](https://velscour.com/multiplayer/) and the local tests that exercise it.

**Deploy only [index.php](index.php) and [index.html](index.html)** under the site’s `/public/multiplayer/` directory. The PHP file is the only executable entry point. The HTML file is the public landing page. Leave the site root and unrelated files alone. Merging this repository does not update IONOS.

[Read the deployment and recovery procedure](../../docs/online/OPERATIONS.md) before changing the service. PHP derives a private SQLite path outside the document root. The database contains the account seed and player progress. Keep it, backups, session data and mail logs out of Git and all public directories.

## Local verification

With a recent Node.js and PHP CLI with PDO SQLite on a POSIX system, run from the repository root.

```sh
php -l tools/online/index.php
node --test tools/online/*.test.mjs
```

The [fixture](fixture.mjs) starts a local PHP server with a disposable database and local mail capture. [Account tests](account.test.mjs) cover sign-in and saves. [Channel tests](channel.test.mjs) exercise packet delivery. [Password tests](password.test.mjs) cover migration, login, cookies and recovery. The [eight-seat example](eight.test.mjs) assembles a full relay party and checks guest recovery. None belongs in the live web directory.

## Reference

- [Player guide and troubleshooting](../../docs/ONLINE.md)
- [API actions, permissions, limits and error codes](../../docs/online/API.md)
- [Account identity, save conflicts, validation and encrypted backups](../../docs/online/SAVES.md)
- [Transport, snapshot layout, reconnects and combat authority](../../docs/online/NETWORK.md)
- [Browser tests, field checks and release checklist](../../docs/online/TESTING.md)
