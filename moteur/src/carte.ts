// Starts carte.html, which the address `?page=carte` opens (serveur/static.ts): a page of its own, so that it never asks for the engine (choix de l'agent).
import { t } from '../../commun/i18n.ts';
import { language, texts } from './language.ts';
import { readData } from './files.ts';
import { createMapPage } from './pages/carte.ts';
import { readCountry } from './ui/country.ts';

document.body.dataset.view = 'map';
try { document.body.append(createMapPage(texts, language, await readCountry(readData))); } catch (error) {
  console.error(error);
  document.body.appendChild(Object.assign(document.createElement('p'), { className: 'trouble', textContent: t(texts, 'error.offline') }));
}
