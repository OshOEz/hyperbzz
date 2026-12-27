"""The rules of a route of the network, checked on its drawing before anything is built from it.

Next to trace.json, `fils.json` says what the route follows and what it passes, by their keys in the BD TOPO:

    {"threads":   [{"name": "l'Eure", "layer": "cours_d_eau", "key": "COURDEAU…"}, …],     rivers, canals, avenues, edges of a wood
     "landmarks": [{"name": "Château de Maintenon", "layer": "…", "key": "…"}, …],
     "towns":     [["first landmark", "last landmark"], …]}                                 crossed from monument to monument

The thresholds are game design, the same for every route: a route that cannot hold one is reported, the threshold stays.
"""
import json
import math

from fabrique.geometry import lambert93, simplify
from fabrique.ign import features
from fabrique.line import KM, cells, closest, middle, paths, position, resample

STRAIGHT, BEND = 2 * KM, 3  # metres flown without turning by this many degrees
DETOUR = 1.15, 1.6  # length over distance as the crow flies
FOLLOWED, BESIDE = 0.6, 400  # share of the route at most this many metres from a thread
PASSED = 300  # metres from a landmark
SILENCE, RHYTHM = 30 * KM, 15 * KM  # between two landmarks, at most and on average


def control(name, points, nodes, threads, landmarks, towns):
    """The measures of a route, and what is wrong in it. `threads` and `landmarks`: (name, geometry in Lambert-93)."""
    line, wrong = resample(points, 100), []
    length = line[-1]["s"]
    ends = [(nodes[a]["point"], nodes[b]["point"]) for a in nodes for b in nodes if f"{a}-{b}" == name]
    if ends:
        wrong += [f"the {end} is {point[:2]}, not its node {node}"
                  for end, point, node in zip(("start", "end"), (points[0], points[-1]), ends[0]) if point[:2] != node]
    else:
        wrong.append(f"noeuds.json does not have both ends of {name}")

    straight, start = longest_straight([lambert93(lon, lat) for lon, lat, _ in points])
    if straight > STRAIGHT:
        wrong.append(f"{straight:.0f} m straight ahead from {start:.0f} m, over {STRAIGHT}")
    ratio = length / math.dist(*((line[i]["x"], line[i]["y"]) for i in (0, -1)))
    if not DETOUR[0] <= ratio <= DETOUR[1]:
        wrong.append(f"{ratio:.2f} times the distance as the crow flies, out of {DETOUR[0]} to {DETOUR[1]}")

    marks = []
    for title, shape in landmarks:
        x, y = center(shape)
        s = closest(line, (x, y), 0, length)
        away = math.dist((x, y), position(line, s))
        marks.append((title, s, away))
        if away > PASSED:
            wrong.append(f"{title}: {away:.0f} m away, over {PASSED}")
    marks.sort(key=lambda m: m[1])
    stops = [0, *(s for _, s, _ in marks), length]
    gap, start = max((b - a, a) for a, b in zip(stops, stops[1:]))
    if gap > SILENCE:
        wrong.append(f"nothing for {gap / KM:.1f} km from {start / KM:.1f} km, over {SILENCE // KM}")
    if length > RHYTHM * len(marks):
        wrong.append(f"{len(marks)} landmarks for {length / KM:.1f} km, less than a landmark every {RHYTHM // KM} km")

    along = {title: s for title, s, _ in marks}
    wrong += [f"town: no landmark named {end}" for town in towns for end in town if end not in along]
    crossed = [sorted(along[end] for end in town) for town in towns if all(end in along for end in town)]
    counted = [p for p in line if not any(a <= p["s"] <= b for a, b in crossed)]
    index = segments(threads)
    beside = {p["s"]: found for p in line if (found := thread_at(index, p["x"], p["y"]))}
    followed = sum(p["s"] in beside for p in counted) / max(1, len(counted))
    if followed < FOLLOWED:
        wrong.append(f"{followed:.0%} of the route is less than {BESIDE} m from its threads, under {FOLLOWED:.0%}")
    return {"length": length, "ratio": ratio, "straight": straight, "gap": gap, "followed": followed,
            "followed_with_towns": len(beside) / len(line), "towns": sum(b - a for a, b in crossed),
            "threads": {title: sum(found == title for found in beside.values()) / len(line) for title, _ in threads}, "landmarks": marks}, wrong


def longest_straight(path):
    """(length, start) of the longest run of segments whose headings stay under BEND degrees from its first one."""
    legs = [(math.dist(a, b), math.degrees(math.atan2(b[1] - a[1], b[0] - a[0]))) for a, b in zip(path, path[1:])]
    best, start = (0, 0), 0
    for i, (long, heading) in enumerate(legs):
        run = 0
        for more, other in legs[i:]:
            if abs((other - heading + 180) % 360 - 180) >= BEND:
                break
            run += more
        best, start = max(best, (run, start), key=lambda b: b[0]), start + long
    return best


def center(shape):
    if shape["type"].endswith("Point"):
        c = shape["coordinates"]
        return tuple((c if shape["type"] == "Point" else c[0])[:2])
    return middle(max(paths(shape), key=len))


def segments(threads):
    """The segments of the threads by kilometre square, each with the name of its thread."""
    index = {}
    for name, shape in threads:
        for path in paths(shape):
            flat = simplify([tuple(c[:2]) for c in path], 5)
            for edge in zip(flat, flat[1:]):
                for cell in cells(edge):
                    index.setdefault(cell, []).append((name, edge))
    return index


def thread_at(index, x, y):
    """The nearest thread at most BESIDE metres from a point, or None."""
    i, j, best = int(x // KM), int(y // KM), (BESIDE, None)
    for cell in ((i + di, j + dj) for di in (-1, 0, 1) for dj in (-1, 0, 1)):
        for name, ((ax, ay), (bx, by)) in index.get(cell, ()):
            dx, dy = bx - ax, by - ay
            t = min(1, max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy or 1)))
            best = min(best, (math.hypot(x - ax - t * dx, y - ay - t * dy), name), key=lambda b: b[0])
    return best[1]


def found(things):
    """The declared things in the BD TOPO. An unknown key stops here: nothing is drawn from memory."""
    out = []
    for thing in things:
        shapes = features(f"BDTOPO_V3:{thing['layer']}", f"cleabs='{thing['key']}'", f"route-{thing['key']}")
        assert len(shapes) == 1, f"{thing['name']}: {len(shapes)} objects {thing['key']} in {thing['layer']}"
        out.append((thing["name"], shapes[0]["geometry"]))
    return out


def control_folder(folder):
    trace, nodes = (json.loads(path.read_text()) for path in (folder / "trace.json", folder.parent / "noeuds.json"))
    told = json.loads((folder / "fils.json").read_text())
    return control(folder.name, trace["points"], nodes, found(told["threads"]), found(told["landmarks"]), told["towns"])
