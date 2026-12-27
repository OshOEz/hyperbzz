# Brief: settings panel, « Texture » as the default look, the bag, steady button places, zoom

Worktree `/data/Hyperbzz-moments`, branch `feat/reglages`, BASE `e7cea16` (= `origin/main`, live). `node_modules` is installed there.

## The maintainer's words (2026-12-27, binding; he decides the game, you do not reopen these)
> Egalement il faut une cohérence entre la position du bouton vision et mode tableau de vol (malle aussi)
> Le mode réaliste est par défaut et si le frame rate est instable ou trop bas ca propose de passer en mode Poly
> On renome realiste en mode Texture
> le switch est dans les paramètres et pas sur la page
> Au lieu de malle on met un sac a dos (icone ou image) et on renomme
> On peut zoom et dezoom (reinit avec le bouton de recentrage

## What exists (read it before writing)
- The look: `moteur/src/look.ts` (remembered choice, `?rendu=realiste|facettes`), `moteur/src/ui/look.ts` and `ui/buttons.ts`
  (the switch « Réaliste (bêta) » in the flight's row), `ui/free.ts` (the same switch in the free-flight panel),
  `scene/surfaces.ts`, `scene/materials.ts`, `main.ts` (`play()`/`open()`: a flip reopens the engine),
  `outils/capture.mjs --rendu realiste|facettes|paires`.
- The views: the flight board (`ui/deck.ts`, « Tableau de vol »: buttons Carnet, Malle, Vision) and the landscape view
  (« Vision »: buttons Malle, Tube, Tableau de vol, plus the round « Recentrer » at the top right, shown once the view was
  turned: `camera.ts`, `ui/buttons.ts`, `pages/game.ts`). The trunk: `ui/trunk.ts`, texts `trunk.*`.
- Frame measures already written for the free flight (`free.frames`, `free.heaviest`) and for the bench page: reuse that
  code for the frame watch, do not write a second one.

## 1. Names: « Texture » and « Poly »
- The realistic look is now « Texture » (fr) / "Texture" (en); the faceted look is « Poly » / "Poly". Player texts:
  « Mode Texture », « Mode Poly ». « (bêta) » goes away.
- Rename in code, tests, tools and documents where the old words are the look's name (`?rendu=texture|poly`,
  `--rendu texture|poly|paires`). No alias for the old values: the switch has been live for one hour.

## 2. Texture is the default
- A device with no remembered choice opens in Texture. A device that remembers a choice keeps it (read the old stored
  value correctly: whoever turned the beta on stays in Texture; whoever never touched it gets the new default — say in
  the report how you tell these apart, and what happens to someone who had turned it on then off).
- The promise is now the other way round: a player in Poly pays nothing of Texture (no texture built, no extra compile).
- **Safety net (controller's decision):** Texture has never run on WebGPU nor on a real phone, and it becomes what every
  player gets. If the scenery fails to open in Texture (an error while building the surfaces or compiling, or the first
  frames never come), the game reopens once in Poly by itself, says so in one line, and does not remember that as the
  player's choice. Find where `open()` already handles a failure and extend that path; test it with a fake that throws.

## 3. The frame watch: it proposes Poly, it never switches by itself
- Only in Texture, only while a landscape is on screen (flight in the landscape view, free flight), only once the scenery
  is loaded, never while the page is hidden; an interval over 1 s (a tab that slept) is not a frame.
- Rule (controller's choice, write it as constants in one place with a comment):
  rolling windows of 5 s; **too low** = median under 24 frames per second; **unstable** = more than 20 % of the frames
  longer than 50 ms. Two windows in a row over either line → one proposal.
- The proposal: a notice in the game's dressing (not `confirm()`), not modal, that does not cover the bee:
  « L'affichage saccade sur cet appareil. Passer en mode Poly ? » with « Passer en Poly » and « Garder Texture », and one
  line « Tu peux changer dans Paramètres. ». i18n fr and en. Announced to a screen reader (`role="status"` or the
  pattern the other notices use), reachable by keyboard, 44 px targets.
- « Passer en Poly » = the same path as the setting (remembered, engine reopened). « Garder Texture » = remembered on the
  device: never proposed again there (the setting stays in Paramètres). No proposal when `?rendu=` forces the look for
  the visit (that is also what keeps it out of every capture: this machine renders at 1 to 3 frames per second).
- Logic tested without a browser: feed frame intervals, get « propose » or not (low, unstable, a sleeping tab, a hidden
  page, loading, already refused, forced by the URL).

## 4. « Paramètres »: the look's switch leaves the page
- A panel « Paramètres » (fr) / "Settings" (en), in the dressing of the other panels (`ui/trunk.ts`, `ui/credits.ts`,
  `ui/logbook.ts`: same open/close, Escape, focus back to the opener, no focus trap left behind).
- It holds one setting for now: « Affichage » with the two modes Texture and Poly (a pair of radio buttons or the house
  switch — one clear state at a glance, each with a one-line hint: « Texture : herbe, tuiles et feuillages dessinés » /
  « Poly : facettes, plus léger »). Changing it reopens the engine as today.
- Opened by a gear button (icon drawn by you as inline SVG, accessible name « Paramètres », 44 px) on the flight board,
  and in the free-flight panel. **Not on the landscape view** (« pas sur la page »). The switch « Réaliste (bêta) »
  leaves the flight's row and the free-flight panel. « Tube » stays where it is.
- Do not move anything else into the panel.

## 5. The trunk becomes a backpack
- « La Malle » → « Le Sac à dos » everywhere a player reads it (title, button, hints, logbook lines, `docs/` where the
  player-facing name is quoted), fr and en ("Backpack"). Code identifiers may keep `trunk` (say so once in the report).
- The button carries a backpack icon drawn by you (inline SVG, the dressing's line and colours, no third-party file):
  icon + label where the row holds it, icon alone with its accessible name where it does not.
- One accessory is already called « Sac à dos de randonnée » (`item.acc-sac-a-dos`): leave it; say in the report where
  both names meet on one screen, if anywhere.

## 6. The same place for the same button in both views
- Measure today's rectangles first (flight board vs landscape view, phone upright 320/360/390 px, phone on its side,
  desktop) and put the table in the report.
- Then: the **view button** (« Vision » on the board, « Tableau de vol » on the landscape) sits in the same rectangle in
  both views — same edges, same size: a thumb that toggles twice does not move. The **bag** sits in the same rectangle
  in both views. The remaining places hold what is proper to each view (Carnet and the gear on the board; Tube on the
  landscape). One row of the same height in both views, safe-area insets included.
- A test or a capture check that reads the rectangles in both views and fails when they differ by more than 1 px.

## 7. Zoom
- In the landscape view and the free flight: pinch with two fingers, the wheel on a desktop, `+` and `-` on a keyboard.
  It moves the camera nearer to or farther from the bee along its line of sight (the orbit's distance in `camera.ts`),
  between bounds you choose and justify: near = the bee fills about half the height and the camera enters nothing;
  far = `BUDGET` still holds in the heaviest town you can count (`outils/budget-tour.mjs`, `build/views.ts`) — if the
  far bound must be small to hold it, keep it small and say so.
- « Recentrer » shows as soon as the view is turned **or** zoomed, and resets both. The automatic return of the view
  (what exists today for a turned view) treats zoom the same way — or say why it should not.
- One finger still turns; two fingers zoom and do not turn; a pinch must not zoom the browser's page; a gesture that
  starts on a button or a panel does nothing to the camera. `prefers-reduced-motion`: no animated zoom.
- Logic tested without a browser (bounds, reset, wheel and pinch to distance).

## Must not change
`BUDGET`; the tile format and the fabrique; the server and its schema; no new dependency; no GitHub Actions workflow;
the replay of a moment stays identical to the live picture (`--parcours soir`, both looks).

## Evidence
- Tests first for each logic. `npm test`, `node outils/check.mjs` green.
- Under the capture lock (`. /data/.local/share/chromium-libs/env.sh && flock /data/Hyperbzz/fabrique/bruts/tmp/capture.lock …`,
  one capture at a time, other agents use it; `export TMPDIR=/data/Hyperbzz-moments/fabrique/bruts/tmp`):
  the flight board and the landscape view at 360 px with the new row; the panel « Paramètres »; the backpack; the
  proposal notice (forced by a test hook or injected slow frames, say how); the view zoomed in and out with
  « Recentrer »; `--parcours soir` in both looks; `--parcours vue` and `--parcours objet` still pass.
- Look at every picture you cite.

## Other branches (do not wait for them, do not copy them)
`feat/minicarte` (a 112 px map button at the top left of the landscape view, a full-screen map; it will land in `main`
before you finish) and `feat/accessoires` (the bee's gear; `outils/capture.mjs`, `docs/passation.md`). When your work is
done: `git fetch origin && git merge origin/main` (commit « Reprend le tronc »), keep all of the trunk; then a pinch or a
wheel that starts on the mini-map must not zoom the view, and the mini-map must not meet the row.

## Constraints
Code and comments in English; documents in French with all accents; no player-facing text hard-coded (i18n fr/en); public
repository: no person's name, no name of a game, film, character or franchise, no value of the production target. One
commit per coherent change, French messages in the style of `git log`, no attribution line, never `--no-verify`, no push.
Prefix shell commands with `rtk` when it has a form for them. You do not dispatch subagents. Mark what you decided beyond
this brief as « choix de l'agent ». `docs/passation.md`: the request of 2026-12-27 and what was built, what is not
verified (a real phone, WebGPU in Texture, the thresholds of the frame watch on real devices).

## Report
`/data/Hyperbzz/.superpowers/sdd/2026-12-26-ligne-lyon-valensole/task-reglages-report.md` (French): what changed with
file:line, commits, tests and counts, the rectangles before and after, the zoom bounds and the budget count, the pictures'
paths, every « choix de l'agent », what is not verified. Return only: status (DONE / DONE_WITH_CONCERNS / BLOCKED /
NEEDS_CONTEXT), head of the branch, one line of tests, the pictures to look at, concerns.
