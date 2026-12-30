// The towns of the collection, as referentiel/villes.json tells them: where each one is, its bee and the item she carries.

export const MOTIFS = ['tip', 'mask', 'socks', 'hood'] as const;
/** Her colours, as #rrggbb. `mark`: that of the motif, on the tip of her abdomen, her face, her hands and feet, or the back of her head. */
export type Coat = { fur: string; bands: string; motif?: (typeof MOTIFS)[number]; mark?: string };
/** `region`: INSEE code. `bee`: her first name, never translated. `item`: an id of accessoires.json. `open`: bees can leave from here. `coat`: hers alone; the painted one without it. */
export type Town = { id: string; name: string; tier: 'main' | 'rare'; lon: number; lat: number; region: string; bee: string; item: string; open: boolean; coat?: Coat };

/** The open town closest to a place, as the crow flies. Throws when none is open. */
export function nearestTown(towns: Town[], lon: number, lat: number): Town {
  const rad = Math.PI / 180;
  /** The haversine of the angle between the two places: it grows with the distance, which is all we compare. */
  const away = (town: Town) => Math.sin((town.lat - lat) * rad / 2) ** 2 + Math.cos(lat * rad) * Math.cos(town.lat * rad) * Math.sin((town.lon - lon) * rad / 2) ** 2;
  const open = towns.filter(town => town.open);
  if (!open.length) throw new Error('no town is open');
  return open.reduce((a, b) => (away(b) < away(a) ? b : a));
}
