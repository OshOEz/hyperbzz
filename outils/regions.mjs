// The region of every halt: which village of ours lends it its buildings. Writes referentiel/regions.json, by the id of the halt.
//   node outils/regions.mjs     to run again when a line gains or moves a halt: commun/regions.test.ts says so
// The rule: the department of the commune under the halt, as the IGN gives it in lieux.json, says the region. Where a department has several, the nearest place of referentiel/villages-3d.json among those (docs/superpowers/specs/2026-12-31-villages-par-region-design.md).
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { communeAt, lambert93, pointAt } from '../commun/line.ts';

/** Region by region, in the words of referentiel/villages-3d.json, whose ids end in the style. A department named twice or more is shared. */
export const DEPARTMENTS = {
  confluence: ['69', '01', '38'], coteaux: ['26', '07'], montelimar: ['26', '07'], comtat: ['84', '13'], durance: ['84', '13', '04'], valensole: ['04', '83'],
  zinc: ['75', '77', '78', '91', '92', '93', '94', '95'], tuffeau: ['18', '28', '36', '37', '41', '45'], doubs: ['21', '25', '39', '58', '70', '71', '89', '90'], beffroi: ['02', '59', '60', '62', '80'],
  craie: ['14', '27', '50', '61', '76'], granit: ['22', '29', '35', '56'], bocage: ['44', '49', '53', '72', '85'], vosges: ['08', '10', '51', '52', '54', '55', '57', '67', '68', '88'],
  estuaire: ['16', '17', '19', '23', '24', '33', '40', '47', '64', '79', '86', '87'], volcan: ['03', '15', '42', '43', '63'], alpes: ['04', '05', '38', '73', '74'],
  occitanie: ['09', '11', '12', '30', '31', '32', '34', '46', '48', '65', '66', '81', '82'], calanque: ['04', '06', '13', '83'], corse: ['2A', '2B'],
};
const read = (path) => JSON.parse(readFileSync(new URL(`../referentiel/${path}`, import.meta.url), 'utf8'));

/** By line, its halts: id, place, department and region. */
export function regionsOf() {
  const anchors = Object.fromEntries(read('villages-3d.json').map(({ id, places }) => [id.slice(3), places.map(({ at }) => lambert93(...at))]));
  return readdirSync(new URL('../referentiel/lignes/', import.meta.url)).filter((id) => existsSync(new URL(`../referentiel/lignes/${id}/villages.json`, import.meta.url))).flatMap((id) => {
    const line = read(`lignes/${id}/ligne.json`), places = read(`lignes/${id}/lieux.json`);
    return read(`lignes/${id}/villages.json`).filter(({ end }) => !end).map((village) => {
      const { x, y } = pointAt(line, village.s), { department } = communeAt(places, village.s), near = (region) => Math.min(...anchors[region].map(([ax, ay]) => Math.hypot(ax - x, ay - y)));
      const [region] = Object.keys(DEPARTMENTS).filter((region) => DEPARTMENTS[region].includes(department)).sort((a, b) => near(a) - near(b));
      if (!region) throw new Error(`${id}, ${village.id}: department ${department} has no region`);
      return { line: id, id: village.id, place: village.place, department, region };
    });
  });
}

if (process.argv[1] === import.meta.filename) {
  const all = regionsOf(), regions = Object.fromEntries(all.map(({ id, region }) => [id, region]).sort(([a], [b]) => (a < b ? -1 : 1)));
  for (const { id, line, region } of all) if (regions[id] !== region) throw new Error(`${id} has two regions: ${regions[id]}, and ${region} on ${line}`);
  writeFileSync(new URL('../referentiel/regions.json', import.meta.url), `{\n${Object.entries(regions).map(([id, region]) => `"${id}": "${region}"`).join(',\n')}\n}\n`);
  for (const region of Object.keys(DEPARTMENTS)) { const mine = Object.keys(regions).filter((id) => regions[id] === region); console.log(`${region.padEnd(11)}${String(mine.length).padStart(4)}  ${mine.slice(0, 40).join(', ')}`); }
  console.log(`${Object.keys(regions).length} halts`);
}
