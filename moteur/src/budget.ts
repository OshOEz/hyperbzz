// Choix de l'agent, from what E1 held at 60 frames per second on the maintainer's iPhone.
export const BUDGET = { triangles: 450_000, drawCalls: 150, fullTiles: 3, pixels: 1_500_000 };
/**
 * During an act and at the inn: one whole tile, which holds the draw calls. Where the other tiles weigh over `heavy` triangles together, none of them over `reach` metres either. No village does since the
 * towns are lighter (259,026 at most, at Orange; 332,762 on the whole line, at km 94).
 * On an upright screen, which sees less, a tile whose edge is under `near` metres from the station is whole too: its trees are right under her.
 * The same at any inn of fortune, where nobody has looked. Not at every village, since in a gorge the edge of the far relief shows from so near (choix de l'agent).
 * `most`: in the free flight around a station without a village of ours, the triangles that the ground of the tiles of level 1 may weigh together, the nearest first: a large town
 * loses only the far edge of its circle, tiles whose middle is 1.4 km away or more (measured from the middle of the tiles around every halt), and keeps the far relief there.
 * `all`: the same, with all that the meshes of the whole tiles weigh: at the edge of Amiens one tile alone weighs 400,500, the most of all, and two others go.
 */
export const LEAN = { fullTiles: 1, reach: 950, heavy: 285_000, near: 60, most: 180_000, all: 530_000 };
/**
 * What the tufts of the look « Texture » may add to it (scene/tufts.ts), and nothing else may: Poly has none, and keeps to BUDGET. `plain`: of these triangles, those of the plain tufts seen from afar. What is sown in the other fields (scene/sown.ts) takes what the tufts of the rows leave.
 * 70,000 triangles and 4 draw calls were allowed by the maintainer's agent in chief (choix de l'agent): they take what stands here.
 */
export const TUFTS = { triangles: 66_000, drawCalls: 3, plain: 18_000 };
/** The most that a picture of the landscape may draw in a look. */
export const mostOf = (textured: boolean) => ({ triangles: BUDGET.triangles + (textured ? TUFTS.triangles : 0), drawCalls: BUDGET.drawCalls + (textured ? TUFTS.drawCalls : 0) });
