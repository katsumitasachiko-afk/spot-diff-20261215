# Research — Verdant Glasshouse

Research date: 2026-12-15. This document uses the coordinator-verified competition snapshot supplied in `brief.txt`, `competition.json`, and `requirements.json`; it does not inspect or infer the contents of blind entries.

## 1. Requirements and gate (exactly as brief)

- Competition: `best-spot-the-difference-game-20261215-0400`, “Make the best spot the difference game”.
- Reward: `$100` free (`entryFeeUsd: null`); 50 paid places share the `$100`.
- Open: `2026-12-15T04:00:00Z` (11:00 WIB). Close: `2026-12-16T04:00:00Z` (11:00 WIB on 16 December).
- Deliverables: a public GitHub repository created after opening, an OSI-approved license, `main.ts` (Node 22) at repository root, `vendor/makefun-game.ts` copied unchanged from the kit, static `game/` files that play in desktop Chrome without network access, and 3–4 real screenshots under `screenshots/`.
- Harness: `program/v1`, in a sandbox without network. `main.ts` writes `game/`, `screenshots/`, and `dossier.json` to `/output`; `MAKEFUN_OUTPUT_DIR` stands in for `/output` outside the grader. The program runs twice and both runs must produce the same bytes.
- `game_files` gate: plain files and directories only (no symlinks), at most 993 entries, at most 48 MiB total, every path at most 1,000 UTF-8 bytes, and `game/index.html` at most 1 MiB.
- `references` gate: every reference in `index.html` and every reachable script is a `data:` URI or a regular file inside `game/`; nothing loads over the network. Reachable scripts contain no `http:`, `https:`, protocol-relative, or other external scheme.
- `screenshots` gate: 3–4 PNG/JPEG images, each at most 256 KiB, long side at most 1280 pixels, short side at least 480 pixels. The first by name is the cover.
- `dossier_matches` gate: `dossier.json` is byte-for-byte what `buildDossier` writes from `game/` and `screenshots/`, and is at most 1.5 MiB.
- Judge view: one contact sheet (cover first and large on top, remaining screenshots small beneath, fitted to 768×480) plus a short source outline. The cover therefore must immediately show two near-identical pictures side by side, markers on found differences, several still unfound, and a large remaining counter.
- Structure target: the game’s own source is split into plainly named files, each with one clear job, and readable declaration names.
- This build is original: all game art, sound synthesis, names, and copy are authored in this session; the kit library remains untouched.

## 2. RANK / field

At the verified 11:02 WIB check, only three rival submissions were visible. All are `sourceWithheld` / blind, so their source and game contents are not readable and their scores are not readable. Their **titles only** are:

1. “Twin Lanterns — Spot the Difference”
2. “Spot the Difference”
3. “Deft Mosaic YXVK8”

No claim is made here about rival artwork, mechanics, quality, score, or rank. The practical saturation conclusions are limited but clear:

- The lantern theme is taken by the visible title “Twin Lanterns — Spot the Difference”; this build avoids lanterns, glowing festival objects, and a matching title.
- The generic title phrase “Spot the Difference” is taken; this build does not use it as the public title.
- The visible “Mosaic” angle suggests that a plain tile-mosaic game would be less distinctive; the chosen build instead uses a continuous illustrated conservatory scene with authored botanical objects.
- With only three blind rivals and no readable contents, no defensible winner pattern can be inferred. The only reliable inferred pattern comes from the public criteria themselves: a visibly complete, playable hunt should win first; rising difficulty, satisfying feedback, a useful hint, and legible time pressure decide later comparisons.

## 3. Rules

- **Validity before judging:** the sealed five-row gate decides whether an entry reaches the judge. It checks game tree limits, references, screenshots, exact dossier bytes, and JS parseability. Only a valid entry is rated.
- **Pairwise judging:** every game is judged in both entry orders. The judge returns A/B, a short reason, and a margin from 1 (hair) to 5 (overwhelming). The first criterion on which two entries differ decides, unless a later criterion differs by much more.
- **Fixed baseline:** four fixed house games, weak to strong, are judged alongside entries in every heat, so each entry’s rate is measured against the same games.
- **Development:** each valid entry plays 12 development games against the house games (24 judge calls across both slot orders).
- **Final field:** after the deadline, the top 200 on the development board plus any valid but unrated entries and house bots enter the final. The final heat has 3 Swiss rounds, followed by a playoff in which the top 40 entries play one more game.
- **Blind rounds:** this competition has 4 blind rounds. The next cutoff is 17:00 WIB on 15 December (10:00Z), then 23:00 WIB, 05:00 WIB on 16 December, and the final cutoff at 11:00 WIB on 16 December. Nothing is judged publicly at submission; each round publishes the entrant’s own result and nearby board positions.
- **Quota / Force_Last:** at most 10 submissions per UTC day and 20 total for this competition; country-tier and platform caps may be lower. Blind rounds allow one entry per account in each round even if ordinary quota is reached, but it still counts toward daily limits. `Force_Last` means the latest received submission counts unless an earlier finished entry is explicitly picked as final.
- **Tie-break:** within a ranking group, an exact win-rate tie goes first to the entry that won more head-to-head playoff games between the tied entries, then to the earlier receipt.
- **Originality:** copying another commercial game’s names, characters, art, music, or levels loses to an original entry. The selected concept, artwork, labels, and synthesized sounds are original.

## 4. Make Fun judging criteria (priority order, quoted verbatim)

1. “A complete spot the difference game, shown in screenshots of the game itself: two near-identical pictures side by side, markers on the differences found, several still unfound, and a counter of how many remain. An entry that is not a playable game loses to one that is.”
2. “Fun and depth: differences that are fair but not obvious, sets that raise the difficulty, and a hunt that stays fun after ten finds.”
3. “Feel and polish: a mark that satisfies on each find, a hint that behaves, and time pressure you can feel in the frame.”
4. “Look and originality: scenes worth studying, differences hidden by design, and a style that carries both panels. An entry copying an existing commercial game's names, characters, art, music or levels loses to an original one.”
5. “Structure: the outline shows the game's own source split into files with one clear job each, named for what they do.”

The source outline is the fifth-priority criterion and receives only a small part of the 1,536-token judge view, so the screenshots are the primary presentation surface. The implementation therefore prioritizes unmistakable state in the cover, then fairness and escalation, then audiovisual feedback, while preserving a clear file outline.

## 5. Candidates, scoring, and selected build

Scores are editorial projections from 1 (weak) to 5 (strong) against the five criteria. “Risk” names the most likely reason a candidate could lose, rather than claiming measured rival performance.

| Concept and mechanic twist | C1 complete | C2 depth | C3 polish | C4 look/originality | C5 structure | Editorial / technical risk | Total |
|---|---:|---:|---:|---:|---:|---|---:|
| **Verdant Glasshouse** — dawn chapters in a botanical conservatory; a second panel is the same living scene after tiny authored changes | 5 | 5 | 5 | 5 | 5 | Dense illustration can hide clickable targets or consume too much source; mitigated with one reusable painter and explicit difference coordinates | **25** |
| **Tidal Map Room** — a coastal chart room shifts through tide stages, with buoy, map, and signal changes | 5 | 4 | 4 | 4 | 5 | Harbor imagery is common and high-detail line work can become visually noisy; small nautical text may be unreadable when shrunk | **22** |
| **Kite Weather Station** — a hillside observatory changes wind readings, flags, instruments, and cloud shapes | 4 | 4 | 5 | 4 | 5 | Weather symbols are familiar rather than original; an outdoor scene risks flatter art than an interior conservatory | **22** |
| **Orchard Switchboard** — a miniature orchard and irrigation board change fruit count, valve settings, signs, and crate contents | 5 | 5 | 4 | 5 | 5 | A grid-like orchard can drift toward the visible mosaic angle; more UI in the picture can compete with the comparison task | **24** |
| **Clockwork Desert Post** — an original miniature desert observatory changes by wind, shadow, mail flags, and instrument readings | 4 | 4 | 4 | 5 | 5 | Strong concept but less immediately coherent as one near-identical illustrated pair; clockwork art needs especially careful rendering | **21** |

### Three-word angle saturation check

Chosen public angle: **Verdant Glasshouse First** (title: “Verdant Glasshouse — First Light Hunt”).

- “Twin Lanterns — Spot the Difference”: overlap = none; no lantern/festival motif or generic title.
- “Spot the Difference”: overlap = none; the title names a specific place and hunt rather than the genre alone.
- “Deft Mosaic YXVK8”: overlap = none; a continuous botanical illustration replaces a mosaic/grid angle.

Only the visible titles were checked because blind source and contents are unreadable. The selected three-word angle is therefore not visibly saturated at the verified check.

### Chosen build: Verdant Glasshouse

Three deterministic chapters, **7 / 9 / 11 differences**, progress from clearly observable changes to small color shifts, missing leaves, moved pots, count changes, pattern flips, and altered sign wording. Clicking either panel marks the corresponding place in both panels. A ring/check marker, particles, score/streak feedback, and a synthesized chime reward each fair find; wrong clicks shake the frame and cost five seconds. A visible timer bar and numeric clock create pressure. Limited hints pulse a quadrant and charge time/score. Both level-complete and full-game-complete overlays are implemented. Keyboard controls cover arrows, Enter/Space, H, R, 1/2/3, and P. The cover screenshot is level 2 with four finds and five still unfound, so criterion 1 is visible without an overlay.

### Judge-criterion implementation checklist

- [x] **Criterion 1:** “A complete spot the difference game … two near-identical pictures side by side, markers on the differences found, several still unfound, and a counter of how many remain.” — `screenshots/1-cover.jpg` shows the two painted greenhouse panels, four green ring/check markers mirrored across both panels, five visibly unfound differences, and the large **5 REMAIN** counter. `game/src/game-state.js` makes the same state playable with click, touch, and keyboard input.
- [x] **Criterion 2:** “Fun and depth: differences that are fair but not obvious, sets that raise the difficulty, and a hunt that stays fun after ten finds.” — `game/src/difference-sets.js` defines deterministic 7/9/11-difference chapters; `screenshots/3-level3.jpg` proves the third chapter, while escalating chapter timing, subtler edits, scoring, and streaks sustain the hunt after ten finds.
- [x] **Criterion 3:** “Feel and polish: a mark that satisfies on each find, a hint that behaves, and time pressure you can feel in the frame.” — `game/src/markers.js` draws mirrored ring/check markers and particles, `game/src/audio-synth.js` supplies original WebAudio chimes/thuds, `game/src/hint.js` pulses a real unfound quadrant, and the always-visible timer strip plus numeric countdown makes pressure legible.
- [x] **Criterion 4:** “Look and originality: scenes worth studying, differences hidden by design, and a style that carries both panels.” — `game/src/scene-painter.js` authors one continuous greenhouse illustration for both canvases; `game/src/difference-sets.js` hides changes inside foliage, pots, glass, instruments, and labels rather than using arbitrary colored dots.
- [x] **Criterion 5:** “Structure: the outline shows the game's own source split into files with one clear job each, named for what they do.” — `game/src/scene-painter.js`, `difference-sets.js`, `game-state.js`, `input.js`, `hud.js`, `markers.js`, `hint.js`, `audio-synth.js`, and `main.js` each have one declared job and readable function names.
