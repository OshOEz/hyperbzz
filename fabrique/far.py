"""The far relief: squares of 16 km, one height every 250 m, for the mountains on the horizon.

Format hyperbzz-far/1: the header and the relief of a tile (see tile.py), without any object. Named the same way, in kilometres.
"""
from fabrique import tile
from fabrique.ign import grid
from fabrique.line import KM

FORMAT = "hyperbzz-far/1"
SIDE, STEP = 16 * KM, 250
REACH = 48 * KM  # choice of the agent: the horizon of the E1 and Valensole trials
Z_STEP = 1  # metres


def tiles_along(line):
    return tile.tiles_along(line, REACH, SIDE)


def build(x, y):
    x0, y0, name = x * KM, y * KM, f"far-{x}_{y}"
    z = grid("ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES", x0, y0, SIDE, SIDE, STEP, STEP // 2, f"{name}.bil")
    cols = SIDE // STEP + 1
    rows = [[v if v > -100 else 0 for v in z[r:r + cols]] for r in range(0, len(z), cols)]  # no data out at sea
    return {"format": FORMAT, "crs": "EPSG:2154", "origin": [x0, y0], "size": [SIDE, SIDE],
            "sources": tile.rge_alti(x0, y0, SIDE, name), "relief": tile.relief(rows, STEP, Z_STEP)}


def check(doc):
    """What is wrong in a finished far tile. Empty when all is well."""
    try:
        return tile.frame(doc, FORMAT, SIDE, (STEP,))
    except tile.BROKEN as error:
        return [f"unreadable: {error!r}"]
