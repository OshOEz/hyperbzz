// Starts admin.html, the maintainer's panel: a page of its own, so no player downloads it and the server can hide it (choix de l'agent).
import { language, texts } from './language.ts';
import { createPanel } from './pages/admin.ts';
import { readGround } from './pages/ground.ts';

const { panel, look } = createPanel(texts, language, await readGround());
document.body.append(panel);
document.addEventListener('visibilitychange', look);
