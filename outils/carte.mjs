// Writes referentiel/carte.json, what the maps of France draw: every line, simplified, and the halts that have a village to fly in. To run again when a line changes, or when a halt gains or loses its village:
//   node outils/carte.mjs
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pointAt } from '../commun/line.ts';
import { pack, simplify } from '../commun/country.ts';
import { aroundVillage } from '../moteur/src/free/around.ts';

const DATA = join(import.meta.dirname, '../referentiel'), FILE = join(DATA, 'carte.json');
export const OFF = 100; // metres that a drawn line may be from the real one: two pixels on the nearest zoom of moteur/src/ui/country.ts (choix de l'agent)
const read = (file) => JSON.parse(readFileSync(join(DATA, file), 'utf8'));

/** The text of the file, and the halts that have no village. */
export function drawCountry() {
  const cities = ['Valensole', ...read('villes.json').map(({ name }) => name)], halts = new Map(), all = new Map();
  const ways = readdirSync(join(DATA, 'lignes')).filter((id) => existsSync(join(DATA, 'lignes', id, 'ligne.json'))).sort().map((id) => {
    const line = read(`lignes/${id}/ligne.json`), tiles = new Set(Object.keys(read(`lignes/${id}/carreaux.json`).tiles));
    for (const { id: halt, name, place, s } of read(`lignes/${id}/villages.json`)) {
      all.set(halt, place);
      if (!halts.has(halt) && aroundVillage(tiles, halt)) halts.set(halt, { id: halt, name, place, line: id, ...(cities.includes(place) && { city: true }), at: pack([pointAt(line, s)]) }); // the first line whose tiles hold it
    }
    return { id, way: pack(simplify(line.points, OFF)) };
  });
  const rows = (list) => list.map((one) => JSON.stringify(one)).join(',\n');
  const order = [...halts.values()].sort((a, b) => Number(!!b.city) - Number(!!a.city) || cities.indexOf(a.place) - cities.indexOf(b.place) || a.place.localeCompare(b.place, 'fr') || a.id.localeCompare(b.id)); // as the keyboard goes through them, and as they get their name: the end of the journey, the large towns as villes.json has them, then the villages
  return { text: `{"ways":[\n${rows(ways)}\n],"halts":[\n${rows(order)}\n]}\n`, without: [...all].filter(([id]) => !halts.has(id)).map(([, place]) => place) };
}

if (process.argv[1] === import.meta.filename) {
  const { text, without } = drawCountry(), { ways, halts } = JSON.parse(text);
  writeFileSync(FILE, text);
  console.log(`${ways.length} lignes, ${halts.length} villages dont ${halts.filter(({ city }) => city).length} grandes villes, ${(text.length / 1000).toFixed(0)} Ko. Sans village : ${without.length} (${without.join(', ')}).`);
}
