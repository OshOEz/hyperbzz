// Choix de l'agent, from what E1 held at 60 frames per second on the maintainer's iPhone.
export const BUDGET = { triangles: 450_000, drawCalls: 150, fullTiles: 3, pixels: 1_500_000 };
/**
 * During an act and at the inn: one whole tile, which holds the draw calls. Where the other tiles weigh over `heavy` triangles together, none of them over `reach` metres either. No village does since the
 * towns are lighter (259,026 at most, at Orange; 332,762 on the whole line, at km 94).
 * On an upright screen, which sees less, a tile whose edge is under `near` metres from the station is whole too: its trees are right under her.
 * The same at any inn of fortune, where nobody has looked. Not at every village, since in a gorge the edge of the far relief shows from so near (choix de l'agent).
 */
export const LEAN = { fullTiles: 1, reach: 950, heavy: 285_000, near: 60 };
