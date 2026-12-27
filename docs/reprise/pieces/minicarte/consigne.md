# Brief: a mini-map on the landscape view, and the map « en mode GPS » behind a tap

Worktree `/data/Hyperbzz-vue`, branch `feat/minicarte`, BASE `8012465` (= `origin/dev`, what runs online).
The maintainer's words, verbatim:
> Il faut ajouter une mini map sur l'écran de vision
> Et quand on clique dessus on a la map en mode gps

« L'écran de vision » is the landscape view (what the « Vision » button of the travel card opens: the bee over the
country). Everything below the quote is the coordinator's design (« choix de l'agent » to write as such in the
documents); where the code or the data contradict it, say so and take the simplest thing that honours his two sentences.

## 1. The mini-map (always there on the landscape view)
- A small map, about 96–112 px on a phone, in the « carte de voyage » dress the game already uses everywhere (paper,
  ink, the palette and fonts of the card — reuse the tokens and CSS that exist, invent no new look).
- It shows where she is on her journey: the line Lyon → Valensole, the part already flown told apart from the part
  ahead, the bee as a mark with her heading, the nearest named places. North up, the whole line or a window around her —
  pick what stays readable at that size (a 318 km line squeezed in 100 px says little: a window of some tens of km around
  her with the line's direction is probably better; show me both in pictures if unsure, and choose).
- Where: a corner of the landscape view that is free. NOT the top right: another branch puts a « Recentrer » button
  there when the player has moved the view, and its command row along the bottom gains a « Malle » button. Look at the
  current screen on a 360 px phone, upright and on its side, and on a desktop; it must cover neither the HUD nor the
  buttons nor the bee, and respect the safe areas.
- It is a real `<button>` with an accessible name through i18n (fr « Ouvrir la carte » / en « Open the map »), 44 px at
  least, visible focus. Hidden wherever the landscape view is hidden (the card view, the sheets), and in free flight over
  the plateau unless it is simple and right there (say what you did).

## 2. The map « en mode GPS » (opens on a tap of the mini-map)
What a car's navigation screen gives, with our own data and our own dress:
- Full screen over the landscape, the bee fixed in the lower third, **heading up** (the map turns, she points up), the
  line ahead of her drawn boldly, the line behind fainter, close enough to read the next places.
- What a GPS tells: the next named place ahead and its distance (« Valence, dans 42 km »), what is left to Valensole,
  when she lands or arrives — the values the travel card already computes (reuse its functions and its texts; do not
  compute a second version of anything).
- One control to switch between « suivre » (heading up, close) and « toute la ligne » (north up, the whole journey with
  the stages), and a close button; Escape closes; focus goes in and comes back to the mini-map; it is a dialog for
  assistive tech. Under `prefers-reduced-motion`, no smooth rotation or pan: the map jumps.
- It must stay right while she rests or waits (no heading change: keep the line's direction), on arrival, and in a
  replay if the landscape view exists there.

## 3. Data — only what the repository already holds
`referentiel/lignes/lyon-valensole/` (`ligne.json`: the points; `lieux.json`, `trace.json`, `emplacements.json`,
`plateau.json`) and `commun/` (the line, the places, the flight). Inventory first what can be drawn from them at no
cost: the line, the places, the stages; and, only if it is already in those files or cheaply derived from them, rivers,
relief, department borders. **No map tiles and no call to any outside service, no new dataset downloaded**: the game
loads nothing from third parties besides the weather, and a dataset needs a licence that allows republication and an
entry in `referentiel/SOURCES.md`. If the map looks bare with what exists, say what one more layer would bring and what
it would cost (which open dataset, how many kB) — a proposal in the report, not a download.
The map must work for any line of the network later (`referentiel/lignes/<id>/`): nothing written for this line only.

## 4. Cost
DOM, SVG or one 2D canvas: no three.js object, no draw call, no triangle — the `BUDGET` tests stay green. Redraw when
her position has moved enough to matter (about once a second is plenty), never per frame; nothing runs while the map is
hidden. The line's geometry for the map is prepared once, not per redraw. Mind the page's weight: no dependency.

## 5. Evidence
Tests first for the logic (the projection and the window around her, heading-up rotation, the next place ahead and its
distance at the start, mid-line, last km and at rest, the open/close and focus). `npm test` and `node outils/check.mjs`
green. Pictures, under the capture lock, ONE capture at a time for the whole machine
(`. /data/.local/share/chromium-libs/env.sh && flock /data/Hyperbzz/fabrique/bruts/tmp/capture.lock <command>`; other
agents queue on it): the landscape view with the mini-map on a phone upright, on its side, and a desktop; the GPS map
in « suivre » at two places of the line (one in a bend) and in « toute la ligne ». Give `outils/capture.mjs` the
smallest addition that opens the map, so that this stays checked. Look at your pictures yourself before reporting.

## Constraints
The smallest change that does it: new files for the map (`moteur/src/ui/…`), a few lines where the landscape view is
assembled. Another branch is editing `moteur/src/ui/buttons.ts`, `ui/deck.ts`, `ui/credits.ts`, `ui/logbook.ts`,
`ui/sheet.ts` and the pointer handling of the view right now: keep out of them, or touch a line or two at most.
Code and comments in English, documents in French with all accents, every player text through i18n (fr/en), no
person's name, no name of a product, brand, game or film anywhere (the word « GPS » as a common noun in a document is
fine; no navigation brand). One commit per coherent change, French messages in the style of `git log`, no attribution
lines, never `--no-verify`, no push. `export TMPDIR=/data/Hyperbzz-vue/fabrique/bruts/tmp`; nothing in `/tmp`. Shared
machine, 4 cores: one heavy job at a time. Prefix shell commands with `rtk` when it has a form. No subagents.
Update `docs/passation.md` (the map, its files, its choices marked « choix de l'agent », what is not verified).

## Report
`/data/Hyperbzz/.superpowers/sdd/2026-12-26-ligne-lyon-valensole/task-minicarte-report.md` (French): what a player
sees, the choices and why, what changed with file:line, commits, tests and counts, the pictures' absolute paths, the
layers that could be added and their cost, what is not verified. Return only: status (DONE / DONE_WITH_CONCERNS /
BLOCKED / NEEDS_CONTEXT), commits, one line of tests, the pictures to look at, concerns.
