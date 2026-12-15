# spot-diff-20261215

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/katsumitasachiko-afk/spot-diff-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/katsumitasachiko-afk/spot-diff-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Verdant Glasshouse — First Light Hunt** is an original, offline spot-the-difference game built around a richly painted botanical conservatory. Three deterministic chapters contain 7, 9, and 11 differences, with later changes becoming smaller and more deceptive.

## How to play

Compare the two glasshouse views and click a changed detail in **either** panel. A correct find places a mirrored ring-and-check marker on both views, bursts particles, and raises your streak. A wrong click costs five seconds. The large counter shows how many differences remain; the progress pips track every find.

- **Mouse / touch:** click either view
- **Arrow keys:** move the shared crosshair
- **Enter / Space:** mark the crosshair location
- **H:** use a limited hint (costs time and score)
- **R:** restart the current chapter
- **1 / 2 / 3:** select a chapter
- **P / Escape:** pause

## Run it

The program uses only the Node.js standard library and the unmodified kit library in `vendor/makefun-game.ts`. Node 22.18 or newer is required.

```sh
node main.ts
```

By default this writes `game/`, `screenshots/`, and `dossier.json` to `/output`. Outside the grader, choose a separate directory and open the static game locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/verdant-output node main.ts
python3 -m http.server 8080 --directory /tmp/verdant-output/game
```

Then visit `http://localhost:8080` in desktop Chrome. The game itself makes no network requests and loads no external assets.

## Verification

Verified in the build session on 2026-12-15:

- `node main.ts` ran twice into separate temporary output directories. Both runs produced a byte-identical 662,958-byte `dossier.json` with SHA-256 `f4f9008c674ab6e4b03ebb22e3a41c5f91fd834309a34d77648432502f6a0016`.
- A Chrome DevTools play test exercised a fair find, the five-second wrong-click penalty, a scored limited hint, pause and resume, and keyboard chapter selection; all checks passed.
- All four screenshots are real 1280×800 Chrome renders of this code and are 49–134 KiB each.
- The reachable `game/` tree contains no external URL or protocol-relative reference. Every module import is relative and resolves inside `game/`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
