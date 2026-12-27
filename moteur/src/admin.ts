// Starts admin.html, the maintainer's panel: a page of its own, so no player downloads it and the server can hide it (choix de l'agent).
import { language, texts } from './language.ts';
import { createPanel, type Ground } from './pages/admin.ts';

/** `none` when it cannot be read: the panel then shows the rest. */
const read = async <T>(path: string, none: T): Promise<T> => { try { return await (await fetch(`./referentiel/${path}.json`)).json(); } catch (error) { console.error(error); return none; } };
const [places, network, france] = await Promise.all([read<Ground['places']>('lignes/lyon-valensole/lieux', []), read<Ground['network']>('reseau', null), read<Ground['france']>('france', [])]);
const { panel, look } = createPanel(texts, language, { places, network, france });
document.body.append(panel);
document.addEventListener('visibilitychange', look);
