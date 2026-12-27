import json
import math
import tempfile
import unittest
from array import array
from pathlib import Path
from unittest.mock import patch

from fabrique import far, tile
from fabrique.geometry import area, convergence, long_axis, spans
from fabrique import make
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


def world(ground=hills, tops=(), **layers):
    """Every answer of the IGN services, from shapes written here. tops: (x, y, height) in the canopy model."""
    def features(layer, where, name, only=""):
        kind = name.split("-")[0]
        found = {"departments": [({"code_insee": "04"}, None)], "lidar": [({"date_edition": "2025-04-02Z"}, None)]} | layers
        return [{"id": f"{kind}.{i}", "properties": p, "geometry": g} for i, (p, g) in enumerate(found.get(kind, []))]

    def grid(layer, x0, y0, w, h, step, half, name):
        cols, rows = (w + 2 * half) // step, (h + 2 * half) // step
        if "MNH" not in layer:
            return array("f", [ground(x0 + c * step, y0 + h - r * step) for r in range(rows) for c in range(cols)])
        out = array("f", [0]) * (cols * rows)
        for x, y, v in tops:
            c, r = int(x - x0 + half), int(y0 + h + half - y)
            if 0 <= c < cols and 0 <= r < rows:
                out[r * cols + c] = v
        return out
    ground_tile = lambda x0, y0: [ground(x0 + 5 * c, y0 + KM - 5 * r) for r in range(201) for c in range(201)]
    return patch.multiple(tile, features=features, grid=grid, ground_tile=ground_tile, get=lambda *a, **k: FEED), patch.object(far, "grid", grid)


def build(x=940, y=6308, **given):
    tiles, away = world(**given)
    with tiles, away:
        return tile.build(x, y)


def read(doc, layer):
    return tile.decode(doc)[layer]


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


class Ground(unittest.TestCase):
    """The whole command, on a line of 10 km whose last kilometre alone is asked. Every tile is there, but one."""

    def setUp(self):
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

    def make(self, starts="tiles: "):
        """The first line said that starts so."""
        tiles, away = world()
        with tiles, away, patch.multiple(make, ROOT=self.data.parent, RAW=self.data.parent), patch("builtins.print") as said:
            make_ground("test", 1, False, False)
        return next(line for call in said.call_args_list if (line := str(call.args[0])).startswith(starts))

    def test_the_missing_tile_is_built_once_and_the_index_lists_what_exists(self):
        self.assertTrue(self.make().startswith("tiles: 1 built, "))
        index = json.loads((self.line / "carreaux.json").read_text())
        self.assertEqual({kind: set(found) for kind, found in index.items()},
                         {kind: {p.stem for p in (self.data / name).iterdir()} for kind, name in (("tiles", "carreaux"), ("far", "lointain"))})
        self.assertTrue(self.make().startswith("tiles: 0 built, "))

    def test_the_share_without_lidar_is_told_from_the_raw_files_that_are_there(self):
        for key, empty in (("949_6308", 270), ("950_6309", 1000), ("950_6307", 9), ("950_6308", 0), ("7_7", 1000)):  # out of 1,000; the last one is on another line
            (self.data.parent / f"canopy-{key}.bil-0123456789").write_bytes(array("f", [-9999] * empty + [2] * (1000 - empty)).tobytes())
        tiles = len(list((self.data / "carreaux").iterdir())) + 1  # the missing one is built
        self.assertEqual(self.make("without LiDAR"), f"without LiDAR, so without a known tree: 950_6309 100.0 %, 949_6308 27.0 % ({tiles - 4} tiles not looked at: no raw file)")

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
        return str(said.call_args_list[-2].args[0]), json.loads((self.line / "plateau.json").read_text())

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

    def test_a_plateau_without_lavender_stops_there(self):
        with self.assertRaises(SystemExit):
            self.make_the_plateau()
        self.assertFalse((self.line / "plateau.json").exists())


if __name__ == "__main__":
    unittest.main()
