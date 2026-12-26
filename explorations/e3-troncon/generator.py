#!/usr/bin/env python3
"""Throwaway generator for exploration E3: build real 1 km tiles and weigh them.

    python3 generator.py            reference tile near Valensole, all forms and widths
    python3 generator.py --line     tiles sampled every 20 km, Paris -> Lyon -> Valensole

Needs Python 3.13 and node (brotli only). Raw downloads are cached in bruts/ (not in git).
A tile says what is there and where. It never says how to draw it.
"""
import base64, gzip, json, math, statistics, struct, subprocess, sys, time, urllib.parse, urllib.request, zlib
from array import array
from pathlib import Path

HERE = Path(__file__).parent
RAW = HERE / "bruts"
AGENT = {"User-Agent": "hyperbzz-exploration/0.1"}
CENTER = (941000, 6309000)  # Lambert-93, east side of Valensole
KM = 1000
TREE_MIN = 3.0  # metres: below, the canopy model is mostly crops, vines and noise
SOURCES = [
    "BD TOPO, IGN, 2026-09-15", "RGE ALTI, IGN, 2024-02-02",
    "MNH LiDAR HD, IGN, 2025-04-02", "RPG 2025, ASP et IGN, 2026-09-29",
]
# layer: BD TOPO / RPG type name
WFS = {
    "buildings": "BDTOPO_V3:batiment", "water_lines": "BDTOPO_V3:troncon_hydrographique",
    "water_areas": "BDTOPO_V3:surface_hydrographique", "crops": "RPG.LATEST:parcelles_graphiques",
    "woods": "BDTOPO_V3:zone_de_vegetation", "hedges": "BDTOPO_V3:haie", "roads": "BDTOPO_V3:troncon_de_route",
}
CLOSED = {"buildings", "water_areas", "crops", "woods"}
# layer: named attributes. Text goes through a table, numbers are lengths in metres or counts.
ATTRS = {
    "buildings": ("kind", "height"), "water_lines": ("kind", "persistence", "width_class", "flow"),
    "water_areas": ("kind", "persistence"), "crops": ("code",), "woods": ("kind", "height", "trees"),
    "hedges": ("height", "trees"), "roads": ("kind", "width", "level"),
}
COUNTS = {"trees"}
HEIGHT_STEP = 0.5  # metres, for object heights and widths
Z_STEP = 0.1  # metres, for the relief

# --- download -------------------------------------------------------------------------------

last_call = waiting = 0.0


def get(url, name):
    """Cached GET, at most one request per second. Returns (bytes, seconds spent by the service)."""
    global last_call, waiting
    entered = time.time()
    path, meta = RAW / name, RAW / (name + ".time")
    if not meta.exists():
        time.sleep(max(0, last_call + 1.1 - time.time()))
        start = last_call = time.time()
        with urllib.request.urlopen(urllib.request.Request(url, headers=AGENT), timeout=120) as r:
            path.write_bytes(r.read())
        meta.write_text(str(time.time() - start))
    data, spent = path.read_bytes(), float(meta.read_text())
    waiting += time.time() - entered
    return data, spent


def grid(layer, x0, y0, w, h, step, half, name):
    """Float raster, first row = north. half > 0 puts pixel centres on the tile edges."""
    cols, rows = round((w + 2 * half) / step), round((h + 2 * half) / step)
    data, spent = get(
        "https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&STYLES=&CRS=EPSG:2154"
        f"&BBOX={x0 - half},{y0 - half},{x0 + w + half},{y0 + h + half}&LAYERS={layer}"
        f"&FORMAT=image/x-bil;bits=32&WIDTH={cols}&HEIGHT={rows}", name)
    values = array("f", data)
    assert len(values) == cols * rows, f"{name}: {data[:200]!r}"
    return values, spent


def features(layer, x0, y0, w, h, name):
    x1, y1 = x0 + w, y0 + h
    where = f"INTERSECTS(geometrie,SRID=2154;POLYGON(({x0} {y0},{x1} {y0},{x1} {y1},{x0} {y1},{x0} {y0})))"
    if layer == "crops":
        where = where.replace("geometrie", "geom")
    found, spent = {}, 0.0
    while True:
        data, s = get(
            "https://data.geopf.fr/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&OUTPUTFORMAT=application/json"
            f"&SRSNAME=EPSG:2154&TYPENAMES={WFS[layer]}&COUNT=5000&STARTINDEX={len(found)}"
            f"&CQL_FILTER={urllib.parse.quote(where)}", f"{name}-{len(found)}.json")
        page = json.loads(data)
        spent += s
        found |= {f["id"]: f for f in page["features"]}
        if len(found) >= page["totalFeatures"] or not page["features"]:
            assert len(found) == page["totalFeatures"], f"{name}: objects lost while paging"
            return list(found.values()), spent


# --- geometry -------------------------------------------------------------------------------


def clip_ring(ring, w, h):
    """Sutherland-Hodgman against the tile rectangle."""
    for axis, limit, sign in ((0, 0, 1), (0, w, -1), (1, 0, 1), (1, h, -1)):
        out = []
        for a, b in zip(ring[-1:] + ring[:-1], ring):
            da, db = (a[axis] - limit) * sign, (b[axis] - limit) * sign
            if (da < 0) != (db < 0):
                t = da / (da - db)
                out.append((a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])))
            if db >= 0:
                out.append(b)
        ring = out
        if not ring:
            break
    return ring


def clip_line(line, w, h):
    """Pieces of the polyline inside the tile rectangle."""
    pieces, open_end = [], None
    for a, b in zip(line, line[1:]):
        t0, t1 = 0.0, 1.0
        for axis, limit in ((0, w), (1, h)):
            d = b[axis] - a[axis]
            if d == 0:
                if not 0 <= a[axis] <= limit:
                    t1 = -1.0
                continue
            lo, hi = sorted((-a[axis] / d, (limit - a[axis]) / d))
            t0, t1 = max(t0, lo), min(t1, hi)
        if t0 >= t1:
            open_end = None
            continue
        p, q = [(a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])) for t in (t0, t1)]
        if open_end is None or t0 > 0:
            pieces.append([p])
        pieces[-1].append(q)
        open_end = q if t1 == 1 else None
    return pieces


def simplify(line, tolerance):
    """Douglas-Peucker."""
    keep, stack = {0, len(line) - 1}, [(0, len(line) - 1)]
    while stack:
        i, j = stack.pop()
        (ax, ay), (bx, by) = line[i], line[j]
        dx, dy = bx - ax, by - ay
        norm = dx * dx + dy * dy
        worst, at = tolerance, None
        for k in range(i + 1, j):
            px, py = line[k][0] - ax, line[k][1] - ay
            t = min(1, max(0, (px * dx + py * dy) / norm)) if norm else 0
            d = math.hypot(px - t * dx, py - t * dy)
            if d > worst:
                worst, at = d, k
        if at is not None:
            keep.add(at)
            stack += [(i, at), (at, j)]
    return [line[k] for k in sorted(keep)]


def area(ring):
    return sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(ring, ring[1:] + ring[:1])) / 2


def spans(rings, w, h):
    """Rows and pixel ranges covered by a polygon, on a 1 m raster whose row 0 is the north edge."""
    ys = [p[1] for p in rings[0]]
    for row in range(max(0, int(h - max(ys))), min(h, int(h - min(ys)) + 1)):
        y = h - row - 0.5
        xs = sorted(
            a[0] + (y - a[1]) * (b[0] - a[0]) / (b[1] - a[1])
            for ring in rings for a, b in zip(ring, ring[1:] + ring[:1]) if (a[1] > y) != (b[1] > y))
        for left, right in zip(xs[::2], xs[1::2]):
            yield row, max(0, round(left)), min(w, round(right))


# --- the tile, in metres, origin at the south-west corner, x east, y north --------------------


def build(x0, y0, w, h=KM):
    tag = f"{x0}_{y0}_{w}"
    started, waited = time.time(), waiting
    z, spent = grid("ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES", x0, y0, w, h, 5, 2.5, f"relief-{tag}.bil")
    assert min(z) > -50, f"relief: no data in {tag}"
    tile = {"origin": (x0, y0), "size": (w, h), "relief": z, "trees": []}
    for layer in WFS:
        found, s = features(layer, x0, y0, w, h, f"{layer}-{tag}")
        spent += s
        tile[layer] = objects(layer, found, x0, y0, w, h)
    canopy, s = grid("IGNF_LIDAR-HD_MNH_ELEVATION.ELEVATIONGRIDCOVERAGE.LAMB93", x0, y0, w, h, 1, 0, f"mnh-{tag}.bil")
    spent += s
    tile["lidar"] = sum(v > -100 for v in canopy) / len(canopy)
    plant(tile, canopy, w, h)
    tile["network_s"], tile["compute_s"] = spent, time.time() - started - (waiting - waited)
    return tile


def objects(layer, found, x0, y0, w, h):
    out = []
    for f in sorted(found, key=lambda f: f["id"]):  # stable order: same place, same tile
        p, g = f["properties"], f["geometry"]
        if (p.get("position_par_rapport_au_sol") or "0").startswith("-"):
            continue  # underground: nobody can see it
        if layer == "woods" and p["nature"] == "Haie":
            continue  # the hedge layer already holds it as a line
        parts = g["coordinates"] if g["type"].startswith("Multi") else [g["coordinates"]]
        attrs = {
            "buildings": lambda: (f"{p['nature']}/{p['usage_1']}", p["hauteur"] or 0),
            "water_lines": lambda: (p["nature"], p["persistance"], p["classe_de_largeur"] or "",
                                    {"Sens direct": "forward", "Sens inverse": "forward", "Double sens": "both"}
                                    .get(p["sens_de_l_ecoulement"], "unknown")),
            "water_areas": lambda: (p["nature"], p["persistance"]),
            "crops": lambda: (p["code_cultu"] + ("/" + p["precision"] if p["precision"] else ""),),
            "woods": lambda: (p["nature"], 0, 0), "hedges": lambda: (0, 0),
            "roads": lambda: (p["nature"], p["largeur_de_chaussee"] or 0, p["position_par_rapport_au_sol"] or "0"),
        }[layer]()
        for part in parts:
            if layer in CLOSED:
                rings = [[(c[0] - x0, c[1] - y0) for c in ring[:-1]] for ring in part]
                if layer == "buildings":
                    # never cut: a building belongs to the tile that holds its middle
                    mx, my = (statistics.fmean(c[i] for c in rings[0]) for i in (0, 1))
                    if not (0 <= mx < w and 0 <= my < h):
                        continue
                else:
                    rings = [r for r in (clip_ring(r, w, h) for r in rings) if len(r) > 2 and abs(area(r)) > 1]
                if rings:
                    out.append((attrs, rings))
            else:
                line = [(c[0] - x0, c[1] - y0) for c in part]
                if p.get("sens_de_l_ecoulement") == "Sens inverse":
                    line.reverse()  # points always run downstream
                out += [(attrs, [piece]) for piece in clip_line(line, w, h)]
    return out


def plant(tile, canopy, w, h):
    """Tree tops from the canopy height model: counted per wood and hedge, listed one by one elsewhere."""
    built, owner = bytearray(w * h), array("i", [-1]) * (w * h)
    for _, rings in tile["buildings"]:
        for row, left, right in spans(rings, w, h):
            for r in range(max(0, row - 2), min(h, row + 3)):
                a, b = max(0, left - 2), min(w, right + 2)
                built[r * w + a:r * w + b] = b"\1" * (b - a)
    woods = tile["woods"]
    for i, (_, rings) in enumerate(woods):
        for row, left, right in spans(rings, w, h):
            for x in range(left, right):
                owner[row * w + x] = i
    hedges = []
    for attrs, (line,) in tile["hedges"]:
        points = [(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n)
                  for a, b in zip(line, line[1:]) for n in [max(1, int(math.dist(a, b)))] for k in range(n)]
        cells = [(int(h - y - 1e-9), int(min(x, w - 1))) for x, y in points]
        if sum(0 <= owner[r * w + c] < len(woods) for r, c in cells) > len(cells) / 2:
            continue  # hedge lost inside a wood
        for r, c in cells:
            for rr in range(max(0, r - 4), min(h, r + 5)):
                for cc in range(max(0, c - 4), min(w, c + 5)):
                    if owner[rr * w + cc] < 0:
                        owner[rr * w + cc] = len(woods) + len(hedges)
        hedges.append((attrs, [line]))
    # shortcut: fixed 7 x 7 m window, wide crowns count twice and dense stands are undercounted;
    # upgrade to a height-dependent window when the real factory is built.
    tops = {}
    for r in range(3, h - 3):
        row = r * w
        for c in range(3, w - 3):
            v = canopy[row + c]
            if v < TREE_MIN or v > 60 or built[row + c]:
                continue
            if all(v >= max(canopy[row + k * w + c - 3:row + k * w + c + 4]) for k in (0, 1, -1, 2, -2, 3, -3)):
                tops.setdefault(owner[row + c], []).append((c + 0.5, h - r - 0.5, v))
    tile["trees"] = sorted(tops.get(-1, []))
    tile["all_trees"] = sum(map(len, tops.values()))

    def measured(i):
        found = tops.get(i, [])
        return (statistics.median(t[2] for t in found) if found else 0, len(found))
    tile["woods"] = [((a[0], *measured(i)), r) for i, (a, r) in enumerate(woods)]
    tile["hedges"] = [(measured(len(woods) + i), r) for i, (_, r) in enumerate(hedges)]


# --- the forms ------------------------------------------------------------------------------


def coarser(tile, step):
    w, h = tile["size"]
    cols, k = w // 5 + 1, step // 5
    return [[tile["relief"][r * cols + c] for c in range(0, cols, k)] for r in range(0, h // 5 + 1, k)]


def relief_error(tile, step):
    """Bilinear reading of the coarser grid against the 5 m grid: mean, 95th percentile and worst, in metres."""
    coarse, k = coarser(tile, step), step // 5
    cols, rows = tile["size"][0] // 5 + 1, tile["size"][1] // 5 + 1
    errors = []
    for r in range(rows):
        i = min(r // k, len(coarse) - 2)
        v = r / k - i
        for c in range(cols):
            j = min(c // k, len(coarse[0]) - 2)
            u = c / k - j
            z = ((coarse[i][j] * (1 - u) + coarse[i][j + 1] * u) * (1 - v)
                 + (coarse[i + 1][j] * (1 - u) + coarse[i + 1][j + 1] * u) * v)
            errors.append(abs(z - tile["relief"][r * cols + c]))
    errors.sort()
    return statistics.fmean(errors), errors[int(len(errors) * 0.95)], errors[-1]


def readable(tile, step):
    """Form a: named fields, metres with two decimals, nothing simplified."""
    r2 = lambda v: round(v, 2) if isinstance(v, float) else v
    doc = {"format": "hyperbzz-tile-readable/0", "crs": "EPSG:2154", "origin": tile["origin"], "size": tile["size"],
           "sources": SOURCES, "relief": {"step": step, "rows_from": "north", "z": [[r2(v) for v in row] for row in coarser(tile, step)]}}
    for layer, names in ATTRS.items():
        doc[layer] = [dict(zip(names, map(r2, attrs))) | {"points": [[[r2(x), r2(y)] for x, y in ring] for ring in rings]}
                      for attrs, rings in tile[layer]]
    doc["trees"] = [{"x": r2(x), "y": r2(y), "height": r2(z)} for x, y, z in tile["trees"]]
    return doc


def quantized(tile, step, xy):
    """Form b: integers. Every point is stored as the difference with the previous one."""
    grid_ = [[round(v / Z_STEP) for v in row] for row in coarser(tile, step)]
    base = min(map(min, grid_))
    z = []
    for r, row in enumerate(grid_):
        for c, v in enumerate(row):
            left = row[c - 1] if c else base
            up = grid_[r - 1][c] if r else base
            corner = grid_[r - 1][c - 1] if r and c else base
            z.append(v - left - up + corner)
    doc = {"format": "hyperbzz-tile/0", "crs": "EPSG:2154", "origin": tile["origin"], "size": tile["size"],
           "xy_step": xy, "height_step": HEIGHT_STEP, "sources": SOURCES,
           "relief": {"step": step, "z_step": Z_STEP, "base": base, "cols": len(grid_[0]), "z": z}, "tables": {}}
    for layer, names in ATTRS.items():
        table, out = [], []
        for attrs, rings in tile[layer]:
            coded = []
            for name, v in zip(names, attrs):
                if isinstance(v, str):
                    if v not in table:
                        table.append(v)
                    v = table.index(v)
                elif name not in COUNTS:
                    v = round(v / HEIGHT_STEP)
                coded.append(v)
            flats = []
            for ring in rings:
                line = simplify(ring + ring[:1], xy / 2)[:-1] if layer in CLOSED else simplify(ring, xy / 2)
                points = [(round(x / xy), round(y / xy)) for x, y in line]
                points = [p for p, q in zip(points, [None] + points) if p != q]
                if len(points) < (3 if layer in CLOSED else 2):
                    continue  # smaller than one step
                flats.append([v for p, q in zip(points, [(0, 0)] + points) for v in (p[0] - q[0], p[1] - q[1])])
            if flats:
                out.append([*coded, flats])
        doc["tables"][layer] = table
        doc[layer] = out
    trees = [(round(x / xy), round(y / xy), round(v / HEIGHT_STEP)) for x, y, v in tile["trees"]]
    doc["trees"] = [v for p, q in zip(trees, [(0, 0, 0)] + trees) for v in (p[0] - q[0], p[1] - q[1], p[2])]
    return doc


def dumps(doc):
    return json.dumps(doc, ensure_ascii=False, separators=(",", ":")).encode()


def one_per_line(doc):
    """Same JSON, one object per line: a hand edit is a one-line diff in git."""
    parts = []
    for key, value in doc.items():
        if key in ATTRS and value:
            text = "[\n" + ",\n".join(dumps(o).decode() for o in value) + "\n]"
        else:
            text = dumps(value).decode()
        parts.append(json.dumps(key) + ":" + text)
    return ("{" + ",\n".join(parts) + "}\n").encode()


def flatten(doc):
    out = [len(doc["relief"]["z"]), *doc["relief"]["z"]]
    for layer in ATTRS:
        out.append(len(doc[layer]))
        for *attrs, rings in doc[layer]:
            out += [*attrs, len(rings)]
            for ring in rings:
                out += [len(ring) // 2, *ring]
    return out + [len(doc["trees"]), *doc["trees"]]


def pack(doc, varint):
    """Forms c (16-bit integers) and d (variable-length integers): JSON header, then form b's integers."""
    head = {k: v for k, v in doc.items() if k not in ATTRS and k != "trees"}
    head["relief"] = {k: v for k, v in doc["relief"].items() if k != "z"}
    head = dumps(head)
    ints = flatten(doc)
    if varint:
        body = bytearray()
        for v in ints:
            v = v * 2 if v >= 0 else -v * 2 - 1
            while v > 127:
                body.append(v & 127 | 128)
                v >>= 7
            body.append(v)
    else:
        # counts may pass 32767 (relief at 5 m): escape them as -32768 then a 32-bit value
        body = b"".join(struct.pack("<h", v) if -32768 < v < 32768 else struct.pack("<hi", -32768, v) for v in ints)
    return struct.pack("<4sBI", b"HBZT", varint, len(head)) + head + bytes(body)


def unpack(data):
    magic, varint, size = struct.unpack_from("<4sBI", data)
    assert magic == b"HBZT"
    doc, at = json.loads(data[9:9 + size]), 9 + size

    def ints(at):
        while at < len(data):
            if varint:
                v = shift = 0
                while True:
                    v |= (data[at] & 127) << shift
                    shift += 7
                    at += 1
                    if data[at - 1] < 128:
                        break
                yield v >> 1 if v % 2 == 0 else -(v >> 1) - 1
            else:
                v = struct.unpack_from("<h", data, at)[0]
                at += 2
                if v == -32768:
                    v = struct.unpack_from("<i", data, at)[0]
                    at += 4
                yield v
    stream = ints(at)
    take = lambda n: [next(stream) for _ in range(n)]
    doc["relief"]["z"] = take(next(stream))
    for layer, names in ATTRS.items():
        doc[layer] = [[*take(len(names)), [take(2 * next(stream)) for _ in range(next(stream))]] for _ in range(next(stream))]
    doc["trees"] = take(next(stream))
    assert next(stream, None) is None
    return doc


def decode(doc):
    """Form b back to metres: {layer: [(attrs, rings)]}, relief rows and trees."""
    xy, table = doc["xy_step"], doc["tables"]
    out = {}
    for layer, names in ATTRS.items():
        out[layer] = []
        texts = table[layer]
        for *attrs, rings in doc[layer]:
            named = {}
            for name, v in zip(names, attrs):
                text = name not in COUNTS and name not in ("height", "width")
                named[name] = texts[v] if text else v if name in COUNTS else v * HEIGHT_STEP
            points = []
            for ring in rings:
                x = y = 0
                points.append([])
                for i in range(0, len(ring), 2):
                    x, y = x + ring[i], y + ring[i + 1]
                    points[-1].append((x * xy, y * xy))
            out[layer].append((named, points))
    cols, base = doc["relief"]["cols"], doc["relief"]["base"]
    rows, up = [], [base] * cols
    for i in range(0, len(doc["relief"]["z"]), cols):
        run, row = 0, []
        for c, d in enumerate(doc["relief"]["z"][i:i + cols]):
            run += d
            row.append(up[c] + run)
        rows.append([v * Z_STEP for v in row])
        up = row
    out["relief"], out["trees"], x, y = rows, [], 0, 0
    for i in range(0, len(doc["trees"]), 3):
        dx, dy, v = doc["trees"][i:i + 3]
        x, y = x + dx, y + dy
        out["trees"].append((x * xy, y * xy, v * HEIGHT_STEP))
    return out


# --- self-check -----------------------------------------------------------------------------


def check(tile, doc, expected):
    w, h = tile["size"]
    for varint in (0, 1):
        assert dumps(unpack(pack(doc, varint))) == dumps(doc), "binary and JSON differ"
    assert json.loads(one_per_line(doc)) == json.loads(dumps(doc))
    back = decode(doc)
    source = coarser(tile, doc["relief"]["step"])
    assert all(abs(a - b) <= Z_STEP / 2 + 1e-6 for r, s in zip(back["relief"], source, strict=True) for a, b in zip(r, s, strict=True))
    for layer in ATTRS:
        assert back[layer] or layer not in expected, f"{layer} is empty"
        assert len(back[layer]) >= 0.95 * len(tile[layer]), f"{layer}: too many objects lost by rounding"
        margin = 100 if layer == "buildings" else 0  # buildings are never cut
        for _, rings in back[layer]:
            assert all(-margin <= x <= w + margin and -margin <= y <= h + margin for ring in rings for x, y in ring), layer
    assert len(back["trees"]) == len(tile["trees"])
    assert all(0 <= x <= w and 0 <= y <= h and TREE_MIN - 0.5 <= v <= 60 for x, y, v in back["trees"])
    # areas survive rounding
    for layer in ("crops", "buildings"):
        before, after = (sum(abs(area(r[0])) for _, r in t[layer]) for t in (tile, back))
        assert abs(before - after) <= 0.05 * before + 1, f"{layer}: area {before:.0f} -> {after:.0f}"
    return back


# --- weights --------------------------------------------------------------------------------


def brotli(blobs):
    """Brotli sizes, quality 11. Python has no brotli, node has."""
    script = """const z=require('zlib');const l=JSON.parse(require('fs').readFileSync(0));
    console.log(JSON.stringify(l.map(b=>z.brotliCompressSync(Buffer.from(b,'base64')).length)))"""
    given = json.dumps([base64.b64encode(b).decode() for b in blobs]).encode()
    return json.loads(subprocess.run(["node", "-e", script], input=given, capture_output=True, check=True).stdout)


def weigh(blobs):
    return [(len(b), len(gzip.compress(b, 9, mtime=0)), br) for b, br in zip(blobs, brotli(blobs))]


def by_layer(doc):
    """Brotli weight of each layer alone. The sum is a little above the whole tile."""
    layers = {"relief": doc["relief"], "buildings": doc["buildings"], "water": [doc["water_lines"], doc["water_areas"]],
              "crops": doc["crops"], "woods+hedges": [doc["woods"], doc["hedges"]], "trees": doc["trees"], "roads": doc["roads"]}
    return dict(zip(layers, brotli([dumps(v) for v in layers.values()])))


def table(head, rows):
    print("\n| " + " | ".join(head) + " |\n|" + "---|" * len(head))
    for row in rows:
        print("| " + " | ".join(str(v) for v in row) + " |")


# --- control picture ------------------------------------------------------------------------


def picture(doc, path):
    """Top view read back from the finished tile. Its colours live here, never in the tile."""
    t = decode(doc)
    w, h = doc["size"]
    z, step = t["relief"], doc["relief"]["step"]
    low, high = min(map(min, z)), max(map(max, z))
    lines = []
    for r, row in enumerate(z):
        line = bytearray(b"\0")
        for c, v in enumerate(row):
            east = row[min(c + 1, len(row) - 1)] - row[max(c - 1, 0)]
            north = z[max(r - 1, 0)][c] - z[min(r + 1, len(z) - 1)][c]
            shade = 1 + max(-0.35, min(0.35, (east - north) / (2 * step) * 1.2))
            k = (v - low) / (high - low)
            line += bytes(max(0, min(255, int((a + (b - a) * k) * shade))) for a, b in ((150, 235), (175, 222), (140, 195)))
        lines.append(bytes(line))
    chunk = lambda kind, d: struct.pack(">I", len(d)) + kind + d + struct.pack(">I", zlib.crc32(kind + d))
    png = (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", len(z[0]), len(z), 8, 2, 0, 0, 0))
           + chunk(b"IDAT", zlib.compress(b"".join(lines), 9)) + chunk(b"IEND", b""))
    d = lambda rings, end: "".join("M" + "L".join(f"{x:g},{h - y:g}" for x, y in ring) + end for ring in rings)
    svg = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h + 95}" width="{w * 0.75:g}" height="{(h + 95) * 0.75:g}" font-family="sans-serif" font-size="19">'
           '<defs><marker id="a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="16" markerHeight="16" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0L10,5L0,10Z" fill="#0b4fa8"/></marker>'
           f'<clipPath id="c"><rect width="{w}" height="{h}"/></clipPath></defs><rect width="100%" height="100%" fill="#fff"/><g clip-path="url(#c)">'
           f'<image x="{-step / 2}" y="{-step / 2}" width="{w + step}" height="{h + step}" preserveAspectRatio="none" href="data:image/png;base64,{base64.b64encode(png).decode()}"/>']
    for a, rings in t["crops"]:
        lavender = a["code"].startswith("LAV")
        svg.append(f'<path d="{d(rings, "Z")}" fill-rule="evenodd" fill="{"#8a5cd6" if lavender else "#e8d27a"}" fill-opacity="{0.75 if lavender else 0.3}" stroke="#8d7a3a" stroke-width="1"/>')
    for a, rings in t["woods"]:
        svg.append(f'<path d="{d(rings, "Z")}" fill-rule="evenodd" fill="{"#a3ad3f" if a["kind"] == "Verger" else "#2f7d3b"}" fill-opacity=".6"/>')
    for _, rings in t["hedges"]:
        svg.append(f'<path d="{d(rings, "")}" fill="none" stroke="#1f5c2a" stroke-width="5"/>')
    for a, rings in t["roads"]:
        svg.append(f'<path d="{d(rings, "")}" fill="none" stroke="{"#fff" if a["width"] else "#9b7b55"}" stroke-width="{max(a["width"], 2):g}"/>')
    svg += [f'<circle cx="{x:g}" cy="{h - y:g}" r="2.2" fill="#174d20"/>' for x, y, _ in t["trees"]]
    for _, rings in t["water_areas"]:
        svg.append(f'<path d="{d(rings, "Z")}" fill="#2f7fe0"/>')
    for a, rings in t["water_lines"]:
        dash = "" if a["persistence"] == "Permanent" else ' stroke-dasharray="14 7"'
        svg.append(f'<path d="{d(rings, "")}" fill="none" stroke="#1769d1" stroke-width="5"{dash} marker-end="url(#a)"/>')
    for _, rings in t["buildings"]:
        svg.append(f'<path d="{d(rings, "Z")}" fill-rule="evenodd" fill="#b3362b"/>')
    captions = [f"Nord en haut, 1 km × {w // 1000} km. Violet : lavande. Jaune : autres cultures. Vert : bois et haies. Olive : vergers. Points : arbres isolés. Rouge : bâti.",
                "Bleu : eau, en pointillé si intermittente, la flèche montre l'aval. Blanc : routes. Brun : chemins. Teinte et ombre du fond : relief.",
                "Données transformées : IGN (BD TOPO®, RGE ALTI®, MNH LiDAR HD) et RPG (ASP, IGN), Licence Ouverte 2.0. Sans caution de l'IGN ni de l'ASP."]
    svg += ["</g>"] + [f'<text x="10" y="{h + 28 + 26 * i}">{text}</text>' for i, text in enumerate(captions)] + ["</svg>"]
    path.write_text("\n".join(svg))


# --- runs -----------------------------------------------------------------------------------


def reference():
    forms, shares, relief = [], [], []
    expected = ATTRS.keys() - {"water_areas"}  # no pond or wide river in this square kilometre
    for width in (1000, 2000, 4000):
        tile = build(CENTER[0] - width // 2, CENTER[1] - KM // 2, width)
        doc = quantized(tile, 10, 0.5)
        check(tile, quantized(tile, 5, 0.5), expected)
        check(tile, quantized(tile, 25, 1), expected)
        check(tile, doc, expected)
        whole = quantized(tile, 10, 1)
        names = ["a. JSON lisible, cm", "b. JSON quantifié, 0,5 m", "b. JSON quantifié, 1 m", "c. Binaire 16 bits, 0,5 m", "d. Binaire varint, 0,5 m"]
        blobs = [dumps(readable(tile, 10)), dumps(doc), dumps(whole), pack(doc, 0), pack(doc, 1)]
        for name, sizes in zip(names, weigh(blobs)):
            forms.append((name, f"{width // 1000} km", *sizes))
        shares.append((f"{width // 1000} km", *by_layer(doc).values()))
        for step in (5, 10, 25):
            q = quantized(tile, step, 0.5)["relief"]
            only = {**quantized(tile, step, 0.5), **{k: [] for k in ATTRS}, "trees": []}
            absolute = array("h", [round(v / Z_STEP) for row in coarser(tile, step) for v in row]).tobytes()
            j, b, raw = weigh([dumps(q), pack(only, 1), absolute])
            relief.append((f"{width // 1000} km", f"{step} m", len(q["z"]), *(f"{e:.2f}" for e in relief_error(tile, step)), raw[0], raw[2], j[2], b[2]))
        lav = sum(abs(area(r[0])) for a, r in tile["crops"] if a[0].startswith("LAV")) / 1e4
        print(f"{width} m: " + ", ".join(f"{k} {len(tile[k])}" for k in (*ATTRS, "trees")) + f", all trees {tile['all_trees']}, lavender {lav:.1f} ha, "
              f"relief {min(tile['relief']):.0f}-{max(tile['relief']):.0f} m, network {tile['network_s']:.1f} s, compute {tile['compute_s']:.1f} s")
        if width == 2000:
            (HERE / "troncon-valensole.json").write_bytes(one_per_line(doc))
            picture(doc, RAW / "controle.svg")
    table(["Forme", "Bande", "Brut", "gzip", "brotli"], forms)
    table(["Bande", "Relief", "Bâti", "Eau", "Cultures", "Bois et haies", "Arbres isolés", "Routes"], shares)
    table(["Bande", "Pas", "Points", "Moyenne", "95 %", "Max", "int16 brut", "int16 brotli", "JSON brotli", "varint brotli"], relief)


def lambert93(lon, lat):
    e, n, c, xs, ys = 0.08181919112, 0.7256077650, 11754255.426, 700000, 12655612.050
    s = math.sin(math.radians(lat))
    iso = math.atanh(s) - e * math.atanh(e * s)
    r, g = c * math.exp(-n * iso), n * math.radians(lon - 3)
    return xs + r * math.sin(g), ys - r * math.cos(g)


def line():
    paris, lyon, valensole = lambert93(2.3522, 48.8566), lambert93(4.8320, 45.7578), lambert93(5.98, 43.84)
    assert math.dist(valensole, (939628, 6309077)) < 5  # E2, section 9
    rows, done = [], 0.0
    for name, a, b in (("Paris-Lyon", paris, lyon), ("Lyon-Valensole", lyon, valensole)):
        length = math.dist(a, b) / 1000
        ux, uy = (b[0] - a[0]) / length / 1000, (b[1] - a[1]) / length / 1000
        # squares of the national 1 km grid touched by a 2 km wide band, per kilometre flown
        near = {(int((a[0] + ux * s - uy * o) // 1000), int((a[1] + uy * s + ux * o) // 1000))
                for s in range(0, int(length) * 1000, 100) for o in range(-1000, 1001, 100)}
        got = []
        for km in range(10, int(length), 20):
            x, y = (round((a[i] + (b[i] - a[i]) * km / length) / 1000) * 1000 for i in (0, 1))
            tile = build(x - 1000, y - 500, 2000)
            doc = quantized(tile, 10, 0.5)
            check(tile, doc, ())
            js, bi, bare = weigh([dumps(doc), pack(doc, 1), dumps({**doc, "trees": []})])
            shares = by_layer(doc)
            got.append(js)
            rows.append((round(done + km), len(tile["buildings"]), tile["all_trees"], len(tile["trees"]), f"{tile['lidar']:.0%}",
                         *js, bi[2], bare[2], *shares.values(), f"{relief_error(tile, 10)[2]:.1f}", f"{tile['network_s']:.0f}+{tile['compute_s']:.0f}"))
            print(rows[-1], flush=True)
        done += length
        br = [g[2] for g in got]
        print(f"{name}: {length:.0f} km, {len(near) / length:.2f} squares/km, brotli mean {statistics.fmean(br) / 1e3:.1f} KB/km, "
              f"median {statistics.median(br) / 1e3:.1f}, stdev {statistics.stdev(br) / 1e3:.1f}, range {min(br) / 1e3:.1f}-{max(br) / 1e3:.1f}; total {statistics.fmean(br) * length / 1e6:.1f} MB brotli, "
              f"{statistics.fmean(g[1] for g in got) * length / 1e6:.1f} MB gzip, {statistics.fmean(g[0] for g in got) * length / 1e6:.1f} MB raw")
    table(["km", "Bâtiments", "Arbres", "dont isolés", "LiDAR", "Brut", "gzip", "brotli", "varint brotli", "sans arbres", "relief", "bâti", "eau", "cultures", "bois", "arbres", "routes", "err max 10 m", "s"], rows)


if __name__ == "__main__":
    RAW.mkdir(exist_ok=True)
    line() if "--line" in sys.argv else reference()
