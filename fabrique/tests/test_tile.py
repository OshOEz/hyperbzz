import json
import math
import tempfile
import unittest
from array import array
from pathlib import Path
from unittest.mock import patch

from fabrique import far, tile
from fabrique.geometry import area, convergence, inside, long_axis, spans
from fabrique import line, make
from fabrique.make import make_ground, make_plateau, make_relief, make_tiles, read_tiles, versions

KM = 1000
# rows at 18.4 degrees. Its west corner alone, cut at x = 941000, is a triangle that would have them at 90
SLANTED = [(941000, 6308300), (941600, 6308500), (941540, 6308680), (940940, 6308480), (941000, 6308300)]
FEED = b"<title>RGEALTI_2-0_1M_ASC_LAMB93-IGN69_D004_2024-02-02</title><title>RGEALTI_2-0_5M_ASC_LAMB93-IGN69_D004_2025-01-01</title>"
hills = lambda x, y: 500 + 20 * math.sin(x / 170) + 15 * math.cos(y / 130)
box = lambda x0, y0, x1, y1: [(x0, y0), (x1, y0), (x1, y1), (x0, y1), (x0, y0)]
polygon = lambda *rings: {"type": "MultiPolygon", "coordinates": [[list(map(list, r)) for r in rings]]}


def field(ring, code="LAV", precision="001"):
    return {"code_cultu": code, "precision": precision}, polygon(ring)


def roof(ring, height=6.0):
    return {"nature": "Indifférenciée", "usage_1": "Résidentiel", "hauteur": height}, polygon(ring)


def road(line, level="0", width=5.0):
    return ({"nature": "Route à 1 chaussée", "largeur_de_chaussee": width, "position_par_rapport_au_sol": level},
            {"type": "LineString", "coordinates": line})


def stream(line, way):
    return ({"nature": "Ecoulement naturel", "persistance": "Permanent", "classe_de_largeur": "Entre 0 et 5 m", "sens_de_l_ecoulement": way},
            {"type": "LineString", "coordinates": line})


def world(ground=hills, tops=(), told=None, sea=None, **layers):
    """Every answer of the IGN services, from shapes written here. tops: (x, y, height) in the canopy model.
    told: what tells the canopy of a metre, from its place in the tile; the LiDAR if not given. sea: whether a place is in it; None far from any coast."""
    def features(layer, where, name, only=""):
        kind = name.split("-")[0]
        found = {"departments": [({"code_insee": "04"}, None)], "lidar": [({"date_edition": "2025-04-02Z"}, None)]} | layers
        return [{"id": f"{kind}.{i}", "properties": p, "geometry": g} for i, (p, g) in enumerate(found.get(kind, []))]

    def grid(layer, x0, y0, w, h, step, half, name):
        cols, rows = (w + 2 * half) // step, (h + 2 * half) // step
        return array("f", [ground(x0 + c * step, y0 + h - r * step) for r in range(rows) for c in range(cols)])

    def canopy(x0, y0, half, name):
        wide = KM + 2 * half
        out = array("f", [0]) * (wide * wide)
        for x, y, v in tops:
            c, r = int(x - x0 + half), int(y0 + KM + half - y)
            if 0 <= c < wide and 0 <= r < wide:
                out[r * wide + c] = v
        return out, bytearray(told(c - half, KM + half - 1 - r) if told else line.LIDAR for r in range(wide) for c in range(wide))
    ground_tile = lambda x0, y0: [ground(x0 + 5 * c, y0 + KM - 5 * r) for r in range(201) for c in range(201)]
    sea_tile = lambda x0, y0: sea and {(c, r) for r in range(201) for c in range(201) if sea(x0 + 5 * c, y0 + 5 * r)}
    return patch.multiple(tile, features=features, canopy=canopy, ground_tile=ground_tile, sea_tile=sea_tile, get=lambda *a, **k: FEED), patch.object(far, "grid", grid)


def build(x=940, y=6308, **given):
    tiles, away = world(**given)
    with tiles, away:
        return tile.build(x, y)


def read(doc, layer):
    return tile.decode(doc)[layer]


def basin(ring, nature=tile.HARBOUR):
    return {"nature": nature, "persistance": "Permanent"}, polygon(ring)


def seas(doc):
    return [rings for a, rings in read(doc, "water_areas") if a == {"kind": tile.SEA_KIND, "persistence": "Permanent"}]


class Sea(unittest.TestCase):
    """The sea as a surface of water. What is in it, point by point, is told by drown(), which has its own tests."""

    def coast(self, sea, x=940, y=6308, height=0.5, **given):
        return build(x, y, sea=sea, ground=lambda x, y: 0 if sea(x, y) else height, **given)

    def test_a_square_of_open_sea_is_one_surface_with_four_corners(self):
        self.assertEqual([sorted(ring) for (ring,) in seas(self.coast(lambda x, y: True))], [[(0, 0), (0, KM), (KM, 0), (KM, KM)]])

    def test_the_sea_stops_at_the_foot_of_a_quay(self):
        (ring,), = seas(self.coast(lambda x, y: x >= 940500))
        self.assertEqual(len(ring), 4)
        self.assertTrue(495 < min(x for x, _ in ring) <= 500, ring)

    def test_a_slanted_coast_has_no_steps(self):
        (ring,), = seas(self.coast(lambda x, y: (x - 940000) + 0.7 * (y - 6308000) >= 900))
        self.assertLessEqual(len(ring), 7)
        for x, y in ring:
            if 0 < x < KM and 0 < y < KM:
                self.assertLess(abs(x + 0.7 * y - 900) / math.hypot(1, 0.7), 5)

    def test_the_water_climbs_no_wall(self):
        wavy = lambda x, y: (x - 940000) + 0.7 * (y - 6308000) + 40 * math.sin(y / 50) >= 900
        for sea in wavy, lambda x, y: not wavy(x, y), lambda x, y: math.dist((x, y), (940500, 6308500)) > 60:
            doc = self.coast(sea, height=8)
            back = tile.decode(doc)
            wet = [(x, KM - row - 0.5) for rings in seas(doc) for row, a, b in spans(rings, KM, KM) if row % 3 == 0 for x in range(a, b, 3)]
            self.assertGreater(len(wet), 30000)
            self.assertLess(sum(line.height((0, 0), back, x + 0.5, y) > 0.5 for x, y in wet) / len(wet), 0.0005)

    def test_an_island_stays_land(self):
        land = lambda x, y: math.dist((x, y), (940500, 6308500)) < 60
        (outer, hole), = seas(self.coast(lambda x, y: not land(x, y)))
        self.assertEqual(abs(area(outer)), KM * KM)
        self.assertAlmostEqual(abs(area(hole)) / (math.pi * 60 ** 2), 1, delta=0.15)
        self.assertLess(area(outer) * area(hole), 0)

    def test_the_relief_is_finer_beside_the_sea(self):
        quay = lambda x, y: 0 if x >= 940505 else 4
        self.assertEqual([len(read(build(ground=quay, sea=sea), "relief")) for sea in (None, lambda x, y: x >= 940505, lambda x, y: False)], [101, 201, 101])

    def test_a_rock_stays_land(self):
        (_, rock), = seas(self.coast(lambda x, y: (x, y) != (940500, 6308500), height=3))
        self.assertTrue(inside((500, 500), [rock + rock[:1]]))

    def test_two_seas_of_a_square_are_two_surfaces(self):
        found = seas(self.coast(lambda x, y: x <= 940300 or x >= 940700))
        self.assertEqual([len(rings) for rings in found], [1, 1])

    def test_a_basin_of_the_bd_topo_is_not_told_twice_and_meets_the_sea(self):
        (ring,), = seas(self.coast(lambda x, y: x <= 940700, water_areas=[basin(box(940502, 6308303, 941000, 6308603))]))
        told = lambda x, y: 502 < x and 303 < y < 603
        wet = {(x + 0.5, KM - row - 0.5) for row, a, b in spans([ring], KM, KM) for x in range(a, b)}
        both = sum(told(*p) for p in wet)
        self.assertTrue(0 < both <= 700 * tile.SEAM + 10, both)  # the seam, along 200 + 300 + 200 m
        dry = [(x, y) for x in range(698) for y in range(KM) if (x + 0.5, y + 0.5) not in wet and not told(x + 0.5, y + 0.5)]
        self.assertLess(len(dry), 5)  # no bare ground between the two, but at a corner of the basin

    def test_a_basin_that_leaves_the_square_leaves_no_strip_of_sea_on_its_edge(self):
        port = basin(box(940502, 6308303, 941200, 6309100))
        self.assertEqual(seas(self.coast(lambda x, y: x >= 940600 and y >= 6308400, water_areas=[port])), [])

    def test_no_tree_stands_in_the_sea_nor_in_a_harbour(self):
        port, river = basin(box(940100, 6308100, 940200, 6308200)), basin(box(940100, 6308700, 940200, 6308720), "Ecoulement naturel")
        wood = [({"nature": "Bois"}, polygon(box(940400, 6308400, 940600, 6308600)))]
        boats, trees = [(940150.5, 6308150.5, 8), (940800.5, 6308500.5, 12), (940550.5, 6308500.5, 9)], [(940150.5, 6308710.5, 8), (940300.5, 6308150.5, 7), (940450.5, 6308500.5, 10)]
        doc = self.coast(lambda x, y: x >= 940500, water_areas=[port, river], woods=wood, tops=boats + trees)
        self.assertEqual(read(doc, "trees"), [(150.5, 710.5, 8), (300.5, 150.5, 7)])
        self.assertEqual(read(doc, "woods")[0][0]["trees"], 1)

    def test_two_squares_join_on_their_edge(self):
        coast = lambda x, y: y - 6308000 <= 400 + 0.4 * (x - 940700) + 30 * math.sin(x / 60)
        west, east = (seas(self.coast(coast, x))[0][0] for x in (940, 941))
        self.assertEqual(max(y for x, y in west if x == KM), max(y for x, y in east if x == 0))

    def test_without_the_sea_nothing_changes(self):
        given = {"water_areas": [basin(box(940100, 6308100, 940200, 6308200))], "tops": [(940150.5, 6308150.5, 8)]}
        self.assertEqual((seas(build(**given)), len(read(build(**given), "trees"))), ([], 1))
        self.assertEqual(seas(build(sea=lambda x, y: False, **given)), [])  # a coast is near, the square has no sea


class Build(unittest.TestCase):
    def test_a_field_cut_by_an_edge_keeps_one_row_axis(self):
        west, east = (read(build(x, crops=[field(SLANTED)]), "crops") for x in (940, 941))
        self.assertEqual((len(west), len(east)), (1, 1))
        self.assertEqual(west[0][0], {"code": "LAV/001", "axis": 18.4})
        self.assertEqual(west[0][0]["axis"], east[0][0]["axis"])
        self.assertEqual(max(x for x, _ in west[0][1][0]), 1000)
        self.assertEqual(min(x for x, _ in east[0][1][0]), 0)

    def test_neighbours_share_their_edge_heights(self):
        here, east, north = (read(build(x, y), "relief") for x, y in ((940, 6308), (941, 6308), (940, 6309)))
        self.assertEqual([row[-1] for row in here], [row[0] for row in east])
        self.assertEqual(here[0], north[-1])
        self.assertAlmostEqual(here[0][0], hills(940000, 6309000), delta=0.051)
        self.assertAlmostEqual(here[-1][3], hills(940030, 6308000), delta=0.051)

    def test_a_cliff_calls_for_the_5_m_step(self):
        cliff = lambda x, y: 500 + (85 if x >= 940505 else 0)
        self.assertEqual([len(read(build(ground=g), "relief")) for g in (hills, cliff)], [101, 201])

    def test_the_relief_is_judged_on_the_two_triangles_the_game_reads(self):
        # one cell of 10 m: flat, but for its north-east corner. Its middle is on the split, from north-west to south-east
        self.assertEqual(tile.relief_error([[0, 4, 8], [0, 0, 4], [0, 0, 0]], 2), 0)
        self.assertEqual(tile.relief_error([[0, 4, 8], [0, 2, 4], [0, 0, 0]], 2), 2)
        self.assertEqual(tile.relief_error([[0, 0, 0], [4, 0, 0], [8, 4, 0]], 2), 0)

    def test_a_house_across_an_edge_is_one_house_and_no_tree(self):
        house = [roof(box(940990, 6308500, 941012, 6308510))]  # middle in 941
        west, east = (build(x, buildings=house, tops=[(940995.5, 6308505.5, 6), (940900.5, 6308505.5, 9)]) for x in (940, 941))
        self.assertEqual((len(west["buildings"]), len(east["buildings"])), (0, 1))
        self.assertEqual(read(west, "trees"), [(900.5, 505.5, 9)])

    def test_a_tree_on_an_edge_stands_in_one_tile(self):
        crown = [(940998.5, 6308505.5, 9), (941001.5, 6308505.5, 7)]  # its top, and its side in the next tile
        self.assertEqual([read(build(x, tops=crown), "trees") for x in (940, 941)], [[(998.5, 505.5, 9)], []])

    def test_trees_of_a_wood_are_counted_not_listed(self):
        wood = [({"nature": "Bois"}, polygon(box(940100, 6308100, 940200, 6308200)))]
        doc = build(woods=wood, tops=[(940120.5, 6308120.5, 8), (940160.5, 6308160.5, 12), (940500.5, 6308500.5, 5)])
        self.assertEqual(read(doc, "woods")[0][0], {"kind": "Bois", "height": 10, "trees": 2})
        self.assertEqual(read(doc, "trees"), [(500.5, 500.5, 5)])

    def test_water_runs_downstream_and_tunnels_are_left_out(self):
        doc = build(water_lines=[stream([(940100, 6308100), (940300, 6308100)], "Sens inverse")],
                    roads=[road([(939900, 6308500), (941100, 6308500)], "1"), road([(940000, 6308700), (940900, 6308700)], "-1")])
        self.assertEqual(read(doc, "water_lines")[0][1], [[(300, 100), (100, 100)]])
        self.assertEqual(read(doc, "roads"), [({"kind": "Route à 1 chaussée", "width": 5, "level": "1"}, [[(0, 500), (1000, 500)]])])

    def test_sources_carry_their_dates_by_department(self):
        self.assertEqual(build()["sources"], ["BD TOPO, IGN, 2026-09-15", "RGE ALTI, IGN, département 04, 2024-02-02",
                                              "MNH LiDAR HD, IGN, 2025-04-02", "RPG 2025, ASP et IGN, 2026-09-29"])

    def test_a_tile_cites_what_tells_its_canopy_and_never_its_rim(self):
        lidar, surface = "MNH LiDAR HD, IGN, 2025-04-02", "MNS corrélé, IGN, édition non datée par le service"
        inside = lambda x, y: 0 <= x < KM and 0 <= y < KM
        for told, cited in ((lambda x, y: line.SURFACE if inside(x, y) else line.LIDAR, [surface]), (lambda x, y: line.LIDAR if inside(x, y) else line.SURFACE, [lidar]),
                            (lambda x, y: line.SURFACE if (x, y) == (999, 0) else line.LIDAR, [lidar, surface]), (lambda x, y: line.NOTHING, [])):
            self.assertEqual(build(told=told)["sources"][2:-1], cited)
        # the list of flights is late on the rasters: the canopy is there, its date is not
        self.assertEqual(build(lidar=[])["sources"][2:-1], ["MNH LiDAR HD, IGN, édition non datée par le service"])

    def test_check_accepts_a_built_tile_and_names_what_a_hand_edit_broke(self):
        doc = build(crops=[field(SLANTED)], tops=[(940500.5, 6308500.5, 5)])
        self.assertEqual(tile.check(doc), [])
        doc["crops"][0][2][0][0] += 5000
        doc["crops"][0][1] = 200
        doc["trees"][2] = 0
        self.assertEqual(tile.check(doc), ["crops 0: out of the tile", "crops 0: impossible value", "trees: out of the tile, or impossible height"])
        doc["trees"].pop()
        self.assertIn("unreadable", tile.check(doc)[0])

    def test_check_never_raises(self):
        for broken in (lambda d: d.pop("origin"), lambda d: d["crops"][0].__setitem__(1, "18"), lambda d: d.__setitem__("relief", None)):
            doc = build(crops=[field(SLANTED)])
            broken(doc)
            self.assertIn("unreadable", tile.check(doc)[0])
        self.assertIn("unreadable", tile.check([])[0])


class Axis(unittest.TestCase):
    def test_along_the_longest_side_from_east_to_north(self):
        for ring, axis in ((box(0, 0, 90, 20), 0), (box(0, 0, 20, 90), 90), ([(0, 0), (-50, 50), (-60, 40), (-10, -10), (0, 0)], 135)):
            self.assertEqual(long_axis(ring), axis)

    def test_a_side_drawn_in_tiny_steps_still_counts(self):
        ring = [(k / 2, 0) for k in range(201)] + [(k / 2, 20) for k in range(200, -1, -1)] + [(0, 0)]
        self.assertEqual(long_axis(ring), 0)


class Spans(unittest.TestCase):
    def test_rows_of_a_ring_that_sticks_out_of_the_raster(self):
        self.assertEqual(list(spans([[(-3, 8), (4, 8), (4, 12), (-3, 12)]], 10, 10)), [(0, 0, 4), (1, 0, 4)])
        self.assertEqual(list(spans([[(-9, 8), (-3, 8), (-3, 12), (-9, 12)]], 10, 10)), [])


class Along(unittest.TestCase):
    def test_every_square_within_the_margin_and_no_other(self):
        self.assertEqual(tile.tiles_along([{"x": 940500, "y": 6308900}]),
                         [(939, 6308), (939, 6309), (940, 6307), (940, 6308), (940, 6309), (941, 6308), (941, 6309)])

    def test_far_squares_sit_on_the_16_km_grid(self):
        found = far.tiles_along([{"x": 940500, "y": 6308900}])
        self.assertTrue(all(x % 16 == y % 16 == 0 for x, y in found))
        self.assertIn((928, 6304), found)


class Far(unittest.TestCase):
    def test_neighbours_share_their_edge_and_the_sea_is_flat(self):
        coast = lambda x, y: hills(x, y) if x < 950000 else -99999
        tiles, away = world(ground=coast)
        with tiles, away:
            west, east = (tile.heights(far.build(x, 6304)["relief"]) for x in (928, 944))
        self.assertEqual((len(west), len(west[0])), (65, 65))
        self.assertEqual([row[-1] for row in west], [row[0] for row in east])
        self.assertEqual({row[-1] for row in east}, {0})

    def far_heights(self, ground, x=928):
        tiles, away = world(ground=ground)
        with tiles, away:
            return tile.heights(far.build(x, 6304)["relief"])

    def test_a_point_without_data_among_the_land_takes_the_height_of_its_neighbours(self):
        plain = lambda x, y: 50 + (x - 928000) // 250 + 2 * ((y - 6304000) // 250)
        # what the service sends where the IGN has no data: its -9999, or a blend of it with the ground around, down to a few metres under the sea
        holes = {(931000, 6310000): -99999, (931250, 6310000): -695, (931500, 6310000): -84, (931750, 6310000): -11,  # along a row
                 (936000, 6312000): -342, (936000, 6312250): -28, (940000, 6308000): -236, (940250, 6308000): -47, (940000, 6308250): -236, (940250, 6308250): -47}
        self.assertEqual(self.far_heights(lambda x, y: holes.get((x, y), plain(x, y))), self.far_heights(plain))

    def test_a_pond_under_the_sea_level_stays(self):
        pond = lambda x, y: -10 - (x // 250) % 2 if 934000 <= x <= 935750 and 6308000 <= y <= 6310500 else 20  # like the one near Fos, in 848_6256
        heights = self.far_heights(pond)
        self.assertEqual(sum(row.count(-11) for row in heights), 4 * 11)
        self.assertEqual({v for row in heights for v in row}, {-11, -10, 20})

    def test_a_point_blended_with_a_hole_is_read_between_its_neighbours_too(self):
        plain = lambda x, y: 50 + 2 * ((y - 6304000) // 250)
        # as in 688_6800 and 704_6800: beside the hole, heights that the check lets through, far under the plain; here on two rows
        crack = {(x, y): v for y in (6310000, 6310250) for x, v in ((931000, -400), (931250, -12), (931500, -5), (931750, -4), (930750, 6))}
        self.assertEqual(self.far_heights(lambda x, y: crack.get((x, y), plain(x, y))), self.far_heights(plain))

    def test_steep_ground_away_from_any_hole_is_left_alone(self):
        gorge = lambda x, y: 300 if abs(x - 936000) >= 500 else 100 + 150 * (abs(x - 936000) // 250)  # 200 m deep, 250 m from wall to wall
        heights = self.far_heights(lambda x, y: -4000 if (x, y) == (931000, 6310000) else gorge(x, y))
        self.assertEqual(heights, self.far_heights(gorge))
        self.assertEqual({row[32] for row in heights}, {100})

    def test_the_open_sea_is_flat(self):
        self.assertEqual({v for row in self.far_heights(lambda x, y: -99999) for v in row}, {0})

    def test_on_a_coast_the_sea_stays_flat_and_the_land_has_no_pit(self):
        shore, land = 936000, lambda x, y: 30 + (y - 6304000) // 250
        blended = {(935750, 6306000): -5000, (935750, 6306250): -40}  # the last points of land, mixed with the sea
        heights = self.far_heights(lambda x, y: blended.get((x, y), land(x, y)) if x < shore else -99999 if x > shore else -60)
        for r, row in enumerate(heights):
            y = 6320000 - r * 250
            self.assertEqual(row[:32], [land(928000 + c * 250, y) for c in range(32)], y)
            self.assertEqual(set(row[32:]), {0}, y)

    def test_check_names_what_is_wrong(self):
        tiles, away = world()
        with tiles, away:
            doc = far.build(928, 6304)
        self.assertEqual(far.check(doc), [])
        self.assertEqual(far.check({**doc, "format": "hyperbzz-tile/1"}), ["format: hyperbzz-tile/1"])
        self.assertEqual(far.check({**doc, "origin": [929000, 6304000]}), ["not a square of the 16 km grid"])
        short = {**doc["relief"], "z": doc["relief"]["z"][:-65]}
        self.assertEqual(far.check({**doc, "relief": short}), ["relief: 64 rows for a step of 250 m"])
        self.assertIn("unreadable", far.check({"format": "hyperbzz-far/1"})[0])


class Contours(unittest.TestCase):
    CONE = {(x, y): 1000 - 50 * math.hypot(x - 20, y - 20) for x in range(41) for y in range(41)}  # 400 m high 12 km from its top

    def points(self, line):
        """In kilometres."""
        x, y, *steps = line[1:]
        out = [(x / 10, y / 10)]
        for dx, dy in zip(steps[::2], steps[1::2], strict=True):
            out.append((out[-1][0] + dx / 10, out[-1][1] + dy / 10))
        return out

    def test_a_hill_has_one_closed_ring_with_its_top_on_the_right(self):
        found = far.contours(self.CONE, [400, 2000])
        self.assertEqual([line[0] for line in found], [400])
        ring = self.points(found[0])
        for a, b in zip(ring[0], ring[-1]):
            self.assertAlmostEqual(a, b)
        self.assertTrue(all(abs(math.dist(p, (20, 20)) - 12) < 0.2 for p in ring))
        self.assertAlmostEqual(area(ring), -math.pi * 12 ** 2, delta=20)  # clockwise

    def test_a_line_that_leaves_the_known_ground_stays_open_and_a_short_one_is_left_out(self):
        west = {(x, y): z for (x, y), z in self.CONE.items() if x <= 20}
        [half] = far.contours(west, [400])
        self.assertEqual(sorted(p[0] for p in self.points(half))[-2:], [20, 20])
        self.assertEqual(far.contours(self.CONE, [960]), [])  # a ring 5 km long

    def test_smoothed_heights_are_named_in_kilometres_and_shared_by_neighbours(self):
        tiles, away = world(ground=lambda x, y: (x - 928000) / 100)
        with tiles, away:
            heights = far.smooth([far.build(x, 6304) for x in (928, 944)])
        self.assertEqual((min(heights), max(heights)), ((928, 6304), (960, 6320)))
        self.assertAlmostEqual(heights[944, 6310], 160, delta=1)

    def test_the_published_ones_are_what_the_far_tiles_give(self):
        with patch.object(Path, "write_text") as written, patch("builtins.print"):
            make_relief("lyon-valensole")
        there = (make.ROOT / "referentiel/lignes/lyon-valensole/relief.json").read_text()
        self.assertTrue(written.call_args.args[0] == there, "run python3 fabrique/make.py relief lyon-valensole")


class Make(unittest.TestCase):
    def test_existing_tile_is_kept(self):
        with tempfile.TemporaryDirectory() as folder:
            out = Path(folder)
            path = out / "940_6308.json"
            tiles, away = world(crops=[field(SLANTED)])
            with tiles, away, patch("builtins.print"):
                self.assertEqual(make_tiles([(940, 6308)], out=out), 1)
                fresh = path.read_text()
                path.write_text(fresh.replace("LAV/001", "LAV/002"))
                self.assertEqual(make_tiles([(940, 6308), (941, 6308)], out=out), 1)
                self.assertIn("LAV/002", path.read_text())
                before = versions([(940, 6308)], out)
                self.assertEqual(make_tiles([(940, 6308)], out=out, redo=True), 1)
            self.assertEqual(path.read_text(), fresh)
            self.assertEqual(list(before), ["940_6308"])
            self.assertNotEqual(versions([(940, 6308)], out), before)
            self.assertEqual(len(json.loads(fresh)["crops"]), 1)

    def test_an_interrupted_write_is_not_a_finished_tile(self):
        whole = Path.write_text

        def cut(path, text):
            whole(path, text[:100])
            raise KeyboardInterrupt
        with tempfile.TemporaryDirectory() as folder:
            out = Path(folder)
            tiles, away = world()
            with tiles, away, patch("builtins.print"):
                with patch.object(Path, "write_text", cut), self.assertRaises(KeyboardInterrupt):
                    make_tiles([(940, 6308)], out=out)
                self.assertEqual(make_tiles([(940, 6308)], out=out), 1)
            self.assertEqual([p.name for p in out.iterdir()], ["940_6308.json"])
            self.assertEqual(read_tiles([(940, 6308)], out, tile.check)[1], [])

    def test_a_tile_that_cannot_be_read_is_named(self):
        with tempfile.TemporaryDirectory() as folder:
            out = Path(folder)
            (out / "928_6304.json").write_text('{"format":')
            (out / "944_6304.json").write_text("{}")
            wrong = read_tiles([(928, 6304), (944, 6304)], out, far.check)[1]
        self.assertEqual([w.split(": ")[0] for w in wrong], [f"{out.name}/928_6304.json", f"{out.name}/944_6304.json"])


class Line(unittest.TestCase):
    def test_the_origin_of_the_canopy_is_told_by_kilometre_and_by_tile(self):
        """make_line, on a flat line of 3 km."""
        origins = [(s, {(line.SURFACE if s <= 1200 else line.NOTHING if s == 2000 else line.LIDAR, (s // KM, 7))}) for s in range(0, 3001, 10)]
        points = [{"s": s, "x": s, "y": 7500} for s in range(0, 3001, 100)]
        with tempfile.TemporaryDirectory() as folder:
            home = Path(folder) / "referentiel/lignes/test"
            home.mkdir(parents=True)
            (home / "trace.json").write_text('{"id":"test","version":1,"points":[]}')
            with patch.multiple(make, ROOT=Path(folder), hold=lambda name: None, resample=lambda *a: points, surface=lambda p: [100] * 301,
                                places=lambda p: [], canopy_origins=lambda p: origins), patch("builtins.print") as said:
                make.make_line("test", False)
        self.assertEqual([call.args[0] for call in said.call_args_list][1:],
                         ["canopy from the correlated surface model: km 0.0 to 1.2, tiles 0_7, 1_7", "without a canopy, 20 m supposed: km 2.0 to 2.0, tiles 2_7"])


class Ground(unittest.TestCase):
    """The whole command, on a line of 10 km whose last kilometre alone is asked. Every tile is there, but one."""

    def setUp(self):
        self.enterContext(patch.object(make, "hold"))  # the rules of a route have their own tests
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.data = Path(folder.name) / "referentiel"
        self.line = self.data / "lignes/test"
        self.line.mkdir(parents=True)
        points = [{"s": s, "x": 940500 + s, "y": 6308500, "z": 560} for s in range(0, 10001, 100)]
        (self.line / "ligne.json").write_text(json.dumps({"points": points}))
        for name, module in (("carreaux", tile), ("lointain", far)):
            (self.data / name).mkdir()
            tiles, away = world()
            with tiles, away:
                text = tile.dumps(module.build(928, 6304))
            for x, y in module.tiles_along(points[-11:]):
                (self.data / name / f"{x}_{y}.json").write_text(text)
        (self.data / "carreaux/950_6308.json").unlink()

    def make(self, starts="tiles: ", ground=hills):
        """The first line said that starts so."""
        tiles, away = world(ground)
        with tiles, away, patch.multiple(make, ROOT=self.data.parent, RAW=self.data.parent), patch("builtins.print") as said:
            make_ground("test", 1, False, False)
        return next(line for call in said.call_args_list if (line := str(call.args[0])).startswith(starts))

    def test_the_missing_tile_is_built_once_and_the_index_lists_what_exists(self):
        self.assertTrue(self.make().startswith("tiles: 1 built, "))
        index = json.loads((self.line / "carreaux.json").read_text())
        self.assertEqual({kind: set(found) for kind, found in index.items()},
                         {kind: {p.stem for p in (self.data / name).iterdir()} for kind, name in (("tiles", "carreaux"), ("far", "lointain"))})
        self.assertTrue(self.make().startswith("tiles: 0 built, "))

    def cite(self, key, *sources):
        path = self.data / f"carreaux/{key}.json"
        path.write_text(tile.dumps({**json.loads(path.read_text()), "sources": list(sources)}))

    def raster(self, name, empty, value=2, sunk=0):
        """1,000 metres from the north-west corner: some empty, some far under the ground, the others at `value`."""
        (self.data.parent / f"{name}.bil-0123456789").write_bytes(array("f", [-9999] * empty + [200] * sunk + [value] * (1000 - empty - sunk)).tobytes())

    def test_the_tiles_filled_with_the_surface_model_are_told_with_the_part_of_the_route_over_them(self):
        self.make()
        self.assertEqual(self.make("canopy from"), "canopy from the correlated surface model: none")
        for key in "950_6308", "949_6308", "949_6309":
            self.cite(key, tile.MNS)
        self.raster("canopy-949_6308", 1000)  # as kept by an older version: what fills it counts
        self.raster("mns-canopy-949_6308", 0, 600)
        self.assertEqual(self.make("canopy from"), "canopy from the correlated surface model: km 8.5 to 10.0, tiles 949_6308, 949_6309, 950_6308")
        self.assertNotIn("949_6308", self.make("without a canopy"))

    def test_the_share_without_any_canopy_is_told_from_the_sources_and_the_raw_files_that_are_there(self):
        self.make()
        for key, empty in (("949_6308", 270), ("950_6309", 1000), ("950_6307", 9), ("950_6308", 0), ("7_7", 1000)):  # out of 1,000; the last one is on another line
            self.raster(f"canopy-{key}", empty)
        self.cite("949_6307", "BD TOPO")  # no raw file: an all-empty raster is not kept, and the tile cites no canopy
        tiles = len(list((self.data / "carreaux").iterdir()))
        self.assertEqual(self.make("without a canopy"), "without a canopy, so without a known tree: km 8.5 to 9.4, tiles 949_6307 100.0 %, 950_6309 100.0 %, "
                         f"949_6308 27.0 % ({tiles - 5} tiles not looked at: no raw file)")

    def test_the_sea_is_not_a_hole_of_the_canopy(self):
        coast = lambda x, y: 0 if x >= 950000 or y >= 6309000 else hills(x, y)
        tiles, away = world(coast)
        with tiles, away:
            for x, y in (950, 6308), (949, 6309):
                (self.data / f"carreaux/{x}_{y}.json").write_text(tile.dumps(tile.build(x, y)))
        self.cite("950_6308", "BD TOPO")  # no raw file and no canopy cited: the open sea
        self.raster("canopy-949_6309", 500)
        self.raster("canopy-949_6308", 270)
        self.assertIn("tiles 949_6308 27.0 % (", self.make("without a canopy", coast))

    def test_a_surface_that_is_not_believed_is_told_as_nothing(self):
        self.make()
        for key in "949_6308", "950_6308":
            self.cite(key, "MNH LiDAR HD, IGN, 2025-04-02", tile.MNS)
            self.raster(f"mns-canopy-{key}", 100, 600, sunk=200)
        self.raster("canopy-949_6308", 270)  # 270 metres to fill: 100 are empty, 170 far under the ground
        self.assertIn("tiles 949_6308 27.0 % (", self.make("without a canopy"))
        self.assertNotIn("950_6308", self.make("without a canopy"))  # its LiDAR raster is not there to tell what was to fill

    def test_a_tile_out_of_the_part_asked_is_checked_before_it_is_listed(self):
        (self.data / "carreaux/941_6308.json").write_text('{"format":')
        with self.assertRaises(SystemExit) as stop:
            self.make()
        self.assertIn("carreaux/941_6308.json: not JSON", str(stop.exception))
        self.assertFalse((self.line / "carreaux.json").exists())

    def make_the_plateau(self, **layers):
        tiles, away = world(**layers)
        with tiles, away, patch.multiple(make, ROOT=self.data.parent, RAW=self.data.parent), patch("builtins.print") as said:
            make_plateau("test")
        return next(line for call in said.call_args_list if (line := str(call.args[0])).startswith("tiles: ")), json.loads((self.line / "plateau.json").read_text())

    def test_the_plateau_is_25_tiles_around_the_end_of_the_line_and_the_index_keeps_them(self):
        there = {p.name: p.read_text() for p in (self.data / "carreaux").iterdir()}
        # two plots of lavender north-east and south of the end, (950500, 6308500), and wheat beside it: the nearest one by its edge is the first
        said, plateau = self.make_the_plateau(crops=[field(box(950600, 6310100, 951800, 6311000)), field(box(950450, 6306000, 950550, 6306100)),
                                                     field(box(950510, 6308510, 950600, 6308600), "BTH")])
        around = {f"{x}_{y}" for x in range(948, 953) for y in range(6306, 6311)}
        self.assertEqual(said, f"tiles: {25 - len(there)} built, {len(there)} kept")
        self.assertEqual({p.stem for p in (self.data / "carreaux").iterdir()}, around)
        self.assertEqual({name: (self.data / "carreaux" / name).read_text() for name in there}, there)
        self.assertEqual({k: plateau[k] for k in "xywd"}, {"x": 950500, "y": 6308500, "w": 5000, "d": 5000})
        self.assertEqual({k: plateau["start"][k] for k in "xyz"}, {"x": 950500, "y": 6308500, "z": 560})
        # cut by the edges of the tiles: she turns to the middle of the piece that is the nearest
        on_the_grid = math.degrees(math.atan2(950800 - 950500, 6310550 - 6308500))
        self.assertAlmostEqual(plateau["start"]["heading"], on_the_grid + convergence(950500, 6308500), delta=0.05)
        self.make()
        self.assertEqual(set(json.loads((self.line / "carreaux.json").read_text())["tiles"]), around)

    def test_a_line_with_a_village_comes_out_turned_beside_it(self):
        (self.line / "decor.json").write_text('[{"halt": "a", "x": 950600, "y": 6308400}, {"x": 950400, "y": 6308400}]')
        _, plateau = self.make_the_plateau()  # no lavender: it is not looked for
        self.assertAlmostEqual(plateau["start"]["heading"], 225 - make.BESIDE + convergence(950500, 6308500), delta=0.05)

    def test_a_line_whose_villages_are_all_at_halts_comes_out_to_the_lavender(self):
        (self.line / "decor.json").write_text('[{"halt": "a", "x": 950400, "y": 6308400}]')
        _, plateau = self.make_the_plateau(crops=[field(box(950450, 6310100, 950550, 6310200))])
        self.assertAlmostEqual(plateau["start"]["heading"], convergence(950500, 6308500) % 360, delta=0.05)

    def test_a_plateau_without_lavender_stops_there(self):
        with self.assertRaises(SystemExit):
            self.make_the_plateau()
        self.assertFalse((self.line / "plateau.json").exists())


if __name__ == "__main__":
    unittest.main()
