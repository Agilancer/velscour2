# The game at velscour.com/v2

[Operations of the multiplayer service](OPERATIONS.md) · [Accounts and saves](SAVES.md) · [Upload tool](../../tools/ship/v2.mjs) · [Server rules](../../tools/ship/v2.htaccess)

GitHub Pages carries one gigabyte, and the game has reached it. So the code stays on GitHub and the game is played from the owner's IONOS webspace (358 GB, with SSH). **Live since 1 January 2027.** The first upload took twelve minutes. IONOS allows every line of `.htaccess`, and its SFTP replaces a file in one step. Played there by Auto at 390x844, 844x390 and 1280x720 with nothing missing. From one PC, once, with an empty cache: 12 to 15 seconds to the title and 10 to 12 into a land, against 11 and 4 on GitHub Pages. Every link has pointed here since that day.

## How it works

The workflow **Publish to velscour.com/v2** compares the commit with the list of what the server has (`.published.json`, Git's own fingerprints) and sends only the difference over SFTP, which SSH access includes.

| Step | Why |
| --- | --- |
| New files go straight to their place | Nobody asks for them yet. A broken upload goes on where it stopped. |
| Changed files are laid beside the game, then all moved into place | Nobody gets half a file. The time in which old and new are mixed is short, not zero. |
| The pages go last, every time | [sw.js](../../sw.js) knows a new release by the date of the page. |
| What the game no longer has is removed | Only files the tool put there itself. More than a fifth at once is refused. |

`docs`, `tools` and `.claude` are never sent. The tool accepts only a folder named `v2`, and refuses one that holds files it did not put there. `multiplayer`, the home page and the database are outside it.

## Setting it up (the owner, once)

Never paste a key or a password into a chat, an issue or a file of the repository: it is public.

1. **Make a key for this purpose only**, on your own computer, without a passphrase (the workflow cannot type one):

   ```powershell
   ssh-keygen -t ed25519 -N '""' -C velscour-v2 -f "$HOME\.ssh\velscour_v2"
   ```

2. **Give IONOS the public half.** Sign in with the SSH user from the IONOS control panel, then add the one line of `velscour_v2.pub` to `~/.ssh/authorized_keys` on the server (folder mode 700, file mode 600). If your package takes keys in the control panel, use that.
3. **The folder is `/public/v2`.** That is the path over SFTP, which the tool uses. Over SSH `pwd` names the same folder differently (`/home/www/public`), and with that the upload says "not found". To look for yourself: `sftp`, then `ls /public`; `multiplayer` must be in the list. Do not create `v2`: the tool does.
4. **Fetch the server's fingerprint** and compare it with the one IONOS publishes or the one you accepted when signing in. This is what stops somebody else posing as the server:

   ```powershell
   ssh-keyscan -t ed25519,rsa,ecdsa YOUR-SSH-HOST
   ```

5. On GitHub: **Settings → Environments → New environment**, named exactly `velscour-v2`. Tick **Required reviewers** and choose yourself. Under **Deployment branches** allow only `main`.
6. In that environment add these **secrets**:

   | Secret | Value |
   | --- | --- |
   | `V2_HOST` | The SSH server name |
   | `V2_USER` | The SSH user |
   | `V2_DIR` | `/public/v2` |
   | `V2_KEY` | The whole content of the file `velscour_v2` (the private half, without `.pub`) |
   | `V2_KNOWN_HOSTS` | The lines from step 4 that do not begin with `#` |
   | `V2_PORT` | Only if it is not 22 |
   | `V2_PASSWORD` | Only if keys do not work. Leave `V2_KEY` empty then. |

The SSH user can probably reach the whole webspace, the multiplayer database included. That is why the key belongs in the protected environment and nowhere else. If it ever leaks, delete its line from `authorized_keys`.

## Publishing

1. **Actions → Publish to velscour.com/v2 → Run workflow**, mode **rehearse**. It signs in, says what would be sent, and changes nothing.
2. The same with mode **publish**. The first time sends about 1 GB in 10,000 files; on 1 January 2027 that took twelve minutes. If it breaks off, run it again.
3. The last step asks the server for one file of each kind and fails if type, size, packing or caching is wrong. The game is live by then: go back if it matters.
4. **By itself (on since 1 January 2027, without a reviewer):** the repository variable `V2_AUTO` with the value `yes` (Settings → Secrets and variables → Actions → Variables) publishes after every merge to `main`. With a required reviewer each one still waits for a click; without one it is live with nobody asked. `no` pauses it. Nothing tests the game itself on the way: that is the work of whoever merges.

**Going back:** revert the commit on `main` and publish again. **Taking it down:** delete the folder `v2` in the file manager; nothing else depends on it.

## What is left of the switch from GitHub Pages

Nobody was playing yet, so the owner decided that heroes kept on a device at the old address need not come along (1 January 2027): **no notice and no time of transition are to be built.** Online heroes are on the account and work at both addresses. The links in the repository point here.

1. Play it at velscour.com/v2 on a phone: a new hero, sound, online play as host and as guest.
2. Then the owner turns GitHub Pages off (Settings → Pages → Unpublish). The repository stays as it is. From then on the limit of one gigabyte is gone, and `https://agilancer.github.io` can leave `tools/online/index.php`, `tools/lan/server.mjs` and their tests.

The repository itself keeps growing (2.6 GB with its history on 31 December 2026). This does not cure that.

## The rules of the server

- `www.velscour.com` sends on to `velscour.com`: to a browser they are two games with separate saves.
- No `RewriteEngine` in `/v2/.htaccess`: it would switch off the rules of the site above, perhaps the way to https among them.
- Code is asked for anew each time and answered "unchanged"; models, sound and pictures keep ten minutes, as on GitHub Pages.
- An error 500 on everything under `/v2/` means that IONOS does not allow one of the lines in `.htaccess`.

- **If `/v2/` and `/multiplayer/` are suddenly 404 and the home page shows the multiplayer page,** the domain points at `/public/multiplayer` and not at `/public` (it happened on 1 January 2027; no file was lost). The owner sets it back in IONOS under Domains & SSL. Nobody signs in until then: the service looks for its database beside the folder the domain points at, and would begin an empty one.

## Tests

```bash
node tools/tests/v2ship.mjs        # the upload against a real sftp-server on a throwaway folder
node tools/ship/v2.mjs plan        # what would be public, and its weight; reads the last commit
node tools/ship/v2.mjs check https://velscour.com/v2/
```

The workflow **Check the way to velscour.com/v2** does the first two on every pull request that touches them, and tries the rules in a real Apache.
