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
ALONG, HUG = 4 * KM, 100  # the same along one thread, at most this many metres away from end to end and as straight as her
DETOUR = 1.15, 1.6  # length over distance as the crow flies
FOLLOWED, BESIDE, STRETCH = 0.6, 400, 2 * KM  # share of the route that follows a thread: at most this many metres away, for this long at a stretch
BREAK = 2  # points in a row, 50 m apart, that may be too far without cutting a stretch: 100 m. They do not count as followed
PASSED, TOGETHER = 300, 300  # metres from a landmark, and between two of them along the route: any closer, they are one place
SILENCE, RHYTHM = 30 * KM, 15 * KM  # between two landmarks, at most and on average
TOWN, PACE, TOWNS = 15 * KM, 3 * KM, 0.2  # length of a town, metres between two landmarks in it, share of the route for all of them

# What may be followed: for each kind, the layers of the BD TOPO that hold it and what their attributes must say.
# The IGN keeps rivers and canals together, and has no line for a ridge or a valley: only a point with a name.
# A forest is a surface: to cross it would be to follow its edge and that of every clearing.
# A `cours_d_eau` named after an aqueduct runs under the ground: only one that is built, and seen from the sky, is followed.
THREADS = {
    "watercourse": {"cours_d_eau": {"toponyme": "(?!(?i:aqueduc)).*"}},
    "lake": {"plan_d_eau": {}},
    "coast": {"limite_terre_mer": {"niveau": "Plus (hautes|basses) eaux"}},
    "avenue": {"troncon_de_route": {"nature": "Chemin|Sentier|Route empierrée", "nom_collaboratif_gauche": "(ALL|[Aa]llée) .*"}},
    "aqueduct": {"construction_lineaire": {"nature_detaillee": "Aqueduc"}},
}
# What counts as a landmark: a layer of the BD TOPO and what its attributes must say. A name alone is not enough,
# and a monument, a bridge, water or a relief needs one too. The IGN gives no name to a confluence: none can be declared.
# It calls a stele, a milestone or a war memorial a monument: its detail tells, or its name. A `batiment` has neither, so none is a monument.
NAMED, SITE = {"toponyme": ".+"}, "zone_d_activite_ou_d_interet"
DETAIL = {"nature_detaillee": "(?!Monument aux morts|Stèle|Croix|Borne).*"}
TITLE = r"(?!(?i:((ancien|le|la|les) )?(monuments? aux morts|stèles?|croix|calvaires?|bornes?))\b)"
LANDMARKS = [
    ("batiment", {"nature": "Eglise|Chapelle|Château|Tour, donjon|Fort, blockhaus, casemate|Arc de triomphe|Moulin à vent|Arène ou théâtre antique"}),
    ("zone_d_habitation", {"nature": "Château|Moulin"}),
    ("construction_ponctuelle", {"nature": "Phare"}),
    (SITE, {"nature": "Culte .*|Musée|Ecomusée|Parc zoologique", "toponyme": TITLE + ".*"} | DETAIL),
    (SITE, {"nature": "Monument|Mégalithe|Vestige archéologique", "toponyme": TITLE + ".+"} | DETAIL),
    (SITE, {"nature": "Construction", "nature_detaillee": "Ancienne abbaye|Ancien (couvent|monastère|prieuré)|Donjon|Beffroi|Moulin à vent"}),
    (SITE, {"nature": "Ouvrage militaire", "nature_detaillee": "Fort|Citadelle"}),
    (SITE, {"nature": "Espace public", "nature_detaillee": "Parc|Jardin public|Jardin botanique|Arboretum"}),
    (SITE, {"nature": "Point de vue", "nature_detaillee": "(Belvédère|Table d'orientation)?"} | NAMED),
    ("construction_lineaire", {"nature": "Pont|Barrage"} | NAMED),
    ("construction_surfacique", {"nature": "Pont|Barrage"} | NAMED),
    ("plan_d_eau", {"nature": "Lac|Retenue|Retenue-barrage"} | NAMED),
    ("detail_hydrographique", {"nature": "Cascade|Source|Résurgence"} | NAMED),
    ("detail_orographique", {"nature": "Col|Gorge|Sommet|Pic|Cirque|Escarpement|Ile"} | NAMED),
]
# The lines that make.py builds although they do not keep these rules, each with its reason.
OLDER = {"lyon-valensole": "drawn before the network and its rules; it breaks them, with 27.5 km straight ahead from km 142"}


def drawn(name, points, nodes, allowed=lambda stretch: False):
    """The line, its measures and what is wrong in it, as far as the drawing alone tells: nothing is asked to the IGN.
    `allowed`: whether a stretch of the line may be straight for more than 2 km."""
    line, wrong = resample(points, 100), []
    length = line[-1]["s"]
    ends = [(nodes[a]["point"], nodes[b]["point"]) for a in nodes for b in nodes if f"{a}-{b}" == name]
    if ends:
        wrong += [f"the {end} is {point[:2]}, not its node {node}"
                  for end, point, node in zip(("start", "end"), (points[0], points[-1]), ends[0]) if point[:2] != node]
    else:
        wrong.append(f"noeuds.json does not have both ends of {name}")

    fine = resample(points, 50)
    straight, _ = longest_straight(fine)
    alone, start = longest_straight(fine, allowed)
    if alone > STRAIGHT:
        wrong.append(f"{alone:.0f} m straight ahead from {start:.0f} m, over {STRAIGHT}, or {ALONG} along one straight thread")
    ratio = length / math.dist(*((line[i]["x"], line[i]["y"]) for i in (0, -1)))
    if not DETOUR[0] <= ratio <= DETOUR[1]:
        wrong.append(f"{ratio:.2f} times the distance as the crow flies, out of {DETOUR[0]} to {DETOUR[1]}")
    return line, {"length": length, "ratio": ratio, "straight": straight, "alone": alone}, wrong


def control(name, points, nodes, threads, landmarks, towns):
    """The measures of a route, and what is wrong in it. `threads` and `landmarks`: (name, geometry in Lambert-93).
    The threads of one name are one thread."""
    index = segments(threads)
    line, facts, wrong = drawn(name, points, nodes, lambda stretch: along_a_thread(index, stretch))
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
    places = []  # where the first landmark of each one is
    for _, s, _ in marks:
        if not places or s - places[-1] >= TOGETHER:
            places.append(s)
    stops = [0, *places, length]
    gap, start = max((b - a, a) for a, b in zip(stops, stops[1:]))
    if gap > SILENCE:
        wrong.append(f"nothing for {gap / KM:.1f} km from {start / KM:.1f} km, over {SILENCE // KM}")
    if length > RHYTHM * len(places):
        wrong.append(f"{len(places)} places for {length / KM:.1f} km, less than a landmark every {RHYTHM // KM} km")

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
        stops = [a, *(s for s in places if a < s < b), b]
        gap_there, start = max((d - c, c) for c, d in zip(stops, stops[1:]))
        if gap_there > PACE:
            wrong.append(f"{gap_there / KM:.1f} km without a landmark in a town, from km {start / KM:.1f}, over {PACE // KM}")
    in_towns = sum(b - a for a, b in crossed)
    if in_towns > TOWNS * length:
        wrong.append(f"{in_towns / length:.1%} of the route in towns, over {TOWNS:.0%}")
    fine = resample(points, 50)
    counted = [p for p in fine if not any(a <= p["s"] <= b for a, b in crossed)]
    beside = followed_along(fine, index)
    anywhere = set().union(*beside.values())
    followed = sum(p["s"] in anywhere for p in counted) / max(1, len(counted))
    if followed < FOLLOWED:
        wrong.append(f"{followed:.0%} of the route follows its threads, under {FOLLOWED:.0%}: less than {BESIDE} m away for {STRETCH // KM} km at a stretch")
    return facts | {
            "gap": gap, "followed": followed, "followed_with_towns": len(anywhere) / len(fine), "towns": crossed,
            "threads": {title: len(beside.get(title, ())) / len(fine) for title, _ in threads}, "landmarks": marks, "places": places}, wrong


def longest_straight(line, allowed=lambda stretch: False):
    """(length, start) of the longest stretch that stays within CORRIDOR metres of the line through its two ends.
    One that is allowed is not counted, nor its parts."""
    best = 0, 0
    for i, a in enumerate(line):
        end = i
        low, high = -math.inf, math.inf  # the directions from a that pass close enough to every point so far
        for j, b in enumerate(line[i + 1:], i + 1):
            dx, dy = b["x"] - a["x"], b["y"] - a["y"]
            away = math.hypot(dx, dy)
            if not away:
                continue  # back where she started: no line goes through the two ends
            aim = math.atan2(dy, dx)
            if low > -math.inf:  # a line has two opposite directions: the one that is nearest to the others
                aim = (low + high) / 2 + math.remainder(aim - (low + high) / 2, math.pi)
            if low <= aim <= high:
                end = j
            if away > CORRIDOR:
                spread = math.asin(CORRIDOR / away)
                low, high = max(low, aim - spread), min(high, aim + spread)
                if low > high:
                    break
        if line[end]["s"] - a["s"] > best[0] and not allowed(line[i:end + 1]):
            best = line[end]["s"] - a["s"], a["s"]
    return best


def along_a_thread(index, stretch):
    """Whether one thread goes with her from end to end of a straight stretch, and is as straight as her."""
    a, b = stretch[0], stretch[-1]
    if not STRAIGHT < b["s"] - a["s"] <= ALONG:
        return False
    names = set.intersection(*({name for name, _ in near(index, p["x"], p["y"], HUG)} for p in stretch))
    length = math.dist((a["x"], a["y"]), (b["x"], b["y"]))
    ux, uy = (b["x"] - a["x"]) / length, (b["y"] - a["y"]) / length
    steps = int(length / 10)
    for name in names:
        sides = [set() for _ in range(steps)]  # every 10 m along her way, how far aside the thread is
        for edge in {edge for p in stretch for found, edge in near(index, p["x"], p["y"], KM) if found == name}:
            (s, side), (t, other) = sorted(((x - a["x"]) * ux + (y - a["y"]) * uy, (y - a["y"]) * ux - (x - a["x"]) * uy) for x, y in edge)
            for k in range(max(0, math.ceil(s / 10 - 0.5)), min(steps, math.floor(t / 10 + 0.5))):
                sides[k].add(side + (other - side) * (10 * k + 5 - s) / (t - s or 1))
        if any(all(any(abs(side) <= HUG and abs(side - first - (last - first) * k / (steps - 1)) <= CORRIDOR for side in there) for k, there in enumerate(sides))
               for first in sides[0] for last in sides[-1]):
            return True
    return False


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


def near(index, x, y, within):
    """The segments at most `within` metres from a point, 1 km at most, each with the name of its thread."""
    i, j = int(x // KM), int(y // KM)
    for cell in ((i + di, j + dj) for di in (-1, 0, 1) for dj in (-1, 0, 1)):
        for name, ((ax, ay), (bx, by)) in index.get(cell, ()):
            dx, dy = bx - ax, by - ay
            t = min(1, max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy or 1)))
            if math.hypot(x - ax - t * dx, y - ay - t * dy) <= within:
                yield name, ((ax, ay), (bx, by))


def followed_along(line, index):
    """For each thread, the metres of the line where she follows it: beside it for STRETCH metres from end to end,
    without more than BREAK points too far in a row."""
    beside = [{name for name, _ in near(index, p["x"], p["y"], BESIDE)} for p in line]
    out = {}
    for name in set().union(*beside):
        there = [i for i, names in enumerate(beside) if name in names]
        cuts = [0, *(k for k in range(1, len(there)) if there[k] - there[k - 1] - 1 > BREAK), len(there)]
        for a, b in zip(cuts, cuts[1:]):
            run = [line[i]["s"] for i in there[a:b]]
            if run[-1] - run[0] >= STRETCH:
                out.setdefault(name, set()).update(run)
    return out


def declared(thing):
    """A declared thing in the BD TOPO. An unknown key stops here: nothing is drawn from memory."""
    try:
        shapes = features(f"BDTOPO_V3:{thing['layer']}", f"cleabs='{thing['key']}'", f"route-{thing['key']}")
    except OSError as error:
        raise SystemExit(f"{thing['name']}: {thing['key']} of {thing['layer']} is not in the cache (fabrique/bruts/) and the IGN does not answer: {error}\n"
                         "Run the same command again with the network: each object is downloaded once, then read from the cache")
    assert len(shapes) == 1, f"{thing['name']}: {len(shapes)} objects {thing['key']} in {thing['layer']}"
    return shapes[0]


def found(things):
    return [(thing["name"], declared(thing)["geometry"]) for thing in things]


def threads_of(things):
    """{key: (thread, geometry)}. The objects of the IGN that make one thread, such as the pieces of a river, are given
    the key of one of them: same layer, same name for the IGN and a point in common. Two brooks of the same name do not touch."""
    groups = []
    for thing in things:
        said = declared(thing)
        name = said["properties"].get("toponyme") or said["properties"].get("nom_collaboratif_gauche")
        places = {tuple(c[:2]) for path in paths(said["geometry"]) for c in path}
        same = [i for i, (kind, others, _) in enumerate(groups) if name and kind == (thing["layer"], name) and places & others]
        joined = [groups[i] for i in same]
        groups = [group for i, group in enumerate(groups) if i not in same]
        groups.append(((thing["layer"], name), places.union(*(others for _, others, _ in joined)),
                       [(thing["key"], said["geometry"]), *(piece for _, _, pieces in joined for piece in pieces)]))
    return {key: (pieces[0][0], shape) for _, _, pieces in groups for key, shape in pieces}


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
            why = ""
            if role == "wood":
                why = ": a forest is a surface, not a line"
            elif (role, thing["layer"]) == ("watercourse", "cours_d_eau"):
                why = ": a buried aqueduct is not seen from the sky"
            wrong.append(f"{thing['name']}: {words[thing['name']]} in {thing['layer']} does not count as a {role}{why}")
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
    one = threads_of(threads)
    facts, wrong = control(folder.name, trace["points"], nodes, list(one.values()), found(landmarks), told["towns"])
    shares = {thing["name"]: facts["threads"][one[thing["key"]][0]] for thing in threads}
    return facts | {"threads": shares, "thread_words": thread_words, "landmark_words": landmark_words}, no_threads + no_landmarks + wrong
