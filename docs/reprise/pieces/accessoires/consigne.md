# Brief: every object on the bee in flight, looked at one by one, and put right

Worktree `/data/Hyperbzz-plateau`, branch `feat/accessoires`, BASE `8012465` (= `origin/dev`, what runs online).
The maintainer's words, verbatim:
> En sous agent sur du long terme affiche les différents objets sur l'abeille en vol et vérifie qu'ils sont bien placés

He is playing the live game on a phone and sees the bee from behind and from three quarters, in flight, wearing what the
trunk (« Malle ») gives. A hat that floats above the head, glasses inside the face, a backpack through the wings, shoes
beside the feet: that is what he wants found and fixed, for EVERY object, not for a sample.

## What exists (read before anything)
- `referentiel/accessoires.json` (the catalogue: id, family, anchor, model…), `moteur/src/bee/gear.ts` and
  `moteur/src/bee/anchors.json` (how an object is hung on a bone), `moteur/src/bee/bee.ts`, `poses.ts`, `rig.ts`.
- `docs/passation.md` (how captures run, the budget, the known limits) and the report of the task that made the trunk,
  `/data/Hyperbzz/.superpowers/sdd/2026-12-26-ligne-lyon-valensole/task-13-report.md`: it already names five
  accessories that go through the bee. Start from them, but trust only what you see.
- The outfits beyond the catalogue's first objects if they are wearable in the game: plumber's caps and overalls,
  the black cap and pullover of the pack, the armours. List what is actually wearable; anything that is not is out of
  scope (say so).

## The work, object by object — a long task, done to the end
1. **A bench.** The smallest tool that shows the bee as the game shows her in flight (same model, same rig, same flight
   pose and wing beat, same `gear.ts` code path — not a copy of the placement logic) wearing ONE object, and takes close
   pictures from fixed angles: front, back, left, right, three quarters from behind-above (the game's camera), top.
   Prefer an option of `outils/capture.mjs` or a small trial page under `moteur/` that it drives. Small viewport, close
   framing: this machine renders in software at 1–3 pictures per second. Captures run ONE AT A TIME for the whole
   machine: `. /data/.local/share/chromium-libs/env.sh && flock /data/Hyperbzz/fabrique/bruts/tmp/capture.lock <command>`
   (other agents queue on the same lock: batch your pictures per run, do not hold the lock while you think).
2. **A measure** that needs no browser if you can (node + three.js on the GLB and the rig): for each object on the bee
   in the flight pose, how much of it is inside the body (share of its vertices inside the body's surface), and how far
   it floats from the part it should touch (gap between the object and the surface at its anchor). Numbers rank the
   suspects; they do not replace the eyes.
3. **Look at every picture yourself** (Read the PNG). For each object write a verdict in the ledger:
   « bien placé » / « à corriger » (what is wrong: floats, sinks, crooked, wrong scale, back to front, crosses the wings
   when they beat, crosses another part) with the angle that shows it.
4. **Fix the placement at its source** — the object's offset, rotation or scale on its anchor, or the anchor itself when
   every object of that anchor is off the same way — never by editing a model's geometry by hand. Re-capture, look again.
   Repeat until the picture is right, at most five rounds per object; past that, write what resists and why (e.g. the
   model itself is badly shaped: then the verdict is « modèle à refaire », with the reason — you generate nothing, you
   spend no credit, you call no outside service).
5. **Poses and combinations.** Once each object is right alone in the flight pose: check it in the other poses a player
   sees (resting, waking with the coffee, gliding/turning in free flight if the pose differs, wings at both ends of the
   beat), then the combinations that share a region (hat + glasses + headphones; scarf + pullover; backpack + wings;
   overalls + shoes + gloves; a full outfit). The trunk lets one object per anchor: only real combinations.
6. **Keep it checked.** A test that would have caught the worst cases you found (e.g. the measure of step 2 under a
   threshold for every catalogue object, run by `npm test` without a browser), so that a new object cannot be added
   crooked. Thresholds come from what you measured on objects you judged right by eye.

## Ledger — so that the work survives a cut
`/data/Hyperbzz/.superpowers/sdd/2026-12-26-ligne-lyon-valensole/task-accessoires-journal.md`: one line per object as
soon as it is judged (id, anchor, numbers before/after, verdict, round, picture path). If you are resumed after an
interruption, read it and continue where it stops. You are not done while one wearable object has no line, or has a
verdict you did not check on a picture taken after its last change.

## Deliverables
- Contact sheets (one PNG per family or per anchor, object × angle, labelled with the id), BEFORE (on BASE) and AFTER,
  under `fabrique/bruts/accessoires/` of the worktree (untracked scratch; give the absolute paths). They will be shown
  to the maintainer: readable on a phone, light even background, no text beyond ids and angles.
- The fixes, committed: one commit per coherent change (an anchor, a family), French messages in the style of
  `git log`, no attribution lines, never `--no-verify`, no push.
- `docs/passation.md` updated (the bench, the test, what remains wrong and why).
- Report (French) `/data/Hyperbzz/.superpowers/sdd/2026-12-26-ligne-lyon-valensole/task-accessoires-report.md`: the
  table of all objects with verdict before/after, what changed with file:line, the objects that need a new model and
  why, every choice the brief did not settle (« choix de l'agent »), what is not verified.

## Constraints
The budget must not move: no draw call and no triangle more (`BUDGET` tests stay green). `npm test` and
`node outils/check.mjs` green before you report. Code and comments in English, documents in French with all accents,
player texts through i18n, no person's name, no name of a game, film, character or brand anywhere.
`export TMPDIR=/data/Hyperbzz-plateau/fabrique/bruts/tmp`; nothing in `/tmp` (it is nearly full). Shared machine with
4 cores and ~7 GB: one heavy job at a time. Prefix shell commands with `rtk` when it has a form. No subagents.
Another branch edits `moteur/src/ui/buttons.ts`, `ui/deck.ts`, `ui/credits.ts`, `pages/game.ts` right now: stay out of
them unless the bench cannot exist otherwise, and then keep the edit to a few lines.
