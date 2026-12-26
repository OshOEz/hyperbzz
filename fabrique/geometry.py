"""Plane geometry in metres, and the way from longitude and latitude to Lambert-93."""
import math


def lambert93(lon, lat):
    e, n, c, xs, ys = 0.08181919112, 0.7256077650, 11754255.426, 700000, 12655612.050
    s = math.sin(math.radians(lat))
    iso = math.atanh(s) - e * math.atanh(e * s)
    r, g = c * math.exp(-n * iso), n * math.radians(lon - 3)
    return xs + r * math.sin(g), ys - r * math.cos(g)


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
