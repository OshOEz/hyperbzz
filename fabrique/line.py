"""The route: from trace.json to the line flown, its flight profile and the places it passes.

A line is a list of points every 100 m: {s, x, y, lon, lat, heading}, x and y in Lambert-93.
Places are facts from IGN data, never a grade.
"""
import math
from functools import lru_cache
from itertools import accumulate
from statistics import mean

from fabrique.geometry import inside, lambert93, meet, simplify
from fabrique.ign import features, grid

STEP = 10  # metres between two samples of the surface
KEEP = 10  # samples per point of the line
KM = 1000
NO_CANOPY = 20.0  # metres above the ground, where the LiDAR layer is empty
ORDINARY = ("Indifférenciée", "Industriel, agricole ou commercial", "Serre", "Silo")
WIDTHS = {"Entre 15 et 50 m": 15, "Plus de 50 m": 50}
RUNNING = ("Ecoulement naturel", "Ecoulement canalisé", "Canal")  # surfaces already told as watercourses
quoted = lambda texts: ",".join(f"'{t}'" for t in texts)

# --- the line -------------------------------------------------------------------------------


def resample(points, step):
    """One point every `step` metres along the trace, plus its very end."""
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
@lru_cache(maxsize=8)
def ground_tile(x0, y0):
    z = grid("ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES", x0, y0, KM, KM, 5, 2.5, f"relief-{x0}_{y0}.bil")
    assert min(z) > -50, f"relief: no data in {x0}_{y0}"
    return z


@lru_cache(maxsize=8)
def canopy_tile(x0, y0):
    return grid("IGNF_LIDAR-HD_MNH_ELEVATION.ELEVATIONGRIDCOVERAGE.LAMB93", x0, y0, KM, KM, 1, 0, f"mnh-{x0}_{y0}.bil")


def ground_at(x, y):
    """RGE ALTI on a 5 m grid, read between its points."""
    x0, y0 = int(x // KM) * KM, int(y // KM) * KM
    z, u, v = ground_tile(x0, y0), (x - x0) / 5, (y0 + KM - y) / 5
    c, r = min(int(u), 199), min(int(v), 199)
    u, v, i = u - c, v - r, r * 201 + c
    return (z[i] * (1 - u) + z[i + 1] * u) * (1 - v) + (z[i + 201] * (1 - u) + z[i + 202] * u) * v


def canopy_at(x, y):
    """Height of trees and roofs above the ground."""
    x0, y0 = int(x // KM) * KM, int(y // KM) * KM
    v = canopy_tile(x0, y0)[min(int(y0 + KM - y), KM - 1) * KM + int(x - x0)]
    return v if v > -100 else NO_CANOPY


def surface(line):
    """Every STEP metres, the highest point down to the next sample, over a 20 m wide band."""
    dots = list(samples(line))
    out = []
    for i, (x, y, _) in enumerate(dots):
        a = line[min(i // KEEP, len(line) - 2)]
        b = line[min(i // KEEP, len(line) - 2) + 1]
        d = math.dist((a["x"], a["y"]), (b["x"], b["y"]))
        ux, uy = (b["x"] - a["x"]) / d, (b["y"] - a["y"]) / d
        spots = [(x + ux * f - uy * o, y + uy * f + ux * o) for f in range(STEP + 1) for o in range(-10, 11)]
        out.append(max(ground_at(*p) + canopy_at(*p) for p in spots))
    return out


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


def position(line, s):
    i = min(int(s // (STEP * KEEP)), len(line) - 2)
    a, b = line[i], line[i + 1]
    t = (s - a["s"]) / (b["s"] - a["s"])
    return a["x"] + t * (b["x"] - a["x"]), a["y"] + t * (b["y"] - a["y"])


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
