"""The far relief: squares of 16 km, one height every 250 m, for the mountains on the horizon.

Format hyperbzz-far/1: the header and the relief of a tile (see tile.py), without any object. Named the same way, in kilometres.
"""
import math
from collections import defaultdict

from fabrique import tile
from fabrique.geometry import simplify
from fabrique.ign import grid
from fabrique.line import KM, mend

FORMAT = "hyperbzz-far/1"
SIDE, STEP = 16 * KM, 250
REACH = 48 * KM  # choice of the agent: the horizon of the E1 and Valensole trials
Z_STEP = 1  # metres
# Decided on 2026-12-27: the lowest ground of mainland France is a pond near Fos, about -10 m, and nothing is under -15 m. Lower is a point the
# IGN has no data for: the service sends -84 to -695 m there. Cost if wrong: the bottom of a quarry under -15 m is smoothed away, far off.
MISSING = -15  # metres
# Beside such a point, the service blends it with the ground: heights that look possible, far under their neighbours. Measured on the squares
# of paris-sens: these sit 62 and 64 m under both ends of a line through them, true ground beside the same holes 22 m at most, and one inner
# point in 4,000 of the Paris basin more than 40 m. Choice of the agent, halfway. Cost if wrong: where a hole touches a gorge, its floor is
# raised to its walls, one point after the other.
BLEND = 40  # metres
# For the map of the game (choices of the agent): what stays readable when a screen is 40 to 200 km high.
LEVELS = (200, 400, 800, 1200, 1600, 2000, 2400)  # metres
COARSE, SHORTEST, ROUGH = 1 * KM, 8 * KM, 150  # metres: between two heights, the length of a line worth drawing, how far it may be simplified


def tiles_along(line):
    return tile.tiles_along(line, REACH, SIDE)


def build(x, y):
    x0, y0, name = x * KM, y * KM, f"far-{x}_{y}"
    z = grid("ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES", x0, y0, SIDE, SIDE, STEP, STEP // 2, f"{name}.bil")
    cols = SIDE // STEP + 1
    repair(z, cols)
    rows = [[v if v >= MISSING else 0 for v in z[r:r + cols]] for r in range(0, len(z), cols)]  # no ground known around: the open sea
    return {"format": FORMAT, "crs": "EPSG:2154", "origin": [x0, y0], "size": [SIDE, SIDE],
            "sources": tile.rge_alti(x0, y0, SIDE, name), "relief": tile.relief(rows, STEP, Z_STEP)}


def repair(z, cols):
    """Reads, in place, the points without data between their neighbours: a missing point is not the sea. Then the points blended with
    them, one after the other from each hole that could be filled: the sea fills nothing, and a point with no hole beside it is never touched."""
    asked = [i for i, v in enumerate(z) if v < MISSING]
    mend(z, cols, MISSING)
    filled = seen = {i for i in asked if z[i] >= MISSING}
    while filled:
        beside = {i + a for i in filled for a in (-cols - 1, -cols, -cols + 1, -1, 1, cols - 1, cols, cols + 1)} - seen
        blended = {i: z[i] for i in beside if 0 <= i < len(z) and z[i] >= MISSING and pit(z, i, cols) > BLEND}
        for i in blended:
            z[i] = MISSING - 1
        mend(z, cols, MISSING)
        filled = {i for i in blended if z[i] >= MISSING}
        for i in blended.keys() - filled:  # no ground on both sides to read it from: as the service gave it, not the sea
            z[i] = blended[i]
        seen = seen | blended.keys()


def pit(z, i, cols):
    """How far an inner point lies under both ends of a line through it, along the row, the column or a diagonal: the deepest of the four.
    0 on the rim: the next square does not see the same holes, and would not join."""
    r, c = divmod(i, cols)
    if not (0 < r < cols - 1 and 0 < c < cols - 1):
        return 0
    return max((low - z[i] for a in (cols, 1, cols + 1, cols - 1) if (low := min(z[i - a], z[i + a])) >= MISSING), default=0)


def check(doc):
    """What is wrong in a finished far tile. Empty when all is well."""
    try:
        return tile.frame(doc, FORMAT, SIDE, (STEP,))
    except tile.BROKEN as error:
        return [f"unreadable: {error!r}"]


def smooth(docs):
    """{(x, y) in km: height}, each one the mean of the points less than 500 m away: the map wants the shape of the valleys, not each hill."""
    sums, near, reach = defaultdict(lambda: [0, 0]), COARSE // STEP, COARSE // STEP // 2
    for doc in docs:
        rows, (x0, y0) = tile.heights(doc["relief"]), doc["origin"]
        for r in range(0, len(rows), near):
            for c in range(0, len(rows), near):
                around = [v for row in rows[max(0, r - reach):r + reach + 1] for v in row[max(0, c - reach):c + reach + 1]]
                mean = sums[(x0 + c * STEP) // KM, (y0 + (len(rows) - 1 - r) * STEP) // KM]  # a point on an edge has its share in each square
                mean[0] += sum(around)
                mean[1] += len(around)
    return {at: total / count for at, (total, count) in sums.items()}


def contours(heights, levels=LEVELS):
    """The contour lines of `heights`, as [level, x, y, dx, dy, dx, dy...] in hectometres, the higher ground on their right."""
    out = []
    for level in levels:
        after = defaultdict(list)  # marching squares: where each piece of line goes
        for x, y in heights:
            corners = [(x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1)]
            if not all(p in heights for p in corners):
                continue
            enter, leave = [], []
            for a, b in zip(corners, corners[1:] + corners[:1]):
                if (heights[a] >= level) != (heights[b] >= level):
                    low, high = sorted((a, b))  # the same sum in both squares that share this side
                    t = (level - heights[low]) / (heights[high] - heights[low])
                    (leave if heights[a] >= level else enter).append(tuple(p + (q - p) * t for p, q in zip(low, high)))
            for a, b in zip(enter, leave):
                if a != b:  # a corner right at the level: no way across this square
                    after[a].append(b)
        reached = {b for ends in after.values() for b in ends}
        for start in sorted(after, key=lambda p: (p in reached, p)):  # the open lines first, from their end
            while after[start]:
                line = [start]
                while after[line[-1]]:
                    line.append(after[line[-1]].pop())
                if sum(map(math.dist, line, line[1:])) * KM < SHORTEST:
                    continue
                points = [(round(x * 10), round(y * 10)) for x, y in simplify(line, ROUGH / KM)]
                out.append([level, *points[0], *(b[k] - a[k] for a, b in zip(points, points[1:]) for k in (0, 1))])
    return out
