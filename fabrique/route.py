"""The rules of a route of the network, checked on its drawing before anything is built from it.

Next to trace.json, `fils.json` says what the route follows and what it passes, by their keys in the BD TOPO:

    {"threads":   [{"name": "l'Eure", "kind": "watercourse", "layer": "cours_d_eau", "key": "COURDEAU…"}, …],    kinds: see THREADS
     "landmarks": [{"name": "Château de Maintenon", "layer": "…", "key": "…"}, …],    natures: see LANDMARKS
     "towns":     [["first landmark", "last landmark"], …]}    crossed from monument to monument, where no thread is asked

The thresholds are game design, the same for every route: a route that cannot hold one is reported, the threshold stays.
"""
import json
import math
import re

from fabrique.geometry import lambert93, simplify
from fabrique.ign import features
from fabrique.line import KM, cells, closest, middle, paths, position, resample

STRAIGHT, CORRIDOR = 2 * KM, 30  # longest stretch that stays within this many metres of the line through its two ends
ALONG, HUG = 4 * KM, 100  # the same, when a thread is at most this many metres away from end to end: then the thread is straight, not the drawing
DETOUR = 1.15, 1.6  # length over distance as the crow flies
FOLLOWED, BESIDE = 0.6, 400  # share of the route at most this many metres from a thread
PASSED = 300  # metres from a landmark
SILENCE, RHYTHM = 30 * KM, 15 * KM  # between two landmarks, at most and on average
TOWN, PACE, TOWNS = 15 * KM, 3 * KM, 0.2  # length of a town, metres between two landmarks in it, share of the route for all of them

# What may be followed: for each kind, the layers of the BD TOPO that hold it and what their attributes must say.
# The IGN keeps rivers and canals together, and has no line for a ridge or a valley: only a point with a name.
THREADS = {
    "watercourse": {"cours_d_eau": {}},
    "lake": {"plan_d_eau": {}},
    "coast": {"limite_terre_mer": {"niveau": "Plus (hautes|basses) eaux"}},
    "wood": {"zone_de_vegetation": {"nature": "Bois|Forêt .*"}, "foret_publique": {}},
    "avenue": {"troncon_de_route": {"nature": "Chemin|Sentier|Route empierrée", "nom_collaboratif_gauche": "(ALL|[Aa]llée) .*"}},
    "aqueduct": {"construction_lineaire": {"nature_detaillee": "Aqueduc"}},
}
# What counts as a landmark: a layer of the BD TOPO and what its attributes must say. A name alone is not enough,
# and a bridge, water or a relief needs one too. The IGN gives no name to a confluence: none can be declared.
NAMED, SITE = {"toponyme": ".+"}, "zone_d_activite_ou_d_interet"
LANDMARKS = [
    ("batiment", {"nature": "Eglise|Chapelle|Château|Tour, donjon|Fort, blockhaus, casemate|Monument|Arc de triomphe|Moulin à vent|Arène ou théâtre antique"}),
    ("zone_d_habitation", {"nature": "Château|Moulin"}),
    ("construction_ponctuelle", {"nature": "Phare"}),
    (SITE, {"nature": "Culte .*|Monument|Mégalithe|Vestige archéologique|Musée|Ecomusée|Parc zoologique"}),
    (SITE, {"nature": "Construction", "nature_detaillee": "Ancienne abbaye|Ancien (couvent|monastère|prieuré)|Donjon|Beffroi|Moulin à vent"}),
    (SITE, {"nature": "Ouvrage militaire", "nature_detaillee": "Fort|Citadelle"}),
    (SITE, {"nature": "Espace public", "nature_detaillee": "Parc|Jardin public|Jardin botanique|Arboretum"}),
    (SITE, {"nature": "Point de vue", "nature_detaillee": "(Belvédère|Table d'orientation)?"} | NAMED),
    ("construction_lineaire", {"nature": "Pont|Barrage"} | NAMED),
    ("construction_surfacique", {"nature": "Pont|Barrage"} | NAMED),
    ("plan_d_eau", {"nature": "Lac|Retenue|Retenue-barrage"} | NAMED),
    ("detail_hydrographique", {"nature": "Cascade|Source|Résurgence"} | NAMED),
    ("detail_orographique", {"nature": "Col|Gorge|Sommet|Pic|Cirque|Escarpement"} | NAMED),
]
# The lines that make.py builds although they do not keep these rules, each with its reason.
OLDER = {"lyon-valensole": "drawn before the network and its rules; it breaks them, with 27.5 km straight ahead from km 142"}


def drawn(name, points, nodes, index=None):
    """The line, its measures and what is wrong in it, as far as the drawing alone tells: nothing is asked to the IGN.
    `index`: the segments of the threads. Without them, only a straight flight that no thread could excuse is wrong."""
    line, wrong = resample(points, 100), []
    length = line[-1]["s"]
    ends = [(nodes[a]["point"], nodes[b]["point"]) for a in nodes for b in nodes if f"{a}-{b}" == name]
    if ends:
        wrong += [f"the {end} is {point[:2]}, not its node {node}"
                  for end, point, node in zip(("start", "end"), (points[0], points[-1]), ends[0]) if point[:2] != node]
    else:
        wrong.append(f"noeuds.json does not have both ends of {name}")

    fine = resample(points, 50)
    beside = {p["s"] for p in fine if index is None or thread_at(index, p["x"], p["y"], HUG)}
    straight, start = longest_straight(fine)
    alone, alone_start = longest_straight(fine, beside)
    if alone > STRAIGHT:
        wrong.append(f"{alone:.0f} m straight ahead from {alone_start:.0f} m, over {STRAIGHT} without a thread from end to end")
    if straight > ALONG:
        wrong.append(f"{straight:.0f} m straight ahead from {start:.0f} m, over {ALONG}")
    ratio = length / math.dist(*((line[i]["x"], line[i]["y"]) for i in (0, -1)))
    if not DETOUR[0] <= ratio <= DETOUR[1]:
        wrong.append(f"{ratio:.2f} times the distance as the crow flies, out of {DETOUR[0]} to {DETOUR[1]}")
    return line, {"length": length, "ratio": ratio, "straight": straight, "alone": alone}, wrong


def control(name, points, nodes, threads, landmarks, towns):
    """The measures of a route, and what is wrong in it. `threads` and `landmarks`: (name, geometry in Lambert-93)."""
    index = segments(threads)
    line, facts, wrong = drawn(name, points, nodes, index)
    length = facts["length"]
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
    crossed = []
    for a, b in sorted(sorted(along[end] for end in town) for town in towns if all(end in along for end in town)):
        if crossed and a <= crossed[-1][1]:  # two towns that touch are one: a long town is not cut in pieces
            a, b = crossed[-1][0], max(b, crossed.pop()[1])
        crossed.append((a, b))
    for a, b in crossed:
        if b - a > TOWN:
            wrong.append(f"a town of {(b - a) / KM:.1f} km from km {a / KM:.1f}, over {TOWN // KM}")
        stops = [s for _, s, _ in marks if a <= s <= b]
        gap_there, start = max(((d - c, c) for c, d in zip(stops, stops[1:])), default=(0, a))
        if gap_there > PACE:
            wrong.append(f"{gap_there / KM:.1f} km without a landmark in a town, from km {start / KM:.1f}, over {PACE // KM}")
    in_towns = sum(b - a for a, b in crossed)
    if in_towns > TOWNS * length:
        wrong.append(f"{in_towns / length:.1%} of the route in towns, over {TOWNS:.0%}")
    counted = [p for p in line if not any(a <= p["s"] <= b for a, b in crossed)]
    beside = {p["s"]: found for p in line if (found := thread_at(index, p["x"], p["y"]))}
    followed = sum(p["s"] in beside for p in counted) / max(1, len(counted))
    if followed < FOLLOWED:
        wrong.append(f"{followed:.0%} of the route is less than {BESIDE} m from its threads, under {FOLLOWED:.0%}")
    return facts | {
            "gap": gap, "followed": followed, "followed_with_towns": len(beside) / len(line), "towns": crossed,
            "threads": {title: sum(found == title for found in beside.values()) / len(line) for title, _ in threads}, "landmarks": marks}, wrong


def longest_straight(line, beside=()):
    """(length, start) of the longest stretch that stays within CORRIDOR metres of the line through its two ends.
    `beside`: the places near a thread, by their metre. A stretch that never leaves them is not counted."""
    best = 0, 0
    for i, a in enumerate(line):
        followed = a["s"] in beside
        low, high = -math.inf, math.inf  # the directions from a that pass close enough to every point so far
        for b in line[i + 1:]:
            followed = followed and b["s"] in beside
            dx, dy = b["x"] - a["x"], b["y"] - a["y"]
            away = math.hypot(dx, dy)
            if not away:
                continue  # back where she started: no line goes through the two ends
            aim = math.atan2(dy, dx)
            if low > -math.inf:  # a line has two opposite directions: the one that is nearest to the others
                aim = (low + high) / 2 + math.remainder(aim - (low + high) / 2, math.pi)
            if not followed and low <= aim <= high and b["s"] - a["s"] > best[0]:
                best = b["s"] - a["s"], a["s"]
            if away > CORRIDOR:
                spread = math.asin(CORRIDOR / away)
                low, high = max(low, aim - spread), min(high, aim + spread)
                if low > high:
                    break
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


def thread_at(index, x, y, within=BESIDE):
    """The nearest thread less than `within` metres from a point, or None."""
    i, j, best = int(x // KM), int(y // KM), (within, None)
    for cell in ((i + di, j + dj) for di in (-1, 0, 1) for dj in (-1, 0, 1)):
        for name, ((ax, ay), (bx, by)) in index.get(cell, ()):
            dx, dy = bx - ax, by - ay
            t = min(1, max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy or 1)))
            best = min(best, (math.hypot(x - ax - t * dx, y - ay - t * dy), name), key=lambda b: b[0])
    return best[1]


def declared(thing):
    """A declared thing in the BD TOPO. An unknown key stops here: nothing is drawn from memory."""
    shapes = features(f"BDTOPO_V3:{thing['layer']}", f"cleabs='{thing['key']}'", f"route-{thing['key']}")
    assert len(shapes) == 1, f"{thing['name']}: {len(shapes)} objects {thing['key']} in {thing['layer']}"
    return shapes[0]


def found(things):
    return [(thing["name"], declared(thing)["geometry"]) for thing in things]


def judged(things, accepts):
    """The things that count, what the IGN says of each one by its declared name, and what is wrong in the others."""
    kept, words, wrong, seen = [], {}, [], set()
    for thing in things:
        p = declared(thing)["properties"]
        words[thing["name"]] = f"{p.get('toponyme') or 'no name'}, {p.get('nature_detaillee') or p.get('nature') or thing['layer']}"
        if thing["key"] in seen:
            wrong.append(f"{thing['name']}: {thing['key']} is already declared")
        elif not accepts(thing, p):
            role = thing.get("kind", "thread without a kind") if accepts is is_thread else "landmark"
            wrong.append(f"{thing['name']}: {words[thing['name']]} in {thing['layer']} does not count as a {role}")
        else:
            kept.append(thing)
        seen.add(thing["key"])
    return kept, words, wrong


def says(properties, asked):
    return all(re.fullmatch(words, properties.get(name) or "") for name, words in asked.items())


def is_thread(thing, properties):
    asked = THREADS.get(thing.get("kind"), {}).get(thing["layer"])
    return asked is not None and says(properties, asked)


def is_landmark(thing, properties):
    return any(layer == thing["layer"] and says(properties, asked) for layer, asked in LANDMARKS)


def control_folder(folder):
    trace, nodes = (json.loads(path.read_text()) for path in (folder / "trace.json", folder.parent / "noeuds.json"))
    told = json.loads((folder / "fils.json").read_text())
    threads, thread_words, no_threads = judged(told["threads"], is_thread)
    landmarks, landmark_words, no_landmarks = judged(told["landmarks"], is_landmark)
    facts, wrong = control(folder.name, trace["points"], nodes, found(threads), found(landmarks), told["towns"])
    return facts | {"thread_words": thread_words, "landmark_words": landmark_words}, no_threads + no_landmarks + wrong
