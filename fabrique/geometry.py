"""Plane geometry in metres, and the way from longitude and latitude to Lambert-93."""
import math


def lambert93(lon, lat):
    e, n, c, xs, ys = 0.08181919112, 0.7256077650, 11754255.426, 700000, 12655612.050
    s = math.sin(math.radians(lat))
    iso = math.atanh(s) - e * math.atanh(e * s)
    r, g = c * math.exp(-n * iso), n * math.radians(lon - 3)
    return xs + r * math.sin(g), ys - r * math.cos(g)


def convergence(x, y):
    """Degrees from Lambert-93 north to true north: heading on the grid = true heading - this. The same as in commun/line.ts."""
    return math.degrees(math.atan2(x - 700000, 12655612.050 - y))


def clip_ring(ring, w, h):
    """Sutherland-Hodgman against the rectangle (0, 0, w, h). The ring is open: its first point is not repeated."""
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
    """Pieces of the polyline inside the rectangle (0, 0, w, h)."""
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


def meet(p, q, a, b):
    """Where segment p-q crosses segment a-b, as a share of p-q, or None."""
    side = lambda o, d, m: (d[0] - o[0]) * (m[1] - o[1]) - (d[1] - o[1]) * (m[0] - o[0])
    sa, sb, sp, sq = side(p, q, a), side(p, q, b), side(a, b, p), side(a, b, q)
    return sp / (sp - sq) if (sa < 0) != (sb < 0) and (sp < 0) != (sq < 0) else None


def inside(point, rings):
    """Even-odd rule over closed rings: holes and separate parts both work."""
    x, y = point
    odd = False
    for ring in rings:
        for a, b in zip(ring, ring[1:]):
            if (a[1] > y) != (b[1] > y) and x < a[0] + (y - a[1]) * (b[0] - a[0]) / (b[1] - a[1]):
                odd = not odd
    return odd


def area(ring):
    """Signed area of an open ring."""
    return sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(ring, ring[1:] + ring[:1])) / 2


def spans(rings, w, h):
    """Rows and pixel ranges covered by open rings, on a 1 m raster whose row 0 is the north edge."""
    ys = [p[1] for p in rings[0]]
    for row in range(max(0, int(h - max(ys))), min(h, int(h - min(ys)) + 1)):
        y = h - row - 0.5
        xs = sorted(
            a[0] + (y - a[1]) * (b[0] - a[0]) / (b[1] - a[1])
            for ring in rings for a, b in zip(ring, ring[1:] + ring[:1]) if (a[1] > y) != (b[1] > y))
        for left, right in zip(xs[::2], xs[1::2]):
            left, right = max(0, round(left)), min(w, round(right))
            if left < right:  # rings may stick out of the raster
                yield row, left, right


def outlines(wet):
    """Marching squares around the points of a set, by whole coordinates: closed rings of sides (wet point, dry point), the wet on their left."""
    after = {}
    for x, y in sorted({(x - i, y - j) for x, y in wet for i in (0, 1) for j in (0, 1)}):
        cell = [(x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1)]
        sides = [(a, b) for a, b in zip(cell, cell[1:] + cell[:1]) if (a in wet) != (b in wet)]
        if sides and sides[0][0] not in wet:
            sides = sides[1:] + sides[:1]
        for leaving, (dry, back) in zip(sides[::2], sides[1::2]):
            after[leaving] = back, dry
    rings = []
    while after:
        ring = [next(iter(after))]
        while (side := after.pop(ring[-1])) != ring[0]:
            ring.append(side)
        rings.append(ring)
    return rings


def long_axis(ring):
    """Direction of the narrowest strip that holds a closed ring, in degrees from east towards north, from 0 to 180."""
    best, width = 0.0, math.inf
    ring = simplify(ring, 0.25)  # some sources draw a straight side with thousands of tiny steps
    for a, b in zip(ring, ring[1:]):
        length = math.dist(a, b)
        if length < 1:
            continue
        ux, uy = (b[0] - a[0]) / length, (b[1] - a[1]) / length
        side = [(y - a[1]) * ux - (x - a[0]) * uy for x, y in ring]
        if max(side) - min(side) < width - 0.01:
            width, best = max(side) - min(side), math.degrees(math.atan2(uy, ux)) % 180
    return round(best, 1) % 180
