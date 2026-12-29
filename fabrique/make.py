#!/usr/bin/env python3
"""Builds the published data from IGN services.

    python3 fabrique/make.py trace chartres-paris              checks the drawing: trace.json and fils.json, see route.py
    python3 fabrique/make.py ligne lyon-valensole              trace.json -> ligne.json and lieux.json
    python3 fabrique/make.py ligne lyon-valensole --controle   the same, plus bruts/controle.svg to look at
    python3 fabrique/make.py carreaux lyon-valensole           ligne.json -> the missing tiles, near and far, then
                                                               carreaux.json and emplacements.json from all of them
        --derniers 6    only the tiles of the last 6 km
        --refaire       build again the tiles already there: corrections made by hand are lost
        --controle      also draw bruts/carreaux.svg, over the aerial photo
    python3 fabrique/make.py emplacements lyon-valensole       the tiles that are there -> emplacements.json: no download
    python3 fabrique/make.py plateau lyon-valensole            the missing ones of the 5 x 5 tiles around the end of the line,
                                                               then plateau.json and carreaux.json
    python3 fabrique/make.py relief lyon-valensole             the far tiles that are there -> relief.json, the contour lines
                                                               of the game's map: no download

`ligne` and `carreaux` refuse a route whose drawing does not pass `trace`.
Needs Python 3.13 and nothing else. The first run downloads about 5 MB per kilometre, at one request per second,
and about 15 seconds per tile.
"""
import argparse, hashlib, json, math, sys
from array import array
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from fabrique import far, route, tile
from fabrique.geometry import area, convergence, inside
from fabrique.ign import RAW
from fabrique.line import KM, NO_CANOPY, NOTHING, REACH, STEP, SURFACE, canopy_origins, fill, flight_heights, places, resample, spots, surface

CLEAR, SLOPE = 5.5, 0.15
PLATEAU = 5  # tiles on a side, for the free flight: she never leaves them
BESIDE = 7  # degrees to the left of her village that she looks when she comes out: she is in the middle of the view, and would hide it
HOLE = 0.01  # choice of the agent: share of a tile without a canopy from which it is told


def dumps(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"))


def rows(values):
    """One object per line: a changed place is a one-line diff in git."""
    return "[\n" + ",\n".join(map(dumps, values)) + "\n]"


def check_trace(name):
    """Tells the measures of the drawing, then what is wrong in it."""
    facts, wrong = route.control_folder(ROOT / "referentiel/lignes" / name)
    towns = sum(b - a for a, b in facts["towns"])
    print(f"{name}: {facts['length'] / KM:.1f} km, {facts['ratio']:.2f} times the distance as the crow flies\n"
          f"longest straight flight: {facts['straight']:.0f} m, or {facts['alone']:.0f} m where no straight thread goes with her from end to end\n"
          f"follows its threads: {facts['followed']:.0%}, or {facts['followed_with_towns']:.0%} with the towns\n"
          f"towns: {towns / KM:.1f} km, {towns / facts['length']:.1%} of the route: " + (", ".join(f"km {a / KM:.1f} to {b / KM:.1f}" for a, b in facts["towns"]) or "none") + "\n"
          f"{len(facts['landmarks'])} landmarks in {len(facts['places'])} places, one every {facts['length'] / KM / max(1, len(facts['places'])):.1f} km, at most {facts['gap'] / KM:.1f} km apart")
    for title, share in facts["threads"].items():
        print(f"  thread {title} (IGN: {facts['thread_words'][title]}): " + (f"{share:.0%}" if share else f"does not count, never followed for {route.STRETCH // KM} km at a stretch"))
    for title, s, away in facts["landmarks"]:
        print(f"  km {s / KM:5.1f}  {title} (IGN: {facts['landmark_words'][title]}), {away:.0f} m")
    if wrong:
        sys.exit("\n".join(wrong))


def hold(name):
    """Nothing is built from a drawing that breaks the rules of the network. Only the lines of route.OLDER are excused."""
    if name in route.OLDER:
        print(f"{name}: not held to the rules of the network: {route.OLDER[name]}")
    else:
        check_trace(name)


def told(marks, tiles):
    """The parts of a route that are marked, [(s, marked)], and their tiles."""
    parts = []
    for i, (s, marked) in enumerate(marks):
        if marked and i and marks[i - 1][1]:
            parts[-1][1] = s
        elif marked:
            parts.append([s, s])
    kms = ", ".join(f"km {a / KM:.1f} to {b / KM:.1f}" for a, b in parts)
    return ", ".join(filter(None, [kms, "tiles " + ", ".join(tiles) if tiles else ""])) or "none"


def make_line(name, control):
    hold(name)
    folder = ROOT / "referentiel/lignes" / name
    trace = json.loads((folder / "trace.json").read_text())
    line = resample(trace["points"], 100)
    top = surface(line)
    for point, z in zip(line, flight_heights(line, top)):
        point["z"] = round(z, 2)
    check(line, top)
    found = places(line)
    length = line[-1]["s"]
    (folder / "ligne.json").write_text(
        f'{{"id":{dumps(trace["id"])},"version":{dumps(trace["version"])},"length":{length},"points":{rows(line)}}}\n')
    (folder / "lieux.json").write_text(rows(found) + "\n")
    kinds = [p["kind"] for p in found]
    print(f"{name}: {length / KM:.1f} km, flight {min(p['z'] for p in line):.0f} to {max(p['z'] for p in line):.0f} m, "
          + ", ".join(f"{kinds.count(k)} {k}" for k in dict.fromkeys(kinds)))
    origins = canopy_origins(line)
    for origin, title in (SURFACE, "canopy from the correlated surface model"), (NOTHING, f"without a canopy, {NO_CANOPY:.0f} m supposed"):
        keys = sorted({key for _, found in origins for what, key in found if what == origin})
        print(f"{title}: " + told([(s, any(what == origin for what, _ in found)) for s, found in origins], [f"{x}_{y}" for x, y in keys]))
    if control:
        RAW.mkdir(exist_ok=True)
        (RAW / "controle.svg").write_text(picture(trace, line, top, found))
        print(RAW / "controle.svg")


def check(line, top):
    """The line as the game reads it: a straight flight between two rounded points."""
    for i, (a, b) in enumerate(zip(line, line[1:])):
        gap = b["s"] - a["s"]
        assert abs(b["z"] - a["z"]) / gap <= SLOPE + 0.01 / gap, f"too steep at {a['s']} m"
        for k in range(100 // STEP):
            z = a["z"] + (b["z"] - a["z"]) * min(1, k * STEP / gap)
            assert z - top[i * 100 // STEP + k] >= CLEAR - 0.01, f"too low at {a['s'] + k * STEP} m"


def make_tiles(keys, out, build=tile.build, redo=False):
    """Writes the missing tiles and says how many. A tile already there may hold corrections made by hand: it is kept."""
    built = 0
    for x, y in keys:
        path = out / f"{x}_{y}.json"
        if redo or not path.exists():
            partial = path.with_name(path.name + ".partial")  # an interrupted write must not pass for a finished tile
            partial.write_text(tile.dumps(build(x, y)))
            partial.rename(path)
            built += 1
            print(path.relative_to(out.parent), f"{path.stat().st_size / 1000:.0f} KB", flush=True)
    return built


def read_tiles(keys, folder, check):
    """The tiles, and what is wrong in them, file by file."""
    docs, wrong = [], []
    for x, y in keys:
        path = folder / f"{x}_{y}.json"
        try:
            docs.append(json.loads(path.read_text()))
            problems = check(docs[-1])
        except ValueError as error:
            problems = [f"not JSON: {error}"]
        wrong += [f"{folder.name}/{path.name}: {problem}" for problem in problems]
    return docs, wrong


def make_ground(name, last, redo, control):
    hold(name)
    folder, near, away = ROOT / "referentiel/lignes" / name, ROOT / "referentiel/carreaux", ROOT / "referentiel/lointain"
    line = json.loads((folder / "ligne.json").read_text())["points"]
    part = line if last is None else [p for p in line if p["s"] >= line[-1]["s"] - last * KM]
    keys, far_keys = tile.tiles_along(part), far.tiles_along(part)
    for out in near, away:
        out.mkdir(exist_ok=True)
    built = make_tiles(keys, near, redo=redo), make_tiles(far_keys, away, far.build, redo)
    there = publish(folder, line)
    for kind, n, asked in zip(("tiles", "far tiles"), built, (keys, far_keys)):
        print(f"{kind}: {n} built, {len(asked) - n} kept")
    tell_holes(there, line)
    write_spots(folder, line, existing(tile.tiles_along(line, REACH), near))
    if control:
        (RAW / "carreaux.svg").write_text(tile.picture(read_tiles(keys, near, tile.check)[0]))
        print(RAW / "carreaux.svg")


def make_spots(name):
    """The places of the objects again, from the line and its tiles: all of them must be there."""
    folder, near = ROOT / "referentiel/lignes" / name, ROOT / "referentiel/carreaux"
    if not (folder / "ligne.json").exists():
        sys.exit(f"{name}: no ligne.json, nothing written")
    line = json.loads((folder / "ligne.json").read_text())["points"]
    keys = tile.tiles_along(line, REACH)
    there = existing(keys, near)
    if missing := [f"{x}_{y}" for x, y in keys if (x, y) not in there]:
        sys.exit(f"{name}: nothing written, {len(missing)} of {len(keys)} tiles are not in referentiel/carreaux/: {', '.join(missing)}")
    write_spots(folder, line, there)


def write_spots(folder, line, keys):
    # read again, one by one: the whole line in memory twice, raw and decoded, was killed on a machine of 4 GB
    found = spots(line, {(x, y): tile.decode(json.loads((ROOT / f"referentiel/carreaux/{x}_{y}.json").read_text())) for x, y in keys})
    (folder / "emplacements.json").write_text(rows(found) + "\n")
    kinds, stops = [p["kind"] for p in found], [0, *(p["s"] for p in found), line[-1]["s"]]
    gap, start = max((b - a, a) for a, b in zip(stops, stops[1:]))
    print(f"spots: {len(found)}, " + ", ".join(f"{kinds.count(k)} {k}" for k in sorted(set(kinds))) + f", largest gap {gap:.0f} m from {start:.0f} m")


def publish(folder, line):
    """Checks every tile that is there, the whole line's and the plateau's, and lists them in carreaux.json: the game reads there what exists."""
    near, away = ROOT / "referentiel/carreaux", ROOT / "referentiel/lointain"
    around = plateau_tiles(line) if (folder / "plateau.json").exists() else []
    there, far_there = existing(sorted({*tile.tiles_along(line), *around}), near), existing(far.tiles_along(line), away)
    wrong = read_tiles(there, near, tile.check)[1] + read_tiles(far_there, away, far.check)[1]
    if wrong:
        sys.exit("\n".join(wrong))
    index = {"tiles": versions(there, near), "far": versions(far_there, away)}
    (folder / "carreaux.json").write_text(
        "{" + ",\n".join(f'"{kind}":{{\n' + ",\n".join(f'"{k}":"{v}"' for k, v in found.items()) + "\n}" for kind, found in index.items()) + "}\n")
    return there


def plateau_tiles(line):
    """South-west corners, in km, of the squares around the end of the line."""
    x, y = (int(line[-1][k] // KM) - PLATEAU // 2 for k in "xy")
    return [(x + i, y + j) for i in range(PLATEAU) for j in range(PLATEAU)]


def make_plateau(name):
    """The ground of the free flight, and where she comes out of the tube: the end of the line, turned beside the village of its decor.json that names no halt, or to the nearest lavender."""
    folder, near = ROOT / "referentiel/lignes" / name, ROOT / "referentiel/carreaux"
    line = json.loads((folder / "ligne.json").read_text())["points"]
    keys, end = plateau_tiles(line), line[-1]
    built = make_tiles(keys, near)
    docs, wrong = read_tiles(keys, near, tile.check)
    if wrong:
        sys.exit("\n".join(wrong))
    decor = folder / "decor.json"
    arrival = next((village for village in json.loads(decor.read_text()) if "halt" not in village), None) if decor.exists() else None
    if arrival:
        (x, y), aside = (arrival[k] for k in "xy"), BESIDE
    else:
        (x, y), aside = nearest_lavender(name, keys, docs, end), 0
    # from true north, like the line and the wind
    heading = math.degrees(math.atan2(x - end["x"], y - end["y"])) + convergence(end["x"], end["y"]) - aside
    side = PLATEAU * KM
    (folder / "plateau.json").write_text(dumps({
        "x": keys[0][0] * KM + side // 2, "y": keys[0][1] * KM + side // 2, "w": side, "d": side,
        "start": {"x": end["x"], "y": end["y"], "z": end["z"], "heading": round(heading % 360, 1)}}) + "\n")
    publish(folder, line)
    print(f"tiles: {built} built, {len(keys) - built} kept")
    tell_holes(keys, line)


def nearest_lavender(name, keys, docs, end):
    """The middle of the plot whose edge is the nearest to the end of the line."""
    fields = [[(x * KM + a, y * KM + b) for a, b in rings[0]] for (x, y), doc in zip(keys, docs)
              for named, rings in tile.decode(doc)["crops"] if named["code"].startswith("LAV")]
    if not fields:
        sys.exit(f"{name}: no lavender within {PLATEAU // 2} km of the end of the line")
    return middle(min(fields, key=lambda ring: away_from((end["x"], end["y"]), ring)))


def make_relief(name):
    """The contour lines of the game's map, from the far tiles already there."""
    folder, away = ROOT / "referentiel/lignes" / name, ROOT / "referentiel/lointain"
    keys = existing(far.tiles_along(json.loads((folder / "ligne.json").read_text())["points"]), away)
    docs, wrong = read_tiles(keys, away, far.check)
    if wrong:
        sys.exit("\n".join(wrong))
    found = far.contours(far.smooth(docs))
    (folder / "relief.json").write_text(rows(found) + "\n")
    print(f"{name}: {len(found)} contour lines, {sum(len(line) // 2 for line in found)} points, {(folder / 'relief.json').stat().st_size / 1000:.0f} KB")


def away_from(p, ring):
    """Metres from a point to an open ring, 0 inside it."""
    def to(a, b):
        dx, dy = b[0] - a[0], b[1] - a[1]
        t = min(1, max(0, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy or 1)))
        return math.dist(p, (a[0] + t * dx, a[1] + t * dy))
    closed = ring + ring[:1]
    return 0 if inside(p, [closed]) else min(map(to, closed, closed[1:]))


def middle(ring):
    """The centre of gravity of an open ring."""
    (x0, y0), whole = ring[0], area(ring)  # from its first point: far from the origin, the products would lose their digits
    pairs = [((a[0] - x0, a[1] - y0), (b[0] - x0, b[1] - y0)) for a, b in zip(ring, ring[1:] + ring[:1])]
    return tuple(o + sum((a[k] + b[k]) * (a[0] * b[1] - b[0] * a[1]) for a, b in pairs) / (6 * whole) for k, o in enumerate((x0, y0)))


def tell_holes(keys, line):
    filled, empty, unknown = holes(keys, ROOT / "referentiel/carreaux")
    over = lambda keys: [(p["s"], f"{int(p['x'] // KM)}_{int(p['y'] // KM)}" in keys) for p in line]
    print("canopy from the correlated surface model: " + told(over(filled), filled))
    print("without a canopy, so without a known tree: " + told(over(dict(empty)), [f"{k} {v:.1%}".replace("%", " %") for k, v in empty])
          + (f" ({unknown} tiles not looked at: no raw file)" if unknown else ""))


def existing(keys, folder):
    return [(x, y) for x, y in keys if (folder / f"{x}_{y}.json").exists()]


def holes(keys, folder):
    """The tiles that cite the surface model; those with no canopy at all, with the share, most empty first; and how many tiles have no raw
    file in bruts/ to tell it. A finished tile cannot say how much of it is empty: there, no data and no tree look the same."""
    raw = {p.name.split(".")[0]: p for p in RAW.glob("*canopy-*.bil-??????????")}
    read = lambda name: array("f", raw[name].read_bytes()) if name in raw else None
    filled, shares, unknown = [], [], 0
    for x, y in keys:
        key = f"{x}_{y}"
        text = (folder / f"{key}.json").read_text()
        lidar, surface = tile.MNH in text, tile.MNS in text
        if surface:
            filled.append(key)
        high, top = read(f"canopy-{key}"), read(f"mns-canopy-{key}") if surface else None
        if lidar and not high or surface and not top:
            unknown += 1
        elif top or any(0 in row for row in tile.heights(json.loads(text)["relief"])):  # over the sea, an empty metre is no hole
            void = array("f", [-9999]) * (len(top or high or ()) or (KM + 2 * tile.RIM) ** 2)  # an all-empty raster is not kept
            origin = fill(high or void, top or void, tile.ground_tile(x * KM, y * KM), tile.RIM)
            shares.append((key, origin.count(NOTHING) / len(origin)))
        else:  # a tile that cites no canopy and has no raw file is a hole
            shares.append((key, high.count(-9999.0) / len(high) if high else 1))
    return filled, sorted((s for s in shares if s[1] >= HOLE), key=lambda s: -s[1]), unknown


def versions(keys, folder):
    """The print of each file. It goes in its address: a corrected tile is never read from an old cache."""
    paths = [folder / f"{x}_{y}.json" for x, y in keys]
    return {p.stem: hashlib.sha1(p.read_bytes()).hexdigest()[:10] for p in paths}


def picture(trace, line, top, found):
    """The route from above, its profile and its places, along the same kilometres."""
    blue, orange, aqua, ink, soft, rule = "#257de0", "#f47230", "#00b894", "#191919", "#666666", "#e7e7e7"
    left, wide, length = 560, 1000, line[-1]["s"]
    x0, y1 = min(p["x"] for p in line), max(p["y"] for p in line)
    scale = min(840 / (y1 - min(p["y"] for p in line)), 440 / (max(p["x"] for p in line) - x0))
    mx, my = lambda p: 40 + (p["x"] - x0) * scale, lambda p: 70 + (y1 - p["y"]) * scale
    px, high = lambda s: left + s / length * wide, (max(top) // 100 + 1) * 100
    pz = lambda z: 430 - z / high * 360
    path = lambda dots: "M" + "L".join(f"{x:.1f},{y:.1f}" for x, y in dots)
    text = lambda x, y, words, more="": f'<text x="{x:.1f}" y="{y:.1f}" fill="{soft}" {more}>{escape(words)}</text>'
    svg = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 950" width="1600" height="950" font-family="sans-serif" font-size="13">'
           f'<rect width="100%" height="100%" fill="#fff"/><text x="40" y="34" font-size="20" fill="{ink}">'
           f'{escape(trace["id"])} : {length / KM:.1f} km, vol entre {min(p["z"] for p in line):.0f} et {max(p["z"] for p in line):.0f} m</text>']
    svg.append(f'<path d="{path((mx(p), my(p)) for p in line)}" fill="none" stroke="{blue}" stroke-width="2"/>')
    towns = [min(line, key=lambda p: abs(p["lon"] - lon) + abs(p["lat"] - lat)) | {"name": n} for lon, lat, n in trace["points"] if n]
    for p in towns:
        svg.append(f'<circle cx="{mx(p):.1f}" cy="{my(p):.1f}" r="4" fill="{blue}" stroke="#fff" stroke-width="2"/>' + text(mx(p) + 9, my(p) + 4, p["name"]))
    for z in range(0, int(high) + 1, 100):
        svg.append(f'<path d="M{left},{pz(z):.1f}h{wide}" stroke="{rule}"/>' + text(left - 8, pz(z) + 4, f"{z} m", 'text-anchor="end"'))
    svg.append(f'<path d="{path([(left, pz(0)), *((px(min(i * STEP, length)), pz(z)) for i, z in enumerate(top)), (left + wide, pz(0))])}Z" fill="#bdbdbd"/>')
    svg.append(f'<path d="{path((px(p["s"]), pz(p["z"])) for p in line)}" fill="none" stroke="{blue}" stroke-width="1.5"/>')
    svg.append(text(left, 56, "Bleu : altitude de vol. Gris : sol, arbres et toits, le plus haut sur 20 m de large."))
    for i, p in enumerate(towns):
        svg.append(f'<path d="M{px(p["s"]):.1f},70V430" stroke="{soft}" stroke-dasharray="2 4"/>'
                   + text(px(p["s"]), 450 + 15 * (i % 2), p["name"], 'text-anchor="middle"'))
    lanes = (("commune", "Communes : habitants, échelle logarithmique", blue, lambda p: math.log10(1 + p["population"]) / 6),
             ("water", "Eau : plus de 50 m en grand, de 15 à 50 m en petit", aqua, lambda p: p["width"] / 50),
             ("relief", "Dénivelé du sol dans le kilomètre, 200 m et plus en plein", orange, lambda p: min(1, p["drop"] / 200)),
             ("building", "Bâtiments à moins de 500 m : nature remarquable en grand, plus de 30 m en petit", soft, lambda p: 1 if "nature" in p else 0.4))
    for i, (kind, title, color, share) in enumerate(lanes):
        base = 580 + 105 * i
        mine = [p for p in found if p["kind"] == kind]
        svg.append(text(left, base - 66, f"{title} ({len(mine)})") + f'<path d="M{left},{base}h{wide}" stroke="{rule}"/>')
        svg += [f'<path d="M{px(p["at"]):.1f},{base}v{-55 * share(p):.1f}" stroke="{color}" stroke-width="1.5"/>' for p in mine]
    svg += [text(px(s), 915, f"{s // KM} km", 'text-anchor="middle"') for s in range(0, int(length) + 1, 50 * KM)]
    svg.append(text(left, 940, "Données transformées : IGN (RGE ALTI®, MNH LiDAR HD, MNS corrélé, BD TOPO®, ADMIN EXPRESS), Licence Ouverte 2.0. Sans caution de l'IGN."))
    return "\n".join(svg) + "\n</svg>\n"


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("what", choices=["trace", "ligne", "carreaux", "emplacements", "plateau", "relief"])
    parser.add_argument("name", help="folder under referentiel/lignes/")
    parser.add_argument("--controle", action="store_true", help="also draw a picture to look at in bruts/")
    parser.add_argument("--derniers", type=float, metavar="KM", help="carreaux: only the last kilometres")
    parser.add_argument("--refaire", action="store_true", help="carreaux: build again the tiles already there")
    asked = parser.parse_args()
    if asked.what == "trace":
        check_trace(asked.name)
    elif asked.what == "ligne":
        make_line(asked.name, asked.controle)
    elif asked.what == "emplacements":
        make_spots(asked.name)
    elif asked.what == "plateau":
        make_plateau(asked.name)
    elif asked.what == "relief":
        make_relief(asked.name)
    else:
        make_ground(asked.name, asked.derniers, asked.refaire, asked.controle)
