"""The route: from trace.json to the line flown, its flight profile and the places it passes.

A line is a list of points every 100 m: {s, x, y, lon, lat, heading}, x and y in Lambert-93.
Places are facts from IGN data, never a grade.
"""
import math
from functools import lru_cache
from itertools import accumulate
from statistics import mean

from fabrique.geometry import inside, lambert93, meet, simplify, spans
from fabrique.ign import NO_DATA, features, grid

STEP = 10  # metres between two samples of the surface
KEEP = 10  # samples per point of the line
KM = 1000
NO_CANOPY = 20.0  # metres above the ground, where nothing tells the canopy
LIDAR, SURFACE, NOTHING, SEA = range(4)  # what tells the canopy of a metre: the LiDAR HD, the correlated surface model, neither, or the sea, where nothing stands
SUNK = 10  # choice of the agent: metres under the ground from which a surface is no surface, but the service blending heights with its -9999
CRACK = 2  # choice of the agent: points of the relief, 5 m apart, that may be missing in a row and are read between their neighbours
WIDE_CRACK = 3  # choice of the agent: the same for what CRACK leaves in a square of 1 km, read with the squares around. Measured at Montpellier: 3 points
COAST = 5 * KM  # choice of the agent: a square with no coast line of the BD TOPO this close is inland, or across a land border: no sea there
BEACH = 35  # choice of the agent: metres of land along the sea that the service blends with it. Measured: 15 at most at Dieppe, Nice and Le Havre, 30 at La Rochelle
ORDINARY = ("Indifférenciée", "Industriel, agricole ou commercial", "Serre", "Silo")
WIDTHS = {"Entre 15 et 50 m": 15, "Plus de 50 m": 50}
RUNNING = ("Ecoulement naturel", "Ecoulement canalisé", "Canal")  # surfaces already told as watercourses
quoted = lambda texts: ",".join(f"'{t}'" for t in texts)

# --- the line -------------------------------------------------------------------------------


def resample(points, step):
    """One point every `step` metres along the trace, plus its very end."""
    points = [p for i, p in enumerate(points) if i == 0 or p[:2] != points[i - 1][:2]]  # written twice, a point goes nowhere
    assert len(points) > 1, "a trace needs two different points"
    flat = [lambert93(lon, lat) for lon, lat, _ in points]
    ends = [0, *accumulate(math.dist(a, b) for a, b in zip(flat, flat[1:]))]
    total = round(ends[-1], 1)
    out, i = [], 0
    # under 1 m, the last two points could round to the same place: the end takes over
    for s in [*(s for s in range(0, math.ceil(total), step) if total - s >= 1), total]:
        while i < len(points) - 2 and s > ends[i + 1]:
            i += 1
        t = min(1, (s - ends[i]) / (ends[i + 1] - ends[i]))
        lon, lat = (round(points[i][k] + t * (points[i + 1][k] - points[i][k]), 6) for k in (0, 1))
        x, y = lambert93(lon, lat)
        out.append({"s": s, "x": round(x, 1), "y": round(y, 1), "lon": lon, "lat": lat})
    for i, p in enumerate(out):
        a, b = out[max(0, i - 1)], out[min(len(out) - 1, i + 1)]
        # from true north, like wind directions; Lambert-93's own north is up to 2.2 degrees away
        east = (b["lon"] - a["lon"]) * math.cos(math.radians(p["lat"]))
        p["heading"] = round(math.degrees(math.atan2(east, b["lat"] - a["lat"])) % 360, 1)
    return out


def samples(line):
    """(x, y, s) every STEP metres, on the chords the game flies. The last gap is padded with the end point."""
    for a, b in zip(line, line[1:]):
        gap = b["s"] - a["s"]
        for k in range(KEEP):
            t = min(1, k * STEP / gap)
            yield a["x"] + t * (b["x"] - a["x"]), a["y"] + t * (b["y"] - a["y"]), a["s"] + t * gap
    yield line[-1]["x"], line[-1]["y"], line[-1]["s"]


# --- heights --------------------------------------------------------------------------------


# choice of the agent: whole squares of the national 1 km grid, so that the tiles share the relief downloads
def ground_tile(x0, y0):
    return levelled(x0, y0)[0]


def sea_tile(x0, y0):
    """The points of the relief that are in the sea, as (column, row) from the south-west corner. None for a square far from any coast."""
    return levelled(x0, y0)[1]


@lru_cache(maxsize=8)
def levelled(x0, y0):
    z = grid("ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES", x0, y0, KM, KM, 5, 2.5, f"relief-{x0}_{y0}.bil")
    sea = drown(z, x0, y0)
    mend(z, KM // 5 + 1)
    if min(z) < -50:
        mend_wide(z, x0, y0)
    assert min(z) > -50, f"relief: no data in {x0}_{y0}"
    return z, sea


def drown(z, x0, y0):
    """Decided on 2026-12-28: the sea is 0 m. Raises to it, in place, what is not above it out of every commune, or less than BEACH from there, near a
    coast: the void, the heights that the service blends with it, a harbour measured at -3 m, or a sea sent at 0. Each point is judged on its own place, so two
    squares agree on their shared edge. A hole of the land is in a commune: it stays, and stops the building. Gives the points raised, see sea_tile()."""
    if min(z) > 0:
        return None
    name = f"{x0 // KM}_{y0 // KM}.sea"
    if not features("BDTOPO_V3:limite_terre_mer", within(x0 - COAST, y0 - COAST, KM + 2 * COAST), f"coast-{name}", "niveau"):
        return None
    cols, more = KM // 5 + 1, BEACH // 5  # points of the square on a side, and of the beach around it
    wide = cols + 2 * more
    land = bytearray(wide * wide)
    for f in features("ADMINEXPRESS-COG.LATEST:commune", within(x0 - BEACH, y0 - BEACH, KM + 2 * BEACH), f"land-{name}"):
        shape = f["geometry"]["coordinates"]
        for part in shape if f["geometry"]["type"].startswith("Multi") else [shape]:
            rings = [[((c[0] - x0) / 5 + more + 0.5, (c[1] - y0) / 5 + more + 0.5) for c in ring[:-1]] for ring in part]
            for row, left, right in spans(rings, wide, wide):
                land[row * wide + left:row * wide + right] = b"\1" * (right - left)
    sea = set()
    for i, v in enumerate(z):
        if v <= 0:
            r, c = divmod(i, cols)
            if any(0 in land[k * wide + c:k * wide + c + 2 * more + 1] for k in range(r, r + 2 * more + 1)):
                z[i] = 0.0
                sea.add((c, cols - 1 - r))
    return sea


def within(x0, y0, side, column="geometrie"):
    x1, y1 = x0 + side, y0 + side
    return f"INTERSECTS({column},SRID=2154;POLYGON(({x0} {y0},{x1} {y0},{x1} {y1},{x0} {y1},{x0} {y0})))"


def mend_wide(z, x0, y0):
    """Fills, in place, what mend() leaves: a crack of WIDE_CRACK points, or one along an edge, where only the next square has the other side.
    Both squares then read the same points, and agree on their edge."""
    side, rim = KM // 5 + 1, 5 * WIDE_CRACK
    cols = side + 2 * WIDE_CRACK
    wide = grid("ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES", x0 - rim, y0 - rim, KM + 2 * rim, KM + 2 * rim, 5, 2.5, f"relief-wide-{x0}_{y0}.bil")
    mend(wide, cols, crack=WIDE_CRACK)
    for i, v in enumerate(z):
        if v < -50:
            z[i] = wide[(i // side + WIDE_CRACK) * cols + i % side + WIDE_CRACK]


def mend(z, side, below=-50, crack=CRACK):
    """Fills, in place, the thin cracks that the service leaves where two surveys meet: its -9999, blended with the heights around.
    A hole wider than `crack` stays, and so does one at the edge of the tile: they stop the building."""
    missing = {i for i, v in enumerate(z) if v < below}
    for i in missing:
        for step, place in (side, i // side), (1, i % side):
            before = next((k for k in range(1, crack + 1) if k <= place and i - k * step not in missing), None)
            after = next((k for k in range(1, crack + 1) if place + k < side and i + k * step not in missing), None)
            if before and after and before + after <= crack + 1:
                z[i] = (z[i - before * step] * after + z[i + after * step] * before) / (before + after)
                break


def canopy(x0, y0, half, name):
    """Height of trees and roofs above the ground, metre by metre, and what tells it (LIDAR, SURFACE, NOTHING).
    The IGN's correlated surface model, drawn from aerial photos, fills the holes of the LiDAR HD and nothing else."""
    high = grid("IGNF_LIDAR-HD_MNH_ELEVATION.ELEVATIONGRIDCOVERAGE.LAMB93", x0, y0, KM, KM, 1, half, name)
    origin = bytearray(len(high))
    if min(high) < NO_DATA:
        z = ground_tile(x0, y0)
        top = grid("ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES.MNS", x0, y0, KM, KM, 1, half, f"mns-{name}") if any(z) else ()  # the open sea needs none
        origin = fill(high, top, z, half)
    return high, origin


def fill(high, top, z, half):
    """Fills the empty metres of a canopy, in place, with the surface less the ground, and with nothing on the sea: what the surface model
    sees there is waves. Gives what tells each metre."""
    origin = bytearray(len(high))
    for i, v in enumerate(high):
        if v < NO_DATA:
            r, c = divmod(i, KM + 2 * half)
            ground = between(z, (c + 0.5 - half) / 5, (r + 0.5 - half) / 5)
            if not ground:  # exactly 0 m, as drown() writes it: the sea, or a water as flat
                high[i], origin[i] = 0, SEA
                continue
            above = top[i] - ground
            origin[i] = NOTHING if above < -SUNK else SURFACE
            if origin[i] == SURFACE:
                high[i] = max(0, above)
    return origin


@lru_cache(maxsize=8)
def canopy_tile(x0, y0):
    return canopy(x0, y0, 0, f"mnh-{x0}_{y0}.bil")


def ground_at(x, y):
    x0, y0 = int(x // KM) * KM, int(y // KM) * KM
    return between(ground_tile(x0, y0), (x - x0) / 5, (y0 + KM - y) / 5)


def between(z, u, v):
    """RGE ALTI on a 5 m grid, read between its points: u columns from the west, v rows from the north.
    A little out of the tile, the slope of its edge goes on."""
    c, r = min(int(u), 199), min(int(v), 199)
    u, v, i = u - c, v - r, r * 201 + c
    return (z[i] * (1 - u) + z[i + 1] * u) * (1 - v) + (z[i + 201] * (1 - u) + z[i + 202] * u) * v


def canopy_at(x, y):
    """Height of trees and roofs above the ground."""
    x0, y0 = int(x // KM) * KM, int(y // KM) * KM
    v = canopy_tile(x0, y0)[0][metre(x - x0, y - y0)]
    return v if v > NO_DATA else NO_CANOPY


def metre(x, y):
    """Where a raster of a tile, one value per metre, holds a point."""
    return min(int(KM - y), KM - 1) * KM + int(x)


def band(line):
    """Every STEP metres, its s and all the metres down to the next sample, 20 m wide."""
    for i, (x, y, s) in enumerate(samples(line)):
        a = line[min(i // KEEP, len(line) - 2)]
        b = line[min(i // KEEP, len(line) - 2) + 1]
        d = math.dist((a["x"], a["y"]), (b["x"], b["y"]))
        ux, uy = (b["x"] - a["x"]) / d, (b["y"] - a["y"]) / d
        yield s, [(x + ux * f - uy * o, y + uy * f + ux * o) for f in range(STEP + 1) for o in range(-10, 11)]


def surface(line):
    """Every STEP metres, the highest point of the band."""
    return [max(ground_at(*p) + canopy_at(*p) for p in dots) for _, dots in band(line)]


def canopy_origins(line):
    """Every STEP metres, its s and what tells the canopy of the band, with the tile: {(LIDAR, SURFACE or NOTHING, corner in km)}."""
    return [(s, {(canopy_tile(i * KM, j * KM)[1][metre(x - i * KM, y - j * KM)], (i, j))
                 for x, y in dots for i, j in [(int(x // KM), int(y // KM))]}) for s, dots in band(line)]


def flight_profile(surface, step, clear=5.5, slope=0.15, keep=10):
    """Flight heights that stay `clear` above the surface and under `slope`, even when one out of `keep` is kept."""
    n, w = len(surface), 6
    # dilate past the kept points, bound the slope both ways, then average: clearance and slope both survive thinning
    d = w + keep
    g = [max(surface[max(0, i - d):i + d + 1]) for i in range(n)]
    for i in range(1, n):
        g[i] = max(g[i], g[i - 1] - slope * step)
    for i in range(n - 2, -1, -1):
        g[i] = max(g[i], g[i + 1] - slope * step)
    return [clear + mean(g[max(0, i - w):i + w + 1]) for i in range(n)]


def flight_heights(line, top):
    """One flight height per point of the line, `top` being its surface."""
    z = flight_profile(top, STEP, keep=KEEP)[::KEEP]
    share = (line[-1]["s"] - line[-2]["s"]) / (STEP * KEEP)  # the last gap is shorter: stop on the same slope
    return z[:-1] + [z[-2] + (z[-1] - z[-2]) * share]


# --- places ---------------------------------------------------------------------------------


def near(line, layer, name, within=0, where=""):
    """Objects of an IGN layer at most `within` metres from the line, asked 10 km at a time."""
    found = {}
    for i in range(0, len(line) - 1, 100):
        path = simplify([(p["x"], p["y"]) for p in line[i:i + 101]], 0.5)
        shape = "SRID=2154;LINESTRING(" + ",".join(f"{x} {y}" for x, y in path) + ")"
        asked = f"DWITHIN(geometrie,{shape},{within + 1},meters)" + (f" AND {where}" if where else "")
        found |= {f["id"]: f for f in features(layer, asked, f"{name}-{i // 10}km")}
    return [found[k] for k in sorted(found)]


def paths(geometry):
    """Every ring or polyline of a feature, flat."""
    c = geometry["coordinates"]
    return {"LineString": lambda: [c], "MultiLineString": lambda: c, "Polygon": lambda: c,
            "MultiPolygon": lambda: [ring for part in c for ring in part]}[geometry["type"]]()


def squares(line):
    """Segments of the line by the kilometre squares they touch, to find crossings without trying them all."""
    out = {}
    for a, b in zip(line, line[1:]):
        for key in cells(((a["x"], a["y"]), (b["x"], b["y"]))):
            out.setdefault(key, []).append((a, b))
    return out


def cells(segment):
    (ax, ay, *_), (bx, by, *_) = segment
    return [(i, j) for i in range(int(min(ax, bx) // KM), int(max(ax, bx) // KM) + 1)
            for j in range(int(min(ay, by) // KM), int(max(ay, by) // KM) + 1)]


def crossings(index, path):
    """Every s where the line crosses a ring or a polyline."""
    out = set()
    for edge in zip(path, path[1:]):
        for key in cells(edge):
            for a, b in index.get(key, ()):
                t = meet((a["x"], a["y"]), (b["x"], b["y"]), *edge)
                if t is not None:
                    out.add(a["s"] + t * (b["s"] - a["s"]))
    return out


def stretches(line, index, rings):
    """[from, to] for each part of the line inside the rings."""
    cuts = sorted({0, line[-1]["s"]}.union(*(crossings(index, r) for r in rings)))
    out = []
    for a, b in zip(cuts, cuts[1:]):
        if inside(position(line, (a + b) / 2), rings):
            if out and out[-1][1] == a:
                out[-1][1] = b
            else:
                out.append([a, b])
    return out


def position(line, s, axes="xy"):
    i = min(int(s // (STEP * KEEP)), len(line) - 2)
    a, b = line[i], line[i + 1]
    t = (s - a["s"]) / (b["s"] - a["s"])
    return tuple(a[k] + t * (b[k] - a[k]) for k in axes)


def closest(line, point, start, end):
    """The s between start and end where the line passes closest to a point."""
    best = (math.inf, start)
    for a, b in zip(line, line[1:]):
        if b["s"] < start or a["s"] > end:
            continue
        gap, dx, dy = b["s"] - a["s"], b["x"] - a["x"], b["y"] - a["y"]
        t = ((point[0] - a["x"]) * dx + (point[1] - a["y"]) * dy) / (dx * dx + dy * dy)
        t = min(1, (end - a["s"]) / gap, max(0, (start - a["s"]) / gap, t))
        best = min(best, (math.dist(point, (a["x"] + t * dx, a["y"] + t * dy)), a["s"] + t * gap))
    return best[1]


def middle(ring):
    return mean(c[0] for c in ring[1:]), mean(c[1] for c in ring[1:])


def communes(line, index):
    seats = {f["properties"]["code_insee_de_la_commune"]: f["geometry"]["coordinates"][:2]
             for f in near(line, "ADMINEXPRESS-COG.LATEST:chef_lieu_de_commune", "seats", 20 * KM)}
    for f in near(line, "ADMINEXPRESS-COG.LATEST:commune", "communes"):
        p, rings = f["properties"], paths(f["geometry"])
        seat = seats.get(p["code_insee"]) or middle(max(rings, key=len))
        for start, end in stretches(line, index, rings):
            yield {"s": start, "at": closest(line, seat, start, end), "kind": "commune", "name": p["nom_officiel"],
                   "department": p["code_insee_du_departement"], "population": p["population"] or 0}


def rivers(line, index):
    """Permanent watercourses, where the line crosses their axis."""
    met = [(s, WIDTHS[p["classe_de_largeur"]], p["cpx_toponyme_de_cours_d_eau"])
           for f in near(line, "BDTOPO_V3:troncon_hydrographique", "rivers",
                         where=f"persistance='Permanent' AND classe_de_largeur IN ({quoted(WIDTHS)})")
           for p in [f["properties"]] if not underground(p)
           for path in paths(f["geometry"]) for s in crossings(index, path)]
    last = {}
    for s, width, name in sorted(met, key=lambda m: m[0]):
        # choice of the agent: arms and bends of one river count once per kilometre, at the widest; unnamed ones are told apart
        if name and name in last and s - last[name]["s"] < KM:
            if width > last[name]["width"]:
                last[name] |= {"s": s, "at": s, "width": width}
            continue
        last[name] = {"s": s, "at": s, "kind": "water", "name": name, "width": width}
        yield last[name]


def ponds(line, index):
    """Permanent still waters. Their width is the length flown over them, in the same two classes as rivers."""
    for f in near(line, "BDTOPO_V3:surface_hydrographique", "ponds", where="persistance='Permanent'"):
        p = f["properties"]
        if p["nature"] in RUNNING or underground(p):
            continue
        for start, end in stretches(line, index, paths(f["geometry"])):
            if end - start >= 15:
                yield {"s": start, "at": (start + end) / 2, "kind": "water", "name": p["cpx_toponyme_de_plan_d_eau"],
                       "width": 50 if end - start > 50 else 15}


def underground(properties):
    return (properties["position_par_rapport_au_sol"] or "0").startswith("-")


def reliefs(line):
    """How much the ground rises and falls under each kilometre, told at its highest point."""
    heights = [(ground_at(x, y), s) for x, y, s in samples(line)]
    for i in range(0, len(heights) - 1, KM // STEP):
        km = heights[i:i + KM // STEP + 1]
        top = max(km, key=lambda h: h[0])
        yield {"s": km[0][1], "at": top[1], "kind": "relief", "name": None, "drop": round(top[0] - min(km)[0], 1)}


def buildings(line):
    """Within 500 m: over 30 m high, or of a nature that is not ordinary."""
    for f in near(line, "BDTOPO_V3:batiment", "buildings", 500, f"(hauteur>30 OR nature NOT IN ({quoted(ORDINARY)}))"):
        p = f["properties"]
        s = closest(line, middle(paths(f["geometry"])[0]), 0, line[-1]["s"])
        yield ({"s": s, "at": s, "kind": "building", "name": None}
               | ({"height": p["hauteur"]} if p["hauteur"] else {})
               | ({"nature": p["nature"]} if p["nature"] not in ORDINARY else {}))


def places(line):
    index = squares(line)
    found = [*communes(line, index), *rivers(line, index), *ponds(line, index), *reliefs(line), *buildings(line)]
    return sorted(({**p, "s": round(p["s"], 1), "at": round(p["at"], 1)} for p in found), key=lambda p: p["s"])


# --- spots ----------------------------------------------------------------------------------

ASIDE, REACH, APART = 15, 60, 200  # metres from the line, at least and at most, and between two spots
SHORE = 2  # metres from the water to a bank, on its dry side
BLOCK = 100  # metres: side of the squares that sort what can hide a spot


def spots(line, tiles):
    """Where an object may wait for her: a roof, a lone tree or a bank, in sight when she passes closest to it.
    `tiles`: decoded, by corner in km. z is the eave of the roof, the top of the tree or the ground of the bank."""
    hiding = {}
    for key, tile in tiles.items():
        for layer in "buildings", "woods":
            for a, rings in tile[layer]:
                rings = shifted(key, rings)
                top = eave(key, tile, a, rings) if layer == "buildings" else None  # a wood follows the ground
                for block in {(i, j) for xs, ys in [zip(*rings[0])] for i in range(int(min(xs) // BLOCK), int(max(xs) // BLOCK) + 1)
                              for j in range(int(min(ys) // BLOCK), int(max(ys) // BLOCK) + 1)}:
                    hiding.setdefault(block, []).append((rings, top, a["height"]))
    holds = lru_cache(maxsize=8)(lambda key: footing(tiles[key]))  # a few at a time: the spots come along the line
    kept = []
    # choice of the agent: the first one in sight, 200 m after the last one. Nothing else leaves fewer gaps
    for spot in sorted((spot for key in tiles for spot in candidates(line, key, tiles[key])), key=lambda p: (p["s"], p["id"])):
        if (not kept or spot["s"] - kept[-1]["s"] >= APART) and in_sight(line, spot, tiles, hiding, holds):
            kept.append(spot)
    return kept


def shifted(key, rings):
    """Closed rings, in Lambert-93."""
    return [[(key[0] * KM + x, key[1] * KM + y) for x, y in ring + ring[:1]] for ring in rings]


def height(key, tile, x, y):
    """The relief of a tile, read as the game does (Grid in commun/tile.ts), also a little out of the tile."""
    z, n = tile["relief"], len(tile["relief"]) - 1
    u, v = (min(1, max(0, share)) * n for share in ((x - key[0] * KM) / KM, 1 - (y - key[1] * KM) / KM))
    j, i = min(int(u), n - 1), min(int(v), n - 1)
    u, v, nw, ne, sw, se = u - j, v - i, *z[i][j:j + 2], *z[i + 1][j:j + 2]
    return nw + (ne - nw) * u + (se - ne) * v if u > v else nw + (sw - nw) * v + (se - sw) * u


def eave(key, tile, attributes, rings):
    return mean(height(key, tile, *p) for p in rings[0][1:]) + attributes["height"]


def candidates(line, key, tile):
    """Every roof, lone tree and bank of a tile at the right distance, hidden or not."""
    corner, wide = [k * KM for k in key], REACH + STEP * KEEP
    over = [i for i, p in enumerate(line) if all(low - wide <= p[axis] <= low + KM + wide for axis, low in zip("xy", corner))]
    if not over:
        return
    part = line[max(0, over[0] - 1):over[-1] + 2]
    for kind, x, y, z in stands(key, tile):
        s = round(closest(part, (x, y), part[0]["s"], part[-1]["s"]), 1)
        if ASIDE <= math.dist((x, y), position(line, s)) <= REACH:
            yield {"id": f"{kind}-{x:.0f}-{y:.0f}", "s": s, "x": round(x, 1), "y": round(y, 1), "z": round(z, 1), "kind": kind}


def stands(key, tile):
    """(kind, x, y, z) of all that can hold an object in a tile."""
    for a, rings in tile["buildings"]:
        rings = shifted(key, rings)
        if a["height"] and inside(middle(rings[0]), rings):
            yield "roof", *middle(rings[0]), eave(key, tile, a, rings)
    for x, y, tall in real_trees(tile):
        x, y = key[0] * KM + x, key[1] * KM + y
        yield "tree", x, y, height(key, tile, x, y) + tall
    for x, y in banks([shifted(key, rings) for a, rings in tile["water_areas"] if a["persistence"] == "Permanent"], key):
        yield "bank", x, y, height(key, tile, x, y)


TALLEST, LEAN, RAIL = 42, 4, 3  # see `realTrees` in moteur/src/build/trees.ts
AROUND = (0, 0), (LEAN, 0), (-LEAN, 0), (0, LEAN), (0, -LEAN), (3, 3), (3, -3), (-3, 3), (-3, -3)


def real_trees(tile):
    """The lone trees of a decoded tile that the game plants, not what the LiDAR reads on the water, on a bridge or on a pylon."""
    holds = footing(tile)
    return [(x, y, tall) for x, y, tall in tile["trees"] if tall <= TALLEST and holds(x, y)]


def footing(tile):
    """Tells whether a tree may stand at a place of a decoded tile: neither in the water, away from the bank, nor on a bridge.
    The same as `footing` in moteur/src/build/trees.ts, to the last tree, so with the same squares of 2 m and the same roundings: change both."""
    n, water, bridge = KM // 2, 1, 2
    cover = bytearray(n * n)  # rows from the north, as in the game

    def fill(rings, what):
        rings = [[(x, -y) for x, y in ring] for ring in rings]
        rows = [min(n - 1, max(0, math.floor((z + KM) / 2))) for _, z in rings[0]]
        for j in range(min(rows), max(rows) + 1):
            side, cuts = (j + 0.5) * 2 - KM, []
            for ring in rings:
                for (x, z), (a, b) in zip(ring, ring[1:] + ring[:1]):
                    if (z > side) != (b > side):
                        cuts.append(x + (a - x) * ((z - side) / (z - side - (b - side))))
            cells = [min(n, max(0, math.floor(cut / 2 + 0.5))) for cut in sorted(cuts)]
            for left, right in zip(cells[::2], cells[1::2]):
                cover[j * n + left:j * n + right] = bytes([what]) * (right - left)

    for _, rings in tile["water_areas"]:
        fill(rings, water)
    for named, (line,) in tile["roads"]:
        if named["level"].isdigit() and int(named["level"]):  # not a ford
            for (a, b), (c, d) in zip(line, line[1:]):
                k = ((named["width"] or 3) / 2 + RAIL) / math.sqrt((c - a) * (c - a) + (d - b) * (d - b))
                x, y = (b - d) * k, (c - a) * k
                fill([[(a + x, b + y), (c + x, d + y), (c - x, d - y), (a - x, b - y)]], bridge)
    at = lambda x, y: cover[min(n - 1, max(0, math.floor((KM - y) / 2))) * n + min(n - 1, max(0, math.floor(x / 2)))]
    return lambda x, y: at(x, y) != bridge and not all(at(x + a, y + b) for a, b in AROUND)


def banks(waters, key):
    """Points on dry ground along the waters. Choice of the agent: a stream is a line in a tile, it has no bank."""
    within = lambda p: all(low * KM < v < (low + 1) * KM for v, low in zip(p, key))  # at the edge of a tile, the water goes on
    for ring in (ring for rings in waters for ring in rings):
        for a, b in zip(ring, ring[1:]):
            long = math.dist(a, b)
            if not long:
                continue  # a ring whose two ends were rounded to the same place
            n = math.ceil(long / STEP)
            dx, dy = (b[1] - a[1]) / long * SHORE, (a[0] - b[0]) / long * SHORE
            for x, y in ((a[0] + (b[0] - a[0]) * (k + 0.5) / n, a[1] + (b[1] - a[1]) * (k + 0.5) / n) for k in range(n)):
                sides = [(x + dx, y + dy), (x - dx, y - dy)]
                dry = [p for p in sides if not any(inside(p, rings) for rings in waters)]
                if len(dry) == 1 and all(map(within, sides)):  # both wet: the seam of two waters
                    yield dry[0]


def in_sight(line, spot, tiles, hiding, holds):
    """Nothing stands between her and the spot, metre by metre.
    shortcut: a lone tree or a hedge hides nothing; add their crowns here if a player cannot find an object behind them."""
    eye, end = position(line, spot["s"], "xyz"), (spot["x"], spot["y"], spot["z"])
    n = math.ceil(math.dist(eye[:2], end[:2]))
    for k in range(1, n):
        x, y, z = (a + (b - a) * k / n for a, b in zip(eye, end))
        key = int(x // KM), int(y // KM)
        ground = height(key, tiles[key], x, y) if key in tiles else -math.inf
        if ground > z:
            return False
        for rings, top, tall in hiding.get((int(x // BLOCK), int(y // BLOCK)), ()):
            if (ground + tall if top is None else top) > z and inside((x, y), rings):
                if top is not None or key not in tiles or holds(key)(x - key[0] * KM, y - key[1] * KM):  # a wood goes over its river, its trees do not
                    return False
    return True
