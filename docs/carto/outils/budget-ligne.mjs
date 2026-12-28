// Counts what every view of one line draws, against the budget of the engine. Run it from the tree of the route:
//   node <kit>/docs/carto/outils/budget-ligne.mjs dieppe-rouen [100]     the step, in metres
// outils/budget.mjs cannot be used on a route: it counts every line, and stops on noeuds.json.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const [id, step = '100'] = process.argv.slice(2), tree = (path) => join(process.cwd(), path);
const { conclude, countLine } = await import(pathToFileURL(tree('outils/budget-vues.mjs')).href);
const { length } = JSON.parse(readFileSync(tree(`referentiel/lignes/${id}/ligne.json`), 'utf8'));
conclude(await countLine({ id, from: 0, to: length, step: Number(step) }));
