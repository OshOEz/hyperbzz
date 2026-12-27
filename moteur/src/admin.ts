// Starts admin.html, the maintainer's panel: a page of its own, so no player downloads it and the server can hide it (choix de l'agent).
import type { Place } from '../../commun/line.ts';
import { language, texts } from './language.ts';
import { createPanel } from './pages/admin.ts';

let places: Place[] = [];
try { places = await (await fetch('./referentiel/lignes/lyon-valensole/lieux.json')).json(); } catch (error) { console.error(error); } // the line is then drawn without its towns
const { panel, look } = createPanel(texts, language, places);
document.body.append(panel);
document.addEventListener('visibilitychange', look);
