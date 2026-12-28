"""What a tracer needs to draw a route, from IGN data only. Run it from the tree of the route, never from another folder.

    python3 <kit>/docs/carto/outils/dessin.py autour 1.078 49.923 5      threads and landmarks less than 5 km from a place, with their keys
    python3 <kit>/docs/carto/outils/dessin.py lieux dieppe-rouen          landmarks less than 300 m from the drawing, ready for fils.json
    python3 <kit>/docs/carto/outils/dessin.py carte dieppe-rouen 0 25     bruts/carte-dieppe-rouen-0-25.png: the drawing over the IGN map

And for the drawing itself, a file of the tracer, kept in fabrique/bruts/tmp/ and run by

    PYTHONPATH=<kit>/docs/carto/outils python3 fabrique/bruts/tmp/trace.py

    from dessin import river, write
    write("dieppe-rouen", [(1.0784, 49.9232, "Dieppe"), river("COURDEAU…"), (1.2, 49.75), …, (1.0995, 49.4402, "Rouen")])

A river is followed between the point written before it and the one written after it. Every other point is (lon, lat[, name]).
"""
import heapq, json, math, subprocess, sys
from base64 import b64encode
from pathlib import Path

ROOT = Path.cwd()
sys.path.insert(0, str(ROOT))
from fabrique import route
from fabrique.geometry import lambert93
from fabrique.ign import RAW, features, get
from fabrique.line import KM, closest, paths, position, resample

LINES = ROOT / "referentiel/lignes"


def lonlat(x, y):
    """The way back from Lambert-93, by Newton's method on lambert93()."""
    lon, lat = 3.0, 46.5
    for _ in range(12):
        x0, y0 = lambert93(lon, lat)
        (xa, ya), (xb, yb) = lambert93(lon + 1e-5, lat), lambert93(lon, lat + 1e-5)
        a, b, c, d = xa - x0, xb - x0, ya - y0, yb - y0
        lon, lat = lon + 1e-5 * ((x - x0) * d - (y - y0) * b) / (a * d - b * c), lat + 1e-5 * ((y - y0) * a - (x - x0) * c) / (a * d - b * c)
    return round(lon, 5), round(lat, 5)


# --- drawing --------------------------------------------------------------------------------


def river(key, layer="cours_d_eau"):
    """The axis of a watercourse, or any other line of the BD TOPO, by its key."""
    shape, = features(f"BDTOPO_V3:{layer}", f"cleabs='{key}'", f"route-{key}")
    ways = {}
    for path in paths(shape["geometry"]):
        flat = [tuple(c[:2]) for c in path]
        for a, b in zip(flat, flat[1:]):
            ways.setdefault(a, []).append(b)
            ways.setdefault(b, []).append(a)
    return ways


def along(ways, a, b):
    """The shortest way along a river, from the vertex nearest to a to the one nearest to b: its arms and its islands make many."""
    start, end = (min(ways, key=lambda p: math.dist(p, q)) for q in (a, b))
    heap, before = [(0, start, None)], {}
    while heap:
        far, p, last = heapq.heappop(heap)
        if p in before:
            continue
        before[p] = last
        if p == end:
            break
        for q in ways[p]:
            if q not in before:
                heapq.heappush(heap, (far + math.dist(p, q), q, p))
    else:
        raise SystemExit(f"the river is cut between {lonlat(*start)} and {lonlat(*end)}: write a point on each side of the cut")
    way = [end]
    while before[way[-1]]:
        way.append(before[way[-1]])
    return way[::-1]


def write(name, parts, smooth=100, step=150):
    """Writes trace.json. `smooth`: metres on each side of a point over which the drawing is averaged, `step`: between two points.
    The two ends and the named points are kept as they are written."""
    flat = [p if isinstance(p, dict) else lambert93(*p[:2]) for p in parts]
    line = []
    for i, p in enumerate(flat):
        line += along(p, line[-1], flat[i + 1]) if isinstance(p, dict) else [p]
    fine = [line[0]]
    for a, b in zip(line, line[1:]):  # a point every 10 m
        n = max(1, round(math.dist(a, b) / 10))
        fine += [(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n) for k in range(1, n + 1)]
    reach, last = smooth // 10, len(fine) - 1
    soft = []
    for i in range(0, last, step // 10):
        r = min(i, last - i, reach)
        soft.append(tuple(sum(p[k] for p in fine[i - r:i + r + 1]) / (2 * r + 1) for k in (0, 1)))
    out = [[*lonlat(*p), None] for p in soft] + [None]
    out[0], out[-1] = ([*p[:2], p[2]] for p in (parts[0], parts[-1]))
    for p in parts[1:-1]:
        if not isinstance(p, dict) and len(p) > 2:
            i = min(range(1, len(soft)), key=lambda i: math.dist(soft[i], lambert93(*p[:2])))
            out[i] = [*p[:2], p[2]]
    (LINES / name).mkdir(exist_ok=True)
    (LINES / name / "trace.json").write_text(f'{{ "id": "{name}", "version": 1, "points": [\n  ' + ",\n  ".join(json.dumps(p, ensure_ascii=False) for p in out) + "\n] }\n")
    length = resample(out, 100)[-1]["s"]
    print(f"{name}: {len(out)} points, {length / KM:.1f} km, {length / math.dist(lambert93(*out[0][:2]), lambert93(*out[-1][:2])):.2f} times the distance as the crow flies")


# --- looking for things ---------------------------------------------------------------------


def things(x0, y0, x1, y1, layers, name):
    box = f"BBOX(geometrie,{x0:.0f},{y0:.0f},{x1:.0f},{y1:.0f},'EPSG:2154')"
    return [(layer, f) for layer in layers for f in features(f"BDTOPO_V3:{layer}", box, f"{name}-{layer}")]


LANDMARK_LAYERS = list(dict.fromkeys(layer for layer, _ in route.LANDMARKS))


def told(layer, f):
    p = f["properties"]
    return p.get("toponyme") or p.get("nom_collaboratif_gauche") or "", p.get("nature_detaillee") or p.get("nature") or layer


def around(lon, lat, reach):
    x, y = lambert93(lon, lat)
    box = x - reach * KM, y - reach * KM, x + reach * KM, y + reach * KM
    name = f"autour-{x:.0f}_{y:.0f}_{reach:g}"
    print("threads: name | nature | layer | key")
    streets = set()  # an avenue is cut in many pieces: the first one of each name
    for kind, asked in route.THREADS.items():
        for layer, f in things(*box, asked, name):
            title, nature = told(layer, f)
            if route.is_thread({"kind": kind, "layer": layer}, f["properties"]) and (title or kind == "coast") and title not in streets:
                if kind == "avenue":
                    streets.add(title)
                print(f"  {title or '(no name)'} | {kind}, {nature} | {layer} | {f['properties']['cleabs']}")
    print("landmarks: name | nature | lon, lat | layer | key")
    for layer, f in sorted(things(*box, LANDMARK_LAYERS, name), key=lambda item: not told(*item)[0]):  # those with a name first
        if route.is_landmark({"layer": layer}, f["properties"]):
            title, nature = told(layer, f)
            lon, lat = lonlat(*route.center(f["geometry"]))
            print(f"  {title or '(no name)'} | {nature} | {lon}, {lat} | {layer} | {f['properties']['cleabs']}")


def landmarks(name):
    """Asked by pieces of 5 km. The name is that of the IGN: correct it for the reader before it goes in fils.json."""
    line, found = resample(json.loads((LINES / name / "trace.json").read_text())["points"], 100), {}
    for i in range(0, len(line), 50):
        part = line[i:i + 51]
        xs, ys = ([p[k] for p in part] for k in "xy")
        box = min(xs) - 300, min(ys) - 300, max(xs) + 300, max(ys) + 300
        for layer, f in things(*box, LANDMARK_LAYERS, "lieux-" + "_".join(f"{v:.0f}" for v in box)):
            if route.is_landmark({"layer": layer}, f["properties"]):
                at = route.center(f["geometry"])
                s = closest(line, at, 0, line[-1]["s"])
                away = math.dist(at, position(line, s))
                if away <= route.PASSED:
                    found[f["properties"]["cleabs"]] = s, away, layer, *told(layer, f)
    for key, (s, away, layer, title, nature) in sorted(found.items(), key=lambda item: item[1][0]):
        print(json.dumps({"name": title or nature, "layer": layer, "key": key}, ensure_ascii=False) + f",   km {s / KM:.1f}, {away:.0f} m, {nature}")


def picture(name, start=0.0, end=math.inf):
    """The drawing (pink) over the IGN map, a tick every kilometre, and the landmarks of fils.json (blue). macOS only: sips writes the PNG."""
    line = [p for p in resample(json.loads((LINES / name / "trace.json").read_text())["points"], 50) if start * KM <= p["s"] <= end * KM]
    xs, ys = ([p[k] for p in line] for k in "xy")
    side = max(max(xs) - min(xs), max(ys) - min(ys)) + 2 * KM
    x0, y0 = (min(xs) + max(xs) - side) / 2, (min(ys) + max(ys) - side) / 2
    photo = get("https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&STYLES=&CRS=EPSG:2154"
                f"&BBOX={x0:.0f},{y0:.0f},{x0 + side:.0f},{y0 + side:.0f}&LAYERS=GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2&FORMAT=image/jpeg&WIDTH=1600&HEIGHT=1600", "carte.jpg")
    at = lambda x, y: (round((x - x0) / side * 1600, 1), round((y0 + side - y) / side * 1600, 1))
    svg = ['<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1600" height="1600" viewBox="0 0 1600 1600" font-family="sans-serif" font-size="20">'
           f'<image width="1600" height="1600" xlink:href="data:image/jpeg;base64,{b64encode(photo).decode()}"/>'
           '<path d="M' + "L".join("{},{}".format(*at(p["x"], p["y"])) for p in line) + '" fill="none" stroke="#e6007e" stroke-width="4"/>']
    for p in line:
        if p["s"] % KM == 0:
            x, y = at(p["x"], p["y"])
            tens = p["s"] % (5 * KM) == 0
            svg.append(f'<circle cx="{x}" cy="{y}" r="{7 if tens else 3}"/>' + (f'<text x="{x + 10}" y="{y}" font-weight="bold">{p["s"] // KM}</text>' if tens else ""))
    told_file = LINES / name / "fils.json"
    for _, shape in route.found(json.loads(told_file.read_text())["landmarks"]) if told_file.exists() else ():
        svg.append('<circle cx="{}" cy="{}" r="7" fill="none" stroke="#0050ff" stroke-width="4"/>'.format(*at(*route.center(shape))))
    out = RAW / f"carte-{name}{'' if start == 0 and end == math.inf else f'-{start:g}-{end:g}'}.svg"
    out.write_text("\n".join(svg) + "\n</svg>\n")
    subprocess.run(["sips", "-s", "format", "png", out, "--out", out.with_suffix(".png")], check=True, stdout=subprocess.DEVNULL)
    print(out.with_suffix(".png"))


if __name__ == "__main__":
    what, *rest = sys.argv[1:] or [""]
    if what == "autour" and len(rest) == 3:
        around(*map(float, rest))
    elif what == "lieux" and len(rest) == 1:
        landmarks(*rest)
    elif what == "carte" and len(rest) in (1, 3):
        picture(rest[0], *map(float, rest[1:]))
    else:
        sys.exit(__doc__)
