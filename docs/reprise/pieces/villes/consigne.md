### Tâche « alléger les villes » : tenir le budget du moteur sur toute la ligne

This task is not a lot of the plan: it closes step 5 of lot 6 (« Voler toute la ligne dans
`outils/capture.mjs --page mesure --tous-les 5km` : budget tenu partout, aucune erreur »), which lot 6's review parked
here by ruling. Read `docs/passation.md`, section « La ligne entière », first: it gives the measures, where the
triangles come from, and the levers already proposed.

**The problem, measured.** `BUDGET = { triangles: 450_000, drawCalls: 150, fullTiles: 3, pixels: 1_500_000 }`. Computed
every 100 m from a settled view over the 317.8 km: on a phone, 135 views out of 3 179 pass 450 000 triangles, at worst
745 639 at km 185.3 (Orange) and 711 102 at km 93 (Valence); draw calls hold. On a desktop screen, 916 views pass one
of the two thresholds, at worst 1 040 917 triangles at km 93.4 and 202 calls. Buildings mostly: tile `849_6428` at
level 1 has 82 000 triangles, 59 000 of them walls and two-slope roofs; at km 185.3 the level-1 tiles make 404 000 of
the 745 639. Keeping only buildings of 100 m² and more at level 1 brings that view to 627 000; keeping none, to
497 000: **one lever is not enough**. A second line now exists on another branch and is worse (951 000 at the Louvre on
a desktop, 671 000 on a phone): whatever you do must be a rule of the engine, never a patch for one tile.

**What « done » means**
1. A command in `outils/` (or a test, if it runs in under a minute) that computes triangles and draw calls for every
   line of `referentiel/lignes/`, every 100 m, phone and desktop formats, without a browser, and fails with the list
   of the kilometres over budget. It is the same calculation as `moteur/src/build/build.test.ts` uses today — reuse
   it, do not write a second one. Give its output before any change: it must reproduce the numbers above.
2. The budget held on every view of the line, phone AND desktop, with the budget itself unchanged. Levers, in
   `moteur/src/build/` (and `wantedTiles` / `fullTiles` if needed): at level 1, flat roofs and small buildings left
   out or merged; at level 0, fewer triangles per near tree; `fullTiles` at 2 where the tiles are heavy; anything
   else you can show works. **The data in `referentiel/` does not change** (a tile says what is there and where,
   never how to draw it), and neither does `BUDGET`.
3. It must not show. For the three heaviest places (km 93, km 185.3, and the densest view of Lyon), a picture before
   and after, same camera, phone format, which you look at: the town must still read as that town — its skyline, its
   big buildings, the river. Say honestly what was lost. If holding the budget on a desktop screen costs more than it
   is worth, hold it on the phone, give the desktop numbers and the two options with what each costs, and stop there:
   the maintainer chooses.
4. Step 5 of lot 6, for real: `flock /data/Hyperbzz/fabrique/bruts/tmp/capture.lock node outils/capture.mjs --page
   mesure --tous-les 5km`, phone format, to the end of the line: budget held everywhere, no error. The earlier run
   fell at km 95 with the page's memory gone from 0.7 to 1.3 GB in about twenty places: find out whether that is a
   leak (tiles, geometries, textures or shadow sets not released when the slider jumps — `TileStream`, `dispose`) or
   memory not yet returned, with a measure (the page logs its memory during this run), fix it if it is a leak, with
   a test, and say what a real flight (no jumps) keeps in memory over 20 km.
5. The seventeen heaviest tiles that were never compared to the aerial photograph: compare them (the fabrique's
   `--controle` pictures), say which are wrong, fix nothing in the data yourself.

**TDD.** Each lever comes with a test in `moteur/src/build/build.test.ts` that fails before (a count over the real
heavy tiles is a fine test).

**The engine as built** (read it, do not redefine it): `moteur/src/build/{index,buildings,trees,ground,crops}.ts`,
`moteur/src/stream.ts` (`TileStream`, the cap on shadow objects prepared per image), `moteur/src/camera.ts`
(`WIDEST = 68.4`: the view is bounded so that a phone on its side holds the budget — your counts must use the same
bounded view), `moteur/src/worker.ts`, `moteur/src/bench.ts`, `outils/capture.mjs`.

**Where you work.** The worktree and branch named in your dispatch, created for you from `dev`. See `npm test` and
`node outils/check.mjs` green before writing anything. Do not touch any other worktree. No push. Never `--no-verify`.
No subagents. Wherever the project rules say `/data/Hyperbzz` and `feat/ligne-lyon`, read your worktree and branch.

**Machine.** `mkdir -p fabrique/bruts/tmp && export TMPDIR="$PWD/fabrique/bruts/tmp"`; prefix shell commands with `rtk`
when an rtk form exists. The machine is shared and loaded (4 GB, no GPU, software rendering at 1 to 3 images a
second): **one Chromium capture at a time on the whole machine**, always under
`flock /data/Hyperbzz/fabrique/bruts/tmp/capture.lock <command>`, after `. /data/.local/share/chromium-libs/env.sh`.
The full run of point 4 takes 1 to 4 hours and holds the lock: do everything else first, run it once, last, and if it
is cut say exactly where and why rather than running it again and again. WebGPU does not run here: WebGL 2 fallback.

**Before you report**: `git fetch origin dev`; if `origin/dev` moved, `git merge origin/dev`, resolve, and re-run
`npm test` and `node outils/check.mjs`.

**Commits.** One per coherent change, French imperative titles, no attribution line. `docs/passation.md` kept true:
the section « La ligne entière » says what is now held, what is not, and how to check.

**Report.** `task-villes-report.md` in this folder: the numbers before and after (phone, desktop, per lever), the
pictures, the memory finding, the seventeen tiles, tests (red then green), the agent's choices, what is not verified.
Final answer short: status, commits, one line of tests, concerns.

---

## Parked for this task by the review of the engine's long-frame work (same files — do these first, they are small)

`dev` now carries that work (`moteur/src/stream.ts`, `bench.ts`, the measurement page). Its last review approved it
for the trunk and left these, each with a test that fails before:

1. **Important — « Temps avec des carreaux manquants » also counts tiles that are shown.** `pending` counts every tile
   whose level is not the wanted one (`stream.ts`, around lines 96 and 103): a tile visible at level 1 and wanted at
   level 0 gives 1. On the last six kilometres 26 of the 41 arrivals in flight are plain level changes. The passation
   says this number « tranchera » whether bare relief shows: it over-estimates. Count only the tiles that are absent
   (nothing of them on screen), keep the other count under a true name if it is useful, and make the passation true.
2. The wiring of the two new measures is not tested: removing `scene.pending > 0` from the `push`, or the call to
   `arrivals.slept`, leaves `bench.test.ts` green.
3. « Décor complet » counts as complete a scenery one of whose tiles was given up: it must not.
4. `stream.test.ts`, test 5: its title says « gets its tiles in two of them » and the test expects 3 images at 330 ms;
   « eleven at most » holds only when the long interval reaches the cap (128 ms or more) and the short one is 17 ms
   (100/17 gives 14, 130/8 gives 12). Make title and comment true.
5. The 2 s above which an interval no longer raises the cap is held by no test (1 600 and 19 000 ms pass), and the
   step it makes (the 374-caster tile takes 1 image at 1 999 ms per image, 6 at 2 000) is written nowhere: hold the
   value by a test either side, and say the step in the comment.
6. `docs/passation.md`: « les douze carreaux voulus à l'ouverture » is true at Lyon only (the measurement page wants
   15, the line from 11 to 17); the state table at the top does not mention the long-frame work; « Prochaine action »
   still says to open a pull request that is merged.
7. Never run on the merged trunk: `node outils/capture.mjs --webgpu`, `--perte-gpu`, `--veille`. Run each once under
   the lock, early, and report what it prints — if WebGPU cannot start on this machine, say so with the output and go
   on; do not spend the task on it.
