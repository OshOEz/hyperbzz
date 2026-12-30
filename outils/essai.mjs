// Plays the whole collection in an hour, on this machine: `npm run essai`, which first builds the page of the trial. Nothing is kept.
//   npm run essai -- [--vitesse 240]
import { randomBytes } from 'node:crypto';
import { once } from 'node:events';
import { parseArgs } from 'node:util';

// 240: a minute is four hours. A bee from Lyon has 318 km and five stages: 13 h in the air with this wind, 20 h at the inns, so 8 minutes. With one
// bee at once, then two, three from 1,500 km and four from 4,000 km, twenty are back in an hour. To compute again when commun/dosage.ts changes.
const { values: { vitesse } } = parseArgs({ options: { vitesse: { type: 'string', default: '240' } } });
Object.assign(process.env, { HYPERBZZ_TRIAL: '1', HYPERBZZ_SPEED: vitesse, HYPERBZZ_SCENARIO: 'vent-de-dos', HYPERBZZ_PEPPER: randomBytes(32).toString('hex'), HYPERBZZ_HOST: '127.0.0.1' });
const { server } = await import('../serveur/main.ts');
if (!server.listening) await once(server, 'listening');
console.log(`
  Le jeu est ouvert : http://localhost:${server.address().port} (Chrome ou Firefox)
  Une minute y dure ${(vitesse / 60).toLocaleString('fr-FR')} h.
  Rien n'est gardé : la partie disparaît à l'arrêt.
  Pour arrêter : Ctrl+C.
`);
