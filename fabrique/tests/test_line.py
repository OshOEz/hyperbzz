import math
import unittest
from array import array
from unittest.mock import patch

from fabrique import line as maker
from fabrique.line import flight_profile, places, resample, surface

BENT = [(4.80, 45.00, "A"), (4.81, 45.01, None), (4.83, 45.01, "B")]


def interpolate(kept, count=10):
    """Every step again, from one point kept out of ten: what the game reads."""
    return [a + (b - a) * k / count for a, b in zip(kept, kept[1:]) for k in range(count)] + kept[-1:]


def straight(length, step=100):
    """A line running east from (0, 0)."""
    return [{"s": s, "x": s, "y": 0, "lon": 0, "lat": 0, "heading": 90} for s in range(0, length + 1, step)]


def square(x0, y0, x1, y1):
    return {"type": "Polygon", "coordinates": [[[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]]}


class Resample(unittest.TestCase):
    def setUp(self):
        self.points = resample(BENT, 100)

    def test_keeps_both_ends(self):
        for point, (lon, lat, _) in ((self.points[0], BENT[0]), (self.points[-1], BENT[-1])):
            self.assertEqual((point["lon"], point["lat"]), (lon, lat))

    def test_one_point_every_100_m(self):
        gaps = [b["s"] - a["s"] for a, b in zip(self.points, self.points[1:])]
        self.assertEqual(set(gaps[:-1]), {100})
        self.assertTrue(0 < gaps[-1] <= 100)
        for a, b in zip(self.points[:5], self.points[1:5]):  # before the bend
            self.assertAlmostEqual(math.dist((a["x"], a["y"]), (b["x"], b["y"])), 100, delta=0.2)

    def test_heading_is_degrees_from_true_north(self):
        self.assertAlmostEqual(self.points[1]["heading"], math.degrees(math.atan(math.cos(math.radians(45.005)))), delta=0.3)
        self.assertAlmostEqual(self.points[-1]["heading"], 90, delta=0.3)

    def test_a_length_just_over_a_step_never_doubles_the_last_point(self):
        flat = lambda x: patch.object(maker, "lambert93", lambda lon, lat: (lon * x, lat * x))
        with flat(1e5):  # a flat Earth: 0.003 degrees are 300 m
            for length in (299.97, 300, 300.03):
                points = resample([(0, 0, "A"), (length / 1e5, 0, "B")], 100)
                self.assertEqual([p["s"] for p in points], [0, 100, 200, 300], length)
            for length, last in ((300.06, [300.1]), (300.94, [300.9]), (301, [300, 301])):
                points = resample([(0, 0, "A"), (length / 1e5, 0, "B")], 100)
                self.assertEqual([p["s"] for p in points], [0, 100, 200, *last], length)


class Raster(unittest.TestCase):
    def test_a_thin_crack_of_the_relief_is_read_between_its_neighbours(self):
        slope = [float(10 * r + c) for r in range(7) for c in range(7)]
        def broken(*holes):
            z = [-4000.0 if (r, c) in holes else slope[7 * r + c] for r in range(7) for c in range(7)]
            maker.mend(z, 7)
            return z
        one, two, three = ([(r, c) for r in range(2, 2 + n) for c in range(1, 6)] for n in (1, 2, 3))
        for holes in one, two, [(c, r) for r, c in two]:  # along a row, two rows, two columns
            for mended, true in zip(broken(*holes), slope):
                self.assertAlmostEqual(mended, true)
        self.assertEqual(min(broken(*three)), -4000)  # a hole, not a crack
        self.assertEqual(min(broken(*((0, c) for c in range(7)))), -4000)  # nothing on the other side: the next tile would not join

    def relief(self, x0, missing, asked=None):
        """ground_tile() at (x0, 0) over a plain that rises 1 m per point eastwards from x = 0, where the points `missing`, in metres, are lost."""
        def grid(layer, x, y, w, h, step, half, name):
            if asked is not None:
                asked.append(w)
            points = [(x + step * c, y + h - step * r) for r in range(h // step + 1) for c in range(w // step + 1)]
            return array("f", [-30000 if p in missing else 100 + p[0] / 5 for p in points])
        maker.levelled.cache_clear()
        self.addCleanup(maker.levelled.cache_clear)
        with patch.object(maker, "grid", grid), patch.object(maker, "drown", lambda *a: None):
            return maker.ground_tile(x0, 0)

    def test_a_crack_of_three_points_across_two_squares_is_mended_the_same_on_both(self):
        crack = {(x, y) for x in (1000, 1005, 1010) for y in range(400, 460, 5)}  # Montpellier: the first column is the edge that they share
        west, east = self.relief(0, crack), self.relief(1000, crack)
        for z, first in (west, 100), (east, 300):
            for i, v in enumerate(z):
                self.assertAlmostEqual(v, first + i % 201, 3)
        self.assertEqual([west[r * 201 + 200] for r in range(201)], [east[r * 201] for r in range(201)])

    def test_a_wider_hole_still_stops_the_building(self):
        for first in (400, 1000):  # inside the square, and from its edge
            with self.assertRaisesRegex(AssertionError, "no data"):
                self.relief(0 if first == 400 else 1000, {(first + k, y) for k in (0, 5, 10, 15) for y in range(400, 460, 5)})

    def test_a_square_without_a_wide_crack_asks_the_relief_once(self):
        asked = []
        self.relief(0, {(500, 500), (505, 500)}, asked)
        self.assertEqual(asked, [1000])

    def test_ground_is_read_between_the_points_of_the_5_m_grid(self):
        z = [1000 - 5 * r + c for r in range(201) for c in range(201)]  # first row = north: +1 m per metre north, +0.2 east
        with patch.object(maker, "ground_tile", lambda x0, y0: z if (x0, y0) == (3000, 7000) else None):
            for x, y in ((3000, 7000), (3012.5, 7001), (3999, 7998.5)):
                self.assertAlmostEqual(maker.ground_at(x, y), (y - 7000) + (x - 3000) / 5)

    def test_canopy_is_the_metre_under_the_point_and_20_m_where_the_lidar_is_empty(self):
        v = [0.0] * 1000 * 1000
        v[0], v[999 * 1000 + 2] = 7.0, -9999.0  # north-west corner; third metre of the south edge
        with patch.object(maker, "canopy_tile", lambda x0, y0: (v, None) if (x0, y0) == (3000, 7000) else None):
            self.assertEqual([maker.canopy_at(*p) for p in ((3000.5, 7999.5), (3002.5, 7000.5), (3002.5, 7000), (3003.5, 7000.5))], [7, 20, 20, 0])

    def canopy(self, lidar, surface, half=0, ground=lambda c, r: 1000 - 5 * r + 5 * c):
        """What canopy() gives over a ground that rises 1 m per metre north and 1 east, from two rasters {(column, row): height}, and the layers asked."""
        asked = []

        def grid(layer, x0, y0, w, h, step, half, name):
            asked.append(layer.split("_")[0])
            cells, rest = (lidar, 0) if "MNH" in layer else (surface, -99999)
            out = array("f", [cells.get("rest", rest)]) * (w + 2 * half) ** 2
            for (c, r), v in ((k, v) for k, v in cells.items() if k != "rest"):
                out[r * (w + 2 * half) + c] = v
            return out
        with patch.object(maker, "grid", grid), patch.object(maker, "ground_tile", lambda x0, y0: [ground(c, r) for r in range(201) for c in range(201)]):
            high, origin = maker.canopy(3000, 7000, half, "canopy-3_7.bil")
        return high, origin, len(asked)

    def test_a_full_lidar_never_asks_for_the_surface_model(self):
        high, origin, asked = self.canopy({(5, 5): 12}, {})
        self.assertEqual((high[5005], sum(high), set(origin), asked), (12, 12, {maker.LIDAR}, 1))

    def test_an_empty_lidar_is_filled_with_the_surface_model_less_the_ground(self):
        # in row 10, the ground is 994 m high in column 4 and 995 in column 5; a surface under the ground is the ground
        high, origin, asked = self.canopy({"rest": -9999}, {"rest": 2100, (4, 10): 1006, (5, 10): 994})
        self.assertEqual((high[10004], high[10005], set(origin), asked), (12, 0, {maker.SURFACE}, 2))

    def test_only_the_empty_metres_are_filled(self):
        high, origin, _ = self.canopy({(4, 10): -9999, (5, 10): -9999, (6, 10): 7}, {"rest": 1014, (5, 10): -99999})
        self.assertEqual((high[10004], high[10006], high[0]), (20, 7, 0))
        self.assertLess(high[10005], maker.NO_DATA)
        self.assertEqual(list(origin[10003:10007]), [maker.LIDAR, maker.SURFACE, maker.NOTHING, maker.LIDAR])

    def test_a_surface_far_under_the_ground_tells_nothing(self):
        # the ground is 994 m high, then 995; next to a hole, the service blends the heights with its -9999
        high, origin, _ = self.canopy({(4, 10): -9999, (5, 10): -9999}, {"rest": 0, (4, 10): 984.5, (5, 10): 984.5})
        self.assertEqual((high[10004], list(origin[10004:10006])), (0, [maker.SURFACE, maker.NOTHING]))
        self.assertLess(high[10005], maker.NO_DATA)

    def test_the_rim_of_a_tile_is_filled_over_the_same_slope(self):
        high, _, _ = self.canopy({"rest": -9999}, {"rest": 2100}, half=3)
        for corner, ground in ((0, 1000), (1005, 2005), (-1006, -5), (-1, 1000)):
            self.assertAlmostEqual(high[corner], 2100 - ground, 3)

    def test_both_empty_is_still_a_hole(self):
        high, origin, _ = self.canopy({"rest": -9999}, {})
        self.assertEqual((max(high) < maker.NO_DATA, set(origin)), (True, {maker.NOTHING}))

    def test_nothing_stands_on_the_sea_where_the_lidar_is_empty(self):
        high, origin, asked = self.canopy({"rest": -9999}, {}, half=3, ground=lambda c, r: 0)
        self.assertEqual((set(high), set(origin), asked), ({0}, {maker.SEA}, 1))  # the surface model has nothing to add
        # the sea east of 500 m: the surface model sees waves there, and the LiDAR a boat
        high, origin, asked = self.canopy({"rest": -9999, (900, 10): 6}, {"rest": 12}, ground=lambda c, r: 10 if c < 100 else 0)
        self.assertEqual((high[10100], high[10600], high[10900], asked), (2, 0, 6, 2))
        self.assertEqual((origin[10100], origin[10600], origin[10900]), (maker.SURFACE, maker.SEA, maker.LIDAR))


class Sea(unittest.TestCase):
    """Two squares side by side on a coast, 3_7 and 4_7. The land stops at x = 4500 and the relief of the IGN a little before, or after."""
    LAND, FAR = square(-9000, -9000, 4500, 19000), square(-9000, -9000, 19000, 19000)
    plain = staticmethod(lambda x, y: 30 + (x + y) / 1000)

    def ground(self, height, x0=4000, communes=(LAND,), coast=True):
        """The relief of a square, {(x, y): height}, and the layers asked besides it."""
        asked = []

        def features(layer, where, name, only=""):
            asked.append(layer.split(":")[1])
            shapes = communes if "commune" in layer else [None] * coast
            return [{"id": str(i), "properties": {}, "geometry": g} for i, g in enumerate(shapes)]
        points = [(x0 + 5 * c, 8000 - 5 * r) for r in range(201) for c in range(201)]

        def grid(layer, x, y, w, h, *_):
            return array("f", [height(x + 5 * c, y + h - 5 * r) for r in range(h // 5 + 1) for c in range(w // 5 + 1)])
        with patch.object(maker, "grid", grid), patch.object(maker, "features", features):
            z, self.sea = maker.levelled.__wrapped__(x0, 7000)
            return dict(zip(points, z)), asked

    def test_the_open_sea_is_at_0_m(self):
        z, _ = self.ground(lambda x, y: -99999, communes=[])
        self.assertEqual(set(z.values()), {0})

    def test_a_sea_that_the_ign_sends_at_0_m_is_the_sea_too(self):
        # as it does at Marseille and Toulon, without a void nor a height under 0
        z, _ = self.ground(lambda x, y: 0 if x > 4500 else self.plain(x, y))
        self.assertEqual({4000 + 5 * c for c, r in self.sea}, set(range(4505, 5001, 5)))

    def test_on_the_shore_no_blended_height_leaves_a_pit(self):
        # what the service sends from the land to the sea: true ground, the last points mixed with the void, the void; further, a harbour measured at -3 m
        edge = {4485: 21, 4490: -15, 4495: -48, 4500: -6000}
        z, _ = self.ground(lambda x, y: edge.get(x, self.plain(x, y) if x < 4485 else -3 if x > 4900 else -99999))
        for (x, y), v in z.items():
            self.assertAlmostEqual(v, self.plain(x, y) if x < 4485 else edge[x] if x == 4485 else 0, 4, (x, y))
        self.assertEqual({(4000 + 5 * c, 7000 + 5 * r) for c, r in self.sea}, {p for p, v in z.items() if v == 0})

    def test_two_squares_of_a_coast_share_their_edge(self):
        slanted = {"type": "MultiPolygon", "coordinates": [[[[3000, 7485], [4200, 7520], [4200, 19000], [-9000, 19000], [-9000, 7485], [3000, 7485]]]]}
        height = lambda x, y: self.plain(x, y) if y > 7505 else -20 if y == 7505 else -99999
        west, east = (self.ground(height, x0, [slanted])[0] for x0 in (3000, 4000))
        shared = [(4000, y) for y in range(7000, 8001, 5)]
        self.assertEqual([west[p] for p in shared], [east[p] for p in shared])
        self.assertEqual({west[4000, y] for y in range(7000, 7510, 5)}, {0})

    def test_a_hole_of_the_land_is_never_the_sea(self):
        hole = lambda x, y: -99999 if 4100 <= x <= 4120 and 7100 <= y <= 7120 else -99999 if x > 4500 else self.plain(x, y)
        for given in {}, {"communes": [self.FAR]}, {"communes": [], "coast": False}:  # on a coast, near it, and across a border far from any sea
            with self.assertRaisesRegex(AssertionError, "relief: no data in 4000_7000"):
                self.ground(hole, **given)

    def test_nothing_changes_nor_is_asked_where_no_height_is_under_the_sea(self):
        z, asked = self.ground(self.plain)
        self.assertEqual((asked, self.sea, max(abs(v - self.plain(*p)) for p, v in z.items()) < 1e-4), ([], None, True))

    def test_low_ground_stays_under_the_sea_level(self):
        for given, layers, sea in ({"coast": False}, ["limite_terre_mer"], None), ({"communes": [self.FAR]}, ["limite_terre_mer", "commune"], set()):
            z, asked = self.ground(lambda x, y: -10, **given)
            self.assertEqual((set(z.values()), asked, self.sea), ({-10}, layers, sea))


class Profile(unittest.TestCase):
    def test_profile_stays_clear_and_gentle_once_thinned(self):
        top = [100 + (85 if i > 1507 else 0) for i in range(3001)]         # an 85 m cliff, between two kept points
        z = interpolate(flight_profile(top, step=10, clear=5.5, slope=0.15, keep=10)[::10])
        self.assertGreaterEqual(min(a - b for a, b in zip(z, top)), 5.5 - 1e-6)
        self.assertLessEqual(max(abs(b - a) / 10 for a, b in zip(z, z[1:])), 0.15 + 1e-6)

    def test_surface_takes_the_highest_point_20_m_wide(self):
        tree = lambda x, y: 12 if (x, y) == (250, 9) else 30 if (x, y) == (450, 12) else 0
        with patch.object(maker, "ground_at", lambda x, y: 100), patch.object(maker, "canopy_at", lambda x, y: tree(round(x), round(y))):
            top = surface(straight(1000))
        self.assertEqual(len(top), 101)
        self.assertEqual({i for i, z in enumerate(top) if z == 112}, {24, 25})
        self.assertEqual(max(top), 112)  # the 30 m tree stands 12 m aside

    def test_what_tells_the_canopy_is_known_all_along_the_band(self):
        origin = bytearray(1000 * 1000)
        origin[maker.metre(250.5, 9.5)] = maker.SURFACE
        origin[maker.metre(450.5, 12.5)] = maker.SURFACE  # 12 m aside
        with patch.object(maker, "canopy_tile", lambda x0, y0: (None, origin)):
            found = maker.canopy_origins(straight(900))
        self.assertEqual({s for s, there in found if (maker.SURFACE, (0, 0)) in there}, {240, 250})
        self.assertEqual({key for _, there in found for told, key in there}, {(0, 0), (0, -1)})

    def test_flight_heights_hold_on_a_short_last_gap(self):
        points = straight(1000) + [{**straight(0)[0], "s": 1013, "x": 1013}]
        with patch.object(maker, "ground_at", lambda x, y: max(0, x - 500)), patch.object(maker, "canopy_at", lambda x, y: 0):
            z = maker.flight_heights(points, surface(points))
        self.assertEqual(len(z), len(points))
        for a, b, za, zb in zip(points, points[1:], z, z[1:]):
            self.assertLessEqual(abs(zb - za) / (b["s"] - a["s"]), 0.15 + 1e-6)
        self.assertGreaterEqual(z[-1], 513 + 5.5)


class Places(unittest.TestCase):
    def places(self, **layers):
        def near(line, layer, name, within=0, where=""):
            return [{"properties": p, "geometry": g} for p, g in layers.get(name, [])]
        with patch.object(maker, "near", near), patch.object(maker, "ground_at", lambda x, y: x / 10):
            return places(straight(3000))

    def test_a_commune_entered_twice_is_told_twice(self):
        town = lambda name, code: {"nom_officiel": name, "code_insee": code, "code_insee_du_departement": "26", "population": 1200}
        inner = {"type": "MultiPolygon", "coordinates": [square(1000, -500, 2000, 500)["coordinates"]]}
        ring = lambda *p: square(*p)["coordinates"][0]
        outer = {"type": "Polygon", "coordinates": [ring(-10, -900, 3010, 900), ring(1000, -500, 2000, 500)]}
        seat = {"type": "Point", "coordinates": [1700, 80]}
        found = [p for p in self.places(communes=[(town("Outer", "1"), outer), (town("Inner", "2"), inner)],
                                        seats=[({"code_insee_de_la_commune": "2"}, seat)]) if p["kind"] == "commune"]
        self.assertEqual([(p["name"], p["s"]) for p in found], [("Outer", 0), ("Inner", 1000), ("Outer", 2000)])
        self.assertEqual(found[1], {"s": 1000, "at": 1700, "kind": "commune", "name": "Inner", "department": "26", "population": 1200})

    def test_one_river_place_per_kilometre_the_widest(self):
        river = lambda x, width: ({"cpx_toponyme_de_cours_d_eau": "le Fleuve", "classe_de_largeur": width, "position_par_rapport_au_sol": "0"},
                                  {"type": "LineString", "coordinates": [[x, -50, 0], [x, 50, 0]]})
        found = self.places(rivers=[river(400, "Entre 15 et 50 m"), river(900, "Plus de 50 m"), river(2500, "Entre 15 et 50 m")])
        self.assertEqual([(p["s"], p["width"], p["name"]) for p in found if p["kind"] == "water"],
                         [(900, 50, "le Fleuve"), (2500, 15, "le Fleuve")])

    def test_two_unnamed_streams_stay_two_places(self):
        stream = lambda x: ({"cpx_toponyme_de_cours_d_eau": None, "classe_de_largeur": "Entre 15 et 50 m", "position_par_rapport_au_sol": "0"},
                            {"type": "LineString", "coordinates": [[x, -50, 0], [x, 50, 0]]})
        self.assertEqual([p["s"] for p in self.places(rivers=[stream(400), stream(900)]) if p["kind"] == "water"], [400, 900])

    def test_ponds_count_by_the_length_flown(self):
        pond = lambda a, b, nature="Retenue": ({"nature": nature, "cpx_toponyme_de_plan_d_eau": None, "position_par_rapport_au_sol": "0"}, square(a, -9, b, 9))
        found = self.places(ponds=[pond(100, 160), pond(300, 320), pond(500, 510), pond(700, 900, "Ecoulement naturel")])
        self.assertEqual([(p["s"], p["at"], p["width"]) for p in found if p["kind"] == "water"], [(100, 130, 50), (300, 310, 15)])

    def test_relief_and_buildings_are_plain_facts(self):
        building = lambda nature, height: ({"nature": nature, "hauteur": height}, square(1190, 90, 1210, 110))
        found = self.places(buildings=[building("Indifférenciée", 31.4), building("Chapelle", None)])
        self.assertEqual([(p["s"], p["at"], p["drop"]) for p in found if p["kind"] == "relief"], [(0, 1000, 100), (1000, 2000, 100), (2000, 3000, 100)])
        self.assertEqual([p for p in found if p["kind"] == "building"],
                         [{"s": 1200, "at": 1200, "kind": "building", "name": None, "height": 31.4},
                          {"s": 1200, "at": 1200, "kind": "building", "name": None, "nature": "Chapelle"}])


if __name__ == "__main__":
    unittest.main()
