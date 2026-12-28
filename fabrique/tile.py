"""A tile: one square kilometre, what is there and where. It never says how to draw it.

Format hyperbzz-tile/1, integers only, every point stored as the difference with the previous one:
- origin and size in Lambert-93 metres; a tile is named after its south-west corner, in kilometres;
- relief: heights from the north-west corner, row by row, value = difference + left + above - diagonal;
- one list per layer: [attributes (see ATTRS)..., rings]. Texts are indexes in `tables`. A height or a width of 0 is unknown;
- crops carry `axis`, the direction of their rows: degrees from Lambert-93 east towards north, from 0 to 180;
- trees: x, y, height, for each tree out of the woods and hedges.
"""
import base64, json, math, re, statistics, struct, zlib
from array import array

from fabrique.geometry import area, clip_line, clip_ring, inside, long_axis, meet, outlines, simplify, spans
from fabrique.ign import features, get
from fabrique.line import KM, LIDAR, SURFACE, canopy, ground_tile, sea_tile, within

FORMAT = "hyperbzz-tile/1"
TREE_MIN = 3.0  # metres: below, the canopy model is mostly crops, vines and noise
RIM = 3  # metres of canopy read around the tile, to tell a tree top from the side of a crown standing next door
CLIFF = 5.0  # metres: a worse relief error at 10 m calls for the 5 m step
SEA_KIND, HARBOUR = "Mer", "Retenue-bassin portuaire"  # the first one is ours: the BD TOPO has no surface for the sea. The second one is a nature of the BD TOPO
# The outline of the sea, choices of the agent, in metres, measured on squares of Dieppe, Le Havre, Nice, La Rochelle and Bastia:
FOOT = 1.0  # how far it goes from the last point in the sea to the next one, on land
WALL = 1.0  # from that height of the next point on, a quay or a cliff: the outline follows its foot, or the water would climb it, up to 4 m high
STAIRS = 4.0  # elsewhere, how far it may be simplified: the steps of a straight coast on a 5 m grid are 3.7 deep at most
SEAM = 1.0  # how far it goes into a water of the BD TOPO, for no ground to show between the two
SPECK = 100  # square metres: a smaller sea is noise of the relief along a quay. A rock stays, however small
QUAY = 1.0  # beside the sea, a worse relief error at 10 m calls for the 5 m step: the game lays the water on the relief, and would draw it up the quay
XY_STEP = 0.5
HEIGHT_STEP = 0.5  # for object heights and widths
Z_STEP = 0.1
# shortcut: written by hand, one edition for the whole country, because the objects come without theirs; change them, here and in
# referentiel/SOURCES.md, before building tiles once IGN has published new ones (BD TOPO every quarter, RPG every year)
BD_TOPO, RPG = "BD TOPO, IGN, 2026-09-15", "RPG 2025, ASP et IGN, 2026-09-29"
UNDATED = "édition non datée par le service"
MNH, MNS = "MNH LiDAR HD, IGN, ", f"MNS corrélé, IGN, {UNDATED}"  # what a tile cites for its canopy, and make.py reads back
WFS = {
    "buildings": "BDTOPO_V3:batiment", "water_lines": "BDTOPO_V3:troncon_hydrographique",
    "water_areas": "BDTOPO_V3:surface_hydrographique", "crops": "RPG.LATEST:parcelles_graphiques",
    "woods": "BDTOPO_V3:zone_de_vegetation", "hedges": "BDTOPO_V3:haie", "roads": "BDTOPO_V3:troncon_de_route",
}
CLOSED = {"buildings", "water_areas", "crops", "woods"}
ATTRS = {
    "buildings": ("kind", "height"), "water_lines": ("kind", "persistence", "width_class", "flow"),
    "water_areas": ("kind", "persistence"), "crops": ("code", "axis"), "woods": ("kind", "height", "trees"),
    "hedges": ("height", "trees"), "roads": ("kind", "width", "level"),
}
BROKEN = (KeyError, IndexError, TypeError, ValueError)  # what reading a badly edited tile can raise
LENGTHS, PLAIN = {"height", "width"}, {"trees", "axis"}  # the other attributes are texts


def tiles_along(line, margin=KM, side=KM):
    """South-west corners, in km, of the squares less than `margin` metres from a point of the line."""
    out = set()
    for p in line:
        for x in range(int((p["x"] - margin) // side) * side, int(p["x"] + margin) + 1, side):
            for y in range(int((p["y"] - margin) // side) * side, int(p["y"] + margin) + 1, side):
                if math.hypot(max(x - p["x"], 0, p["x"] - x - side), max(y - p["y"], 0, p["y"] - y - side)) < margin:
                    out.add((x // KM, y // KM))
    return sorted(out)


# --- from IGN data to metres, origin at the south-west corner, x east, y north ----------------


def build(x, y):
    x0, y0, name = x * KM, y * KM, f"{x}_{y}"
    raw = {layer: objects(layer, features(source, within(x0, y0, KM, "geom" if layer == "crops" else "geometrie"),
                                          f"{layer}-{name}"), x0, y0) for layer, source in WFS.items()}
    high, origin = canopy(x0, y0, RIM, f"canopy-{name}.bil")
    sea = sea_tile(x0, y0)
    z = ground_tile(x0, y0)
    fine = [z[r:r + KM // 5 + 1] for r in range(0, len(z), KM // 5 + 1)]
    open_sea = open_water(sea or (), fine, [rings for _, rings in raw["water_areas"]])
    raw["water_areas"] += [((SEA_KIND, "Permanent"), rings) for rings in open_sea]
    plant(raw, high, [] if sea is None else [rings for (kind, _), rings in raw["water_areas"] if kind in (SEA_KIND, HARBOUR)])
    # never cut: a building belongs to the tile that holds its middle. Its neighbours needed its roof until here
    raw["buildings"] = [(a, rings) for a, rings in raw["buildings"]
                        if all(0 <= statistics.fmean(p[i] for p in rings[0]) < KM for i in (0, 1))]
    step = 10 if relief_error(fine, 2) <= (QUAY if open_sea else CLIFF) else 5
    wide = KM + 2 * RIM
    told = set().union(*(origin[r * wide + RIM:r * wide + RIM + KM] for r in range(RIM, RIM + KM)))  # the rim is cited by the neighbours
    lidar = []
    if LIDAR in told:
        flown = features("IGNF_LIDAR-HD_METADONNEE:metadata", f"coordonnees_nw='{x:04}-{y + 1:04}'", f"lidar-{name}", "date_edition")
        lidar = sorted({f["properties"]["date_edition"][:10] for f in flown}) or [UNDATED]  # this list may be late on the rasters
    doc = {"format": FORMAT, "crs": "EPSG:2154", "origin": [x0, y0], "size": [KM, KM], "xy_step": XY_STEP, "height_step": HEIGHT_STEP,
           "sources": [BD_TOPO, *rge_alti(x0, y0, KM, name), *(MNH + day for day in lidar), *[MNS] * (SURFACE in told), RPG],
           "relief": relief(coarser(fine, step // 5), step, Z_STEP), **quantized(raw)}
    faithful(raw, doc)
    return doc


def rge_alti(x0, y0, side, name):
    """The edition of the relief changes from one department to the next: one source each."""
    out = []
    for f in features("ADMINEXPRESS-COG.LATEST:departement", within(x0, y0, side), f"departments-{name}", "code_insee"):
        code = f["properties"]["code_insee"]
        feed = get(f"https://data.geopf.fr/telechargement/resource/RGEALTI?zone=D{code:0>3}", f"rgealti-{code}.xml")
        out.append(f"RGE ALTI, IGN, département {code}, " + max(re.findall(r"_1M_\w+-\w+_D\w+_(\d{4}-\d\d-\d\d)<", feed.decode())))
    return sorted(out)


def attributes(layer, p, part):
    return {
        "buildings": lambda: (f"{p['nature']}/{p['usage_1']}", p["hauteur"] or 0),
        "water_lines": lambda: (p["nature"], p["persistance"], p["classe_de_largeur"] or "",
                                {"Sens direct": "forward", "Sens inverse": "forward", "Double sens": "both"}
                                .get(p["sens_de_l_ecoulement"], "unknown")),
        "water_areas": lambda: (p["nature"], p["persistance"]),
        # on the whole field, before the cut: both sides of an edge get the same rows
        "crops": lambda: (p["code_cultu"] + ("/" + p["precision"] if p["precision"] else ""), long_axis([c[:2] for c in part[0]])),
        "woods": lambda: (p["nature"], 0, 0), "hedges": lambda: (0, 0),
        "roads": lambda: (p["nature"], p["largeur_de_chaussee"] or 0, p["position_par_rapport_au_sol"] or "0"),
    }[layer]()


def objects(layer, found, x0, y0):
    out = []
    for f in sorted(found, key=lambda f: f["id"]):  # stable order: same place, same tile
        p, g = f["properties"], f["geometry"]
        if (p.get("position_par_rapport_au_sol") or "0").startswith("-"):
            continue  # underground: nobody can see it
        if layer == "woods" and p["nature"] == "Haie":
            continue  # the hedge layer already holds it as a line
        for part in g["coordinates"] if g["type"].startswith("Multi") else [g["coordinates"]]:
            attrs = attributes(layer, p, part)
            if layer in CLOSED:
                rings = [[(c[0] - x0, c[1] - y0) for c in ring[:-1]] for ring in part]
                if layer != "buildings":
                    rings = [r for r in (clip_ring(r, KM, KM) for r in rings) if len(r) > 2 and abs(area(r)) > 1]
                if rings:
                    out.append((attrs, rings))
            else:
                line = [(c[0] - x0, c[1] - y0) for c in part]
                if p.get("sens_de_l_ecoulement") == "Sens inverse":
                    line.reverse()  # points always run downstream
                out += [(attrs, [piece]) for piece in clip_line(line, KM, KM)]
    return out


def open_water(sea, relief, waters):
    """The surfaces of the sea, from its points on the 5 m `relief`: their outline, without the `waters` that the BD TOPO already tells.
    On the edge of the square it only depends on the points of that edge: two squares join."""
    n, told = KM // 5, set()
    on = lambda v: (v - (v <= 0) + (v >= KM)) / 5 + 0.5  # a water cut by the edge of the square holds the points of that edge
    for rings in waters:
        for row, left, right in spans([[(on(x), on(y)) for x, y in ring] for ring in rings], n + 1, n + 1):
            told |= {(c, n - row) for c in range(left, right)}
    edges = [(a, b) for rings in waters for ring in rings for a, b in zip(ring, ring[1:] + ring[:1])]
    out = lambda p: not (0 <= p[0] <= n and 0 <= p[1] <= n)
    high = lambda p: 0 if out(p) or p in told else relief[n - p[1]][p[0]]

    def place(wet, dry):
        """Where the outline cuts the side between two points, in metres, and whether it must stay there: on the edge of the square, on a seam, or
        at the foot of a wall."""
        p, q = [(x * 5, y * 5) for x, y in (wet, dry)]
        if out(dry):
            return p, True
        far = FOOT / max(1, high(dry))
        if dry in told:
            far = min((t * 5 + SEAM for a, b in edges if (t := meet(p, q, a, b)) is not None), default=2.5)
        return (p[0] + (q[0] - p[0]) * far / 5, p[1] + (q[1] - p[1]) * far / 5), dry in told or high(dry) > WALL

    shores = []
    for ring in outlines(set(sea) - told):
        points = []
        for (wet, dry), (after, same) in zip(ring, ring[1:] + ring[:1]):
            points.append(place(wet, dry))
            across = wet[0] + after[0] - dry[0], wet[1] + after[1] - dry[1]
            # around a corner of a wall towards the north-west or the south-east, both triangles of the relief go up: the sea stops at the point across
            if dry == same and high(dry) > WALL and (across[0] - dry[0]) * (across[1] - dry[1]) < 0 and across in sea:
                points.append(((across[0] * 5, across[1] * 5), True))
        first = next((i for i, (_, kept) in enumerate(points) if kept), 0)
        run, line = [], []
        for p, kept in points[first:] + points[:first + 1]:
            run.append(p)
            if kept and len(run) > 1:
                line += simplify(run, STAIRS)[:-1]
                run = [p]
        line += simplify(run, STAIRS)[:-1]
        if len(line) > 2 and (area(line) < 0 or area(line) >= SPECK):
            shores.append(line)
    lands = [ring for ring in shores if area(ring) < 0]
    return [[ring] + [land for land in lands if inside(land[0], [ring + ring[:1]])] for ring in shores if area(ring) > 0]


def plant(raw, canopy, closed):
    """Tree tops from the canopy height model: counted per wood and hedge, listed one by one elsewhere. None in the `closed` surfaces:
    what stands on the sea or in a harbour is a boat."""
    built, owner = bytearray(KM * KM), array("i", [-1]) * (KM * KM)
    for _, rings in raw["buildings"]:
        for row, left, right in spans(rings, KM, KM):
            for r in range(max(0, row - 2), min(KM, row + 3)):
                a, b = max(0, left - 2), min(KM, right + 2)
                built[r * KM + a:r * KM + b] = b"\1" * (b - a)
    for rings in closed:
        for row, left, right in spans(rings, KM, KM):
            built[row * KM + left:row * KM + right] = b"\1" * (right - left)
    woods = raw["woods"]
    for i, (_, rings) in enumerate(woods):
        for row, left, right in spans(rings, KM, KM):
            for x in range(left, right):
                owner[row * KM + x] = i
    hedges = []
    for attrs, (line,) in raw["hedges"]:
        points = [(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n)
                  for a, b in zip(line, line[1:]) for n in [max(1, int(math.dist(a, b)))] for k in range(n)]
        cells = [(int(KM - y - 1e-9), int(min(x, KM - 1))) for x, y in points]
        if sum(0 <= owner[r * KM + c] < len(woods) for r, c in cells) > len(cells) / 2:
            continue  # hedge lost inside a wood
        for r, c in cells:
            for rr in range(max(0, r - 4), min(KM, r + 5)):
                for cc in range(max(0, c - 4), min(KM, c + 5)):
                    if owner[rr * KM + cc] < 0:
                        owner[rr * KM + cc] = len(woods) + len(hedges)
        hedges.append((attrs, [line]))
    # shortcut: fixed 7 x 7 m window, wide crowns count twice and dense stands are undercounted;
    # upgrade to a height-dependent window if the woods look wrong in the game.
    tops, wide = {}, KM + 2 * RIM
    for r in range(KM):
        row = (r + RIM) * wide + RIM
        for c in range(KM):
            v = canopy[row + c]
            if v < TREE_MIN or v > 60 or built[r * KM + c]:
                continue
            if all(v >= max(canopy[row + k * wide + c - 3:row + k * wide + c + 4]) for k in (0, 1, -1, 2, -2, 3, -3)):
                tops.setdefault(owner[r * KM + c], []).append((c + 0.5, KM - r - 0.5, v))
    raw["trees"] = sorted(tops.get(-1, []))

    def measured(i):
        found = tops.get(i, [])
        return (statistics.median(t[2] for t in found) if found else 0, len(found))
    raw["woods"] = [((a[0], *measured(i)), r) for i, (a, r) in enumerate(woods)]
    raw["hedges"] = [(measured(len(woods) + i), r) for i, (_, r) in enumerate(hedges)]


# --- the format -----------------------------------------------------------------------------


def coarser(rows, k):
    return [list(row[::k]) for row in rows[::k]]


def relief_error(rows, k):
    """Worst gap, in metres, between a grid and the same grid read from one point out of `k`.
    Read as the game does (Grid in commun/tile.ts): two triangles per cell, split from north-west to south-east."""
    coarse, worst = coarser(rows, k), 0.0
    for r, row in enumerate(rows):
        i = min(r // k, len(coarse) - 2)
        v = r / k - i
        for c, truth in enumerate(row):
            j = min(c // k, len(coarse[0]) - 2)
            u = c / k - j
            nw, ne, sw, se = *coarse[i][j:j + 2], *coarse[i + 1][j:j + 2]
            z = nw + (ne - nw) * u + (se - ne) * v if u > v else nw + (sw - nw) * v + (se - sw) * u
            worst = max(worst, abs(z - truth))
    return worst


def relief(rows, step, z_step):
    rows = [[round(v / z_step) for v in row] for row in rows]
    base = min(map(min, rows))
    z = []
    for r, row in enumerate(rows):
        for c, v in enumerate(row):
            left = row[c - 1] if c else base
            up = rows[r - 1][c] if r else base
            corner = rows[r - 1][c - 1] if r and c else base
            z.append(v - left - up + corner)
    return {"step": step, "z_step": z_step, "base": base, "cols": len(rows[0]), "z": z}


def heights(doc):
    """The relief back in metres, row by row from the north."""
    cols = doc["cols"]
    rows, up = [], [doc["base"]] * cols
    for i in range(0, len(doc["z"]), cols):
        run, row = 0, []
        for above, d in zip(up, doc["z"][i:i + cols], strict=True):
            run += d
            row.append(above + run)
        rows.append([v * doc["z_step"] for v in row])
        up = row
    return rows


def quantized(raw):
    doc = {"tables": {}}
    for layer, names in ATTRS.items():
        table, out = [], []
        for attrs, rings in raw[layer]:
            coded = []
            for name, v in zip(names, attrs):
                if name in LENGTHS:
                    v = round(v / HEIGHT_STEP)
                elif name not in PLAIN:
                    if v not in table:
                        table.append(v)
                    v = table.index(v)
                coded.append(v)
            flats = []
            for ring in rings:
                line = simplify(ring + ring[:1], XY_STEP / 2)[:-1] if layer in CLOSED else simplify(ring, XY_STEP / 2)
                points = [(round(x / XY_STEP), round(y / XY_STEP)) for x, y in line]
                points = [p for p, q in zip(points, [None] + points) if p != q]
                if len(points) < (3 if layer in CLOSED else 2):
                    continue  # smaller than one step
                flats.append([v for p, q in zip(points, [(0, 0)] + points) for v in (p[0] - q[0], p[1] - q[1])])
            if flats:
                out.append([*coded, flats])
        doc["tables"][layer] = table
        doc[layer] = out
    trees = [(round(x / XY_STEP), round(y / XY_STEP), round(v / HEIGHT_STEP)) for x, y, v in raw["trees"]]
    doc["trees"] = [v for p, q in zip(trees, [(0, 0, 0)] + trees) for v in (p[0] - q[0], p[1] - q[1], p[2])]
    return doc


def decode(doc):
    """Back to metres: {layer: [(attributes by name, rings)]}, relief rows and trees."""
    xy, high = doc["xy_step"], doc["height_step"]
    out = {"relief": heights(doc["relief"]), "trees": []}
    for layer, names in ATTRS.items():
        texts, out[layer] = doc["tables"][layer], []
        for *attrs, rings in doc[layer]:
            named = {n: v * high if n in LENGTHS else v if n in PLAIN else texts[v] for n, v in zip(names, attrs, strict=True)}
            points = []
            for ring in rings:
                x = y = 0
                points.append([])
                for dx, dy in zip(ring[::2], ring[1::2], strict=True):
                    x, y = x + dx, y + dy
                    points[-1].append((x * xy, y * xy))
            out[layer].append((named, points))
    x = y = 0
    for dx, dy, v in zip(doc["trees"][::3], doc["trees"][1::3], doc["trees"][2::3], strict=True):
        x, y = x + dx, y + dy
        out["trees"].append((x * xy, y * xy, v * high))
    return out


def dumps(doc):
    """One object per line: a hand edit is a one-line diff in git."""
    text = lambda v: json.dumps(v, ensure_ascii=False, separators=(",", ":"))
    return "{" + ",\n".join(text(k) + ":" + ("[\n" + ",\n".join(map(text, v)) + "\n]" if k in ATTRS and v else text(v))
                            for k, v in doc.items()) + "}\n"


# --- checks ---------------------------------------------------------------------------------


def faithful(raw, doc):
    """Rounding must not lose anything: same surface or length per layer, within 5 %."""
    size = lambda layer, rings: abs(area(rings[0])) if layer in CLOSED else sum(map(math.dist, rings[0], rings[0][1:]))
    back = decode(doc)
    for layer in ATTRS:
        before, after = (sum(size(layer, rings) for _, rings in t[layer]) for t in (raw, back))
        assert abs(before - after) <= 0.05 * before + 20, f"{layer}: {before:.0f} -> {after:.0f}"
    assert len(back["trees"]) == len(raw["trees"])


def check(tile):
    """What is wrong in a finished tile, hand edits included. Empty when all is well."""
    try:
        return frame(tile, FORMAT, KM, (5, 10)) + contents(tile)
    except BROKEN as error:
        return [f"unreadable: {error!r}"]


def frame(doc, form, side, steps):
    """What is wrong in the header and the relief of a tile, near or far."""
    found, step, z = [], doc["relief"]["step"], heights(doc["relief"])
    if doc["format"] != form:
        found.append(f"format: {doc['format']}")
    if doc["size"] != [side, side] or len(doc["origin"]) != 2 or any(v % side for v in doc["origin"]):
        found.append(f"not a square of the {side // KM} km grid")
    if step not in steps or {len(z), *map(len, z)} != {side // step + 1}:
        found.append(f"relief: {len(z)} rows for a step of {step} m")
    if not all(-50 < v < 4900 for row in z for v in row):
        found.append("relief: impossible height")
    return found


def contents(tile):
    back = decode(tile)
    found = [] if tile["sources"] else ["no source"]
    for layer in ATTRS:
        margin = KM // 2 if layer == "buildings" else 0  # buildings are never cut
        for i, (named, rings) in enumerate(back[layer]):
            if not rings or any(len(r) < (3 if layer in CLOSED else 2) for r in rings):
                found.append(f"{layer} {i}: too few points")
            if not all(-margin <= v <= KM + margin for r in rings for p in r for v in p):
                found.append(f"{layer} {i}: out of the tile")
            if not 0 <= named.get("axis", 0) < 180 or min(named.get("height", 0), named.get("width", 0), named.get("trees", 0)) < 0:
                found.append(f"{layer} {i}: impossible value")
    if not all(0 <= x <= KM and 0 <= y <= KM and 0 < v <= 60 for x, y, v in back["trees"]):
        found.append("trees: out of the tile, or impossible height")
    return found


# --- control picture ------------------------------------------------------------------------


def shaded(z, step, low, high):
    """A PNG of the relief, one pixel per point."""
    lines = []
    for r, row in enumerate(z):
        line = bytearray(b"\0")
        for c, v in enumerate(row):
            east = row[min(c + 1, len(row) - 1)] - row[max(c - 1, 0)]
            north = z[max(r - 1, 0)][c] - z[min(r + 1, len(z) - 1)][c]
            shade = 1 + max(-0.35, min(0.35, (east - north) / (2 * step) * 1.2))
            k = (v - low) / (high - low or 1)
            line += bytes(max(0, min(255, int((a + (b - a) * k) * shade))) for a, b in ((150, 235), (175, 222), (140, 195)))
        lines.append(bytes(line))
    chunk = lambda kind, d: struct.pack(">I", len(d)) + kind + d + struct.pack(">I", zlib.crc32(kind + d))
    return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", len(z[0]), len(z), 8, 2, 0, 0, 0))
            + chunk(b"IDAT", zlib.compress(b"".join(lines), 9)) + chunk(b"IEND", b""))


def picture(tiles):
    """Finished tiles seen from above, over the IGN aerial photo of the same rectangle. Colours live here, never in a tile."""
    drawn = [(doc["origin"], doc["relief"]["step"], decode(doc)) for doc in tiles]
    x0, y0 = (min(o[i] for o, _, _ in drawn) for i in (0, 1))
    w, h = (max(o[i] for o, _, _ in drawn) + KM - low for i, low in ((0, x0), (1, y0)))
    z = [v for _, _, t in drawn for row in t["relief"] for v in row]
    low, high = min(z), max(z)
    zoom = math.ceil(max(w, h) / 5000)  # metres per pixel: the service stops at 5,010 pixels
    photo = get("https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&STYLES=&CRS=EPSG:2154"
                f"&BBOX={x0},{y0},{x0 + w},{y0 + h}&LAYERS=ORTHOIMAGERY.ORTHOPHOTOS&FORMAT=image/jpeg&WIDTH={w // zoom}&HEIGHT={h // zoom}", "photo.jpg")
    inline = lambda kind, data: f'href="data:image/{kind};base64,{base64.b64encode(data).decode()}"'
    d = lambda rings, end: "".join("M" + "L".join(f"{x:g},{KM - y:g}" for x, y in ring) + end for ring in rings)
    svg = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {2 * h + 420}" width="{w // 4}" height="{(2 * h + 420) // 4}" font-family="sans-serif" font-size="80">'
           f'<rect width="100%" height="100%" fill="#fff"/><clipPath id="c"><rect width="{KM}" height="{KM}"/></clipPath>']
    for (x, y), step, t in drawn:
        svg.append(f'<g transform="translate({x - x0},{h - (y - y0) - KM})"><g clip-path="url(#c)">'
                   f'<image x="{-step / 2}" y="{-step / 2}" width="{KM + step}" height="{KM + step}" preserveAspectRatio="none" {inline("png", shaded(t["relief"], step, low, high))}/>')
        for a, rings in t["crops"]:
            lavender = a["code"].startswith("LAV")
            svg.append(f'<path d="{d(rings, "Z")}" fill-rule="evenodd" fill="{"#8a5cd6" if lavender else "#e8d27a"}" fill-opacity="{0.75 if lavender else 0.3}" stroke="#8d7a3a"/>')
        for a, rings in t["woods"]:
            svg.append(f'<path d="{d(rings, "Z")}" fill-rule="evenodd" fill="{"#a3ad3f" if a["kind"] == "Verger" else "#2f7d3b"}" fill-opacity=".6"/>')
        for _, rings in t["hedges"]:
            svg.append(f'<path d="{d(rings, "")}" fill="none" stroke="#1f5c2a" stroke-width="5"/>')
        for a, rings in t["roads"]:
            svg.append(f'<path d="{d(rings, "")}" fill="none" stroke="{"#fff" if a["width"] else "#9b7b55"}" stroke-width="{max(a["width"], 2):g}"/>')
        svg += [f'<circle cx="{x:g}" cy="{KM - y:g}" r="2.2" fill="#174d20"/>' for x, y, _ in t["trees"]]
        for _, rings in t["water_areas"]:
            svg.append(f'<path d="{d(rings, "Z")}" fill-rule="evenodd" fill="#2f7fe0"/>')
        for a, rings in t["water_lines"]:
            dash = "" if a["persistence"] == "Permanent" else ' stroke-dasharray="14 7"'
            svg.append(f'<path d="{d(rings, "")}" fill="none" stroke="#1769d1" stroke-width="5"{dash}/>')
        svg.append("</g>")
        svg += [f'<path d="{d(rings, "Z")}" fill-rule="evenodd" fill="#b3362b"/>' for _, rings in t["buildings"]]
        svg.append("</g>")
    captions = ["Nord en haut. Violet : lavande. Jaune : autres cultures. Vert : bois et haies. Olive : vergers. Points : arbres isolés. Rouge : bâti.",
                "Bleu : eau, en pointillé si intermittente. Blanc : routes. Brun : chemins. Teinte et ombre du fond : relief. Dessous : photo aérienne IGN.",
                "Données transformées : IGN (BD TOPO®, RGE ALTI®, MNH LiDAR HD, MNS corrélé, BD ORTHO®) et RPG (ASP, IGN), Licence Ouverte 2.0. Sans caution de l'IGN ni de l'ASP."]
    svg += [f'<text x="20" y="{h + 100 + 110 * i}">{text}</text>' for i, text in enumerate(captions)]
    svg.append(f'<image y="{h + 420}" width="{w}" height="{h}" {inline("jpeg", photo)}/></svg>')
    return "\n".join(svg) + "\n"
