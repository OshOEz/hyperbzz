import json
import math
import tempfile
import unittest
import urllib.error
from functools import lru_cache
from pathlib import Path
from unittest.mock import patch

from fabrique import make, route
from fabrique.geometry import lambert93
from fabrique.line import KM, position, resample
from fabrique.route import control, control_folder, drawn, longest_straight

LINES = Path(__file__).parents[2] / "referentiel/lignes"
WEST, EAST = [2.0, 48.0], [2.4, 48.0]  # 29.8 km apart
CROW = math.dist(lambert93(*WEST), lambert93(*EAST))
NODES = {"west": {"name": "West", "point": WEST}, "east": {"name": "East", "point": EAST}}
LINE = {"type": "LineString"}
# The straight flights over 2 km of the published routes that control() allows along a thread, which this file cannot see:
# {route: [(from this metre, to this one, the name of the thread)]}.
ALLOWED = {"paris-sens": [(132_950, 136_850, "la dérivation de Courlon")],
           "lille-amiens": [(23_350, 25_750, "le canal de la Deûle"), (26_400, 29_100, "le canal de la Deûle")]}


def wave(height=0.007, points=161):
    """A route that winds from one node to the other: sixteen arches, a point every 200 m or so."""
    out = [[2 + 0.4 * i / (points - 1), 48 + height * math.sin(16 * math.pi * i / (points - 1)), None] for i in range(points)]
    return [[*WEST, "West"], *out[1:-1], [*EAST, "East"]]


@lru_cache
def wave_of(length):
    """The wave of that many metres, to the metre."""
    low, high = 0, 0.05
    while high - low > 1e-7:
        height = (low + high) / 2
        low, high = (height, high) if resample(wave(height), 100)[-1]["s"] < length else (low, height)
    return wave(low)


def flat(points):
    return [lambert93(lon, lat) for lon, lat, _ in points]


def shares(points, threads):
    """The share of the route that follows each thread."""
    return control("west-east", points, NODES, threads, [], [])[0]["threads"]


def spot(x, y):
    return {"type": "Point", "coordinates": [x, y]}


def marks(points, *kilometres):
    """Landmarks right on the route, at these kilometres."""
    line = resample(points, 100)
    return [(f"mark {km}", spot(*position(line, km * KM))) for km in kilometres]


class Checked(unittest.TestCase):
    def setUp(self):
        self.points = wave()
        self.threads = [("the river", {**LINE, "coordinates": flat(self.points)})]
        self.landmarks = [(f"mark {i}", spot(*flat(self.points)[i])) for i in (40, 80, 120)]

    def wrong(self, points=None, threads=None, landmarks=None, towns=()):
        given = lambda value, normal: normal if value is None else value
        return " / ".join(control("west-east", given(points, self.points), NODES, given(threads, self.threads), given(landmarks, self.landmarks), towns)[1])


class Route(Checked):
    def test_a_route_that_follows_its_river_passes(self):
        facts, wrong = control("west-east", self.points, NODES, self.threads, self.landmarks, [])
        self.assertEqual(wrong, [])
        self.assertEqual((facts["followed"], [name for name, _, _ in facts["landmarks"]]), (1, ["mark 40", "mark 80", "mark 120"]))
        self.assertTrue(1.15 < facts["ratio"] < 1.6)

    def test_the_ends_are_the_nodes_to_the_digit(self):
        self.assertIn("end", self.wrong(points=[*self.points[:-1], [2.40001, 48.0, "East"]]))
        self.assertIn("start", self.wrong(points=[[2.00001, 48.0, "West"], *self.points[1:]]))

    def test_an_unknown_node_is_said(self):
        self.assertIn("noeuds.json", " / ".join(control("west-north", self.points, NODES, self.threads, self.landmarks, [])[1]))

    def test_a_straight_flight_is_refused(self):
        for points in (wave(0), [self.points[0], *self.points[15:]]):
            self.assertIn("straight", self.wrong(points=points))

    def test_a_point_written_twice_changes_nothing(self):
        for i in (0, 80, 160):
            self.assertEqual(self.wrong(points=[*self.points[:i], self.points[i], *self.points[i:]]), "", i)

    def test_a_route_is_1_15_to_1_6_times_the_distance_as_the_crow_flies(self):
        for ratio, refused in ((1.145, True), (1.155, False), (1.595, False), (1.605, True)):
            self.assertEqual("as the crow flies" in self.wrong(points=wave_of(ratio * CROW)), refused, ratio)

    def test_60_percent_of_the_route_is_beside_a_thread(self):
        river, shares = flat(self.points), {}
        for i in range(2, len(river)):  # a river that goes with her further and further
            facts, wrong = control("west-east", self.points, NODES, [("the river", {**LINE, "coordinates": river[:i]})], self.landmarks, [])
            shares[facts["followed"]] = any("threads" in w for w in wrong)
        refused, accepted = [s for s, bad in shares.items() if bad], [s for s, bad in shares.items() if not bad]
        self.assertTrue(0.59 < max(refused) < 0.6 <= min(accepted) < 0.61, (max(refused), min(accepted)))

    def test_beside_a_thread_is_400_metres(self):
        aside = lambda away: [("the river", {**LINE, "coordinates": [(x, y + away) for x, y in flat(self.points)]})]
        self.assertEqual(self.wrong(threads=aside(398)), "")
        for threads in ([], aside(5000)):
            self.assertIn("threads", self.wrong(threads=threads))
        for away, share in ((398, 1), (402, 0)):
            self.assertEqual(shares(ground((0, 0), (5000, 0)), [("the river", {**LINE, "coordinates": flat(ground((-900, away), (5900, away)))})]), {"the river": share})

    def test_a_thread_counts_where_it_is_followed_2_km_at_a_stretch(self):
        for end, share in ((2240, 0), (2260, 41 / 121), (2310, 42 / 121)):  # beside her for 1.95 km, 2 km and 2.05 km, seen every 50 m
            self.assertEqual(shares(ground((0, 0), (6000, 0)), [("the river", {**LINE, "coordinates": flat(ground((1040, 0), (end, 0)))})]), {"the river": share}, end)
        twice = [("the river", {"type": "MultiLineString", "coordinates": [flat(ground((x, 0), (x + 1100, 0))) for x in (450, 3450)]})]
        self.assertEqual(shares(ground((0, 0), (6000, 0)), twice), {"the river": 0})  # 3.6 km of it, in two times

    def test_100_metres_too_far_do_not_cut_a_stretch(self):
        def share(length, *pieces, names=("the river", "the river")):
            return shares(ground((0, 0), (length, 0)), [(name, {**LINE, "coordinates": flat(ground(*((x, 0) for x in piece)))}) for name, piece in zip(names, pieces)])
        for why, (end, start), left in (("one point", (1560, 2440), 78 / 79), ("two points, 100 m", (1540, 2440), 77 / 79), ("three points, 150 m", (1540, 2460), 0)):  # 400 m away from her at both ends
            self.assertEqual(share(3900, (0, end), (start, 3900)), {"the river": left}, why)
        self.assertEqual(share(3900, (0, 1560), (2440, 3900), names=("the river", "the canal")), {"the river": 0, "the canal": 0})  # one thread only
        for start, left in ((1440, 39 / 121), (1540, 0)):  # 2 km from end to end, the 100 m too far included; then 2.05 km, but cut
            self.assertEqual(share(6000, (0, 540), (start, 1610)), {"the river": left}, start)

    def test_a_hundred_brooks_that_she_crosses_are_not_a_thread(self):
        line = resample(self.points, 100)
        brooks = [(f"brook {p['s']}", {**LINE, "coordinates": [(p["x"], p["y"] - 2000), (p["x"], p["y"] + 2000)]}) for p in line[::4]]
        self.assertIn("0% of the route follows its threads", self.wrong(threads=brooks))

    def test_a_landmark_is_at_most_300_metres_away(self):
        (x, y), cases = flat(self.points)[65], {}  # the top of an arch: further and further above it, nothing of the route is closer
        for up in range(290, 310):
            facts, wrong = control("west-east", self.points, NODES, self.threads, [*self.landmarks, ("mark", spot(x, y + up))], [])
            cases[next(away for name, _, away in facts["landmarks"] if name == "mark")] = bool(wrong)
        accepted, refused = [away for away, bad in cases.items() if not bad], [away for away, bad in cases.items() if bad]
        self.assertTrue(298 < max(accepted) <= 300 < min(refused) < 302, (max(accepted), min(refused)))

    def test_a_landmark_is_where_its_middle_is(self):
        x, y = flat(self.points)[80]
        near_edge = {"type": "MultiPolygon", "coordinates": [[[[x, y], [x + 4000, y], [x + 4000, y + 4000], [x, y + 4000], [x, y]]]]}
        self.assertIn("park", self.wrong(landmarks=[*self.landmarks, ("park", near_edge)]))

    def test_30_km_at_most_without_a_landmark_counted_from_both_ends(self):
        points = wave_of(45 * KM)
        for kilometres, refused in (((29.9,), False), ((30.1,), True), ((15.1,), False), ((14.9,), True), ((7, 36.9), False), ((7, 37.1), True), ((), True)):
            self.assertEqual("nothing for" in self.wrong(points=points, landmarks=marks(points, *kilometres)), refused, kilometres)

    def test_a_landmark_every_15_km_on_average(self):
        for length, refused in ((44.9, False), (45.1, True)):
            points = wave_of(length * KM)
            self.assertEqual("a landmark every" in self.wrong(points=points, landmarks=marks(points, 10, 20, 30)), refused, length)


    def test_landmarks_less_than_300_metres_apart_are_one_place(self):
        for length, kilometres, said, refused in ((44.9, (10, 20, 20.31), "a landmark every", False), (44.9, (10, 20, 20.29), "a landmark every", True),
                                                  (44.9, (10, 20, 20.2, 20.4), "a landmark every", False),  # the third is 400 m from the first
                                                  (45, (7, 7.2, 36.9), "nothing for", False), (45, (14.9, 15.1), "nothing for", True), (45, (14.9, 15.3), "nothing for", False)):
            points = wave_of(length * KM)
            self.assertEqual(said in self.wrong(points=points, landmarks=marks(points, *kilometres)), refused, kilometres)


class Towns(Checked):
    """A town is crossed from landmark to landmark, where no thread is asked. It may not swallow the route."""

    def setUp(self):
        self.points = wave_of(45 * KM)
        self.threads, self.landmarks = [("the river", {**LINE, "coordinates": flat(self.points)})], []

    def crossing(self, *kilometres, towns=None):
        towns = towns or [(kilometres[0], kilometres[-1])]
        return self.wrong(landmarks=marks(self.points, *kilometres), towns=[[f"mark {km}" for km in town] for town in towns])

    def test_a_town_is_left_out_of_the_share_that_follows_a_thread(self):
        river = [("the river", {**LINE, "coordinates": flat(self.points)[:81]})]
        landmarks = marks(self.points, 10, 25, 27.9, 30.8, 33.7)
        self.assertIn("threads", self.wrong(threads=river, landmarks=landmarks))
        self.assertEqual(self.wrong(threads=river, landmarks=landmarks, towns=[["mark 25", "mark 33.7"]]), "")
        self.assertIn("mark 99", self.wrong(threads=river, landmarks=landmarks, towns=[["mark 25", "mark 99"]]))

    def test_a_town_is_15_km_at_most(self):
        for end, refused in ((24.9, False), (25.1, True)):
            self.assertEqual("a town of" in self.crossing(10, 12.5, 15, 17.5, 20, 22.5, end), refused, end)

    def test_two_towns_that_touch_are_one(self):
        for towns in ([(10, 20), (20, 26)], [(10, 22.5), (17.5, 26)], [(20, 26), (10, 22.5)], [(10, 26), (12.5, 15)]):
            self.assertIn("a town of 16.0 km from km 10.0", self.crossing(10, 12.5, 15, 17.5, 20, 22.5, 25, 26, towns=towns), towns)

    def test_a_town_has_a_landmark_every_3_km(self):
        for middle, refused in ((12.95, False), (13.05, True)):
            self.assertEqual("in a town" in self.crossing(10, middle, 15.9), refused, middle)

    def test_two_landmarks_in_one_place_do_not_shorten_a_town(self):
        for second, refused in ((13.1, True), (13.21, False)):  # 12.9, then 3.1 km to the end of the town
            self.assertEqual("in a town" in self.crossing(10, 12.9, second, 16), refused, second)

    def test_towns_are_20_percent_of_the_route_at_most(self):
        for end, refused in ((33.9, False), (34.1, True)):  # 9 km out of 45, in two towns
            wrong = self.crossing(10, 12.5, 15, 30, 32, end, towns=[(10, 15), (30, end)])
            self.assertEqual("of the route in towns" in wrong, refused, end)


def ground(*metres):
    """A trace through these points, in metres east and north of a place on the central meridian of Lambert-93."""
    (x, y), (east, _), (_, north) = lambert93(3, 48), lambert93(3.01, 48), lambert93(3, 48.01)
    return [[3 + 0.01 * e / (east - x), 48 + 0.01 * n / (north - y), None] for e, n in metres]


def arc(radius, length):
    return ground(*((radius * math.sin(s / radius), radius * (1 - math.cos(s / radius))) for s in range(0, length + 1, 10)))


class Straight(unittest.TestCase):
    """No stretch of more than 2 km within 30 m of the line through its two ends."""

    def longest(self, points):
        return longest_straight(resample(points, 50))[0]

    def test_a_lazy_10_km_is_straight_whatever_its_points(self):
        for name, points in {
            "straight": ground((0, 0), (10000, 0)),
            "points written twice": ground(*((x, 0) for x in range(0, 10001, 1500) for _ in range(2)), (10000, 0)),
            "rounded to 5 decimals": [[round(lon, 5), round(lat, 5), None] for lon, lat, _ in ground(*((x, 0.3 * x) for x in range(0, 9601, 10)))],
            "zigzag of 1.6 degrees": ground(*((100 * i, 2.8 * (i % 2)) for i in range(101))),
        }.items():
            self.assertGreater(self.longest(points), 9900, name)

    def test_a_real_curve_is_not(self):
        self.assertLess(self.longest(arc(1000 ** 2 / 2 / 60, 10000)), 2000)  # 60 m aside in the middle of 2 km

    def test_30_metres_aside(self):
        for aside, refused in ((29.7, True), (30.3, False)):  # in the middle of 2,050 m, the first stretch over 2 km
            self.assertEqual(self.longest(arc(2050 ** 2 / 8 / aside, 6000)) > 2000, refused, aside)

    def refused(self, points, *threads):
        """Whether the route is too straight, along these threads: a name and its points."""
        shapes = [(name, {**LINE, "coordinates": flat(ground(*thread))}) for name, thread in threads]
        return "straight ahead" in " / ".join(control("west-east", points, NODES, shapes, [], [])[1])

    def test_2_km_long(self):
        for length, refused in ((1998, False), (2002, True)):
            self.assertEqual(self.refused(ground((0, 0), (length, 0))), refused, length)

    def test_it_is_measured_every_50_metres(self):
        for width, refused in ((2000, True), (1980, False)):  # between two corners: what 100 m would miss, and what 25 m would find
            self.assertEqual(self.refused(ground((0, 0), (0, 1030), (width, 1030), (width, 0))), refused, width)

    def test_beside_a_straight_thread_she_may_go_4_km(self):
        for length, aside, refused in ((3000, 0, False), (3000, 97, False), (3000, 103, True), (3000, 150, True), (3995, 0, False), (4005, 0, True), (4100, 0, True)):
            self.assertEqual(self.refused(ground((0, aside), (length, aside)), ("the canal", [(0, 0), (9000, 0)])), refused, (length, aside))

    def test_one_thread_goes_from_end_to_end_of_the_straight_flight(self):
        run = ground((0, 0), (3000, 0))
        for why, threads in {
            "the canal leaves her for the last 300 m": [[(0, 0), (2700, 0), (2700, 2000)]],
            "an alley takes over": [[(0, 0), (2700, 0), (2700, 2000)], [(2700, 0), (3000, 0)]],
            "only the very start is too far": [[(140, 0), (3000, 0)]],
        }.items():
            self.assertTrue(self.refused(run, *((f"thread {i}", thread) for i, thread in enumerate(threads))), why)
        two = {"type": "MultiLineString", "coordinates": [flat(ground(*part)) for part in (((0, 0), (1200, 0)), ((1800, 0), (3000, 0)))]}
        self.assertIn("straight ahead", " / ".join(control("west-east", run, NODES, [("the canal", two)], [], [])[1]))  # nothing for 600 m in the middle

    def test_the_thread_is_straight_too(self):
        run = ground((0, 0), (3900, 0))
        meander = lambda aside, length: [(x, aside * math.cos(2 * math.pi * x / length)) for x in range(0, 3901, 5)]
        for length in (200, 400, 1300):
            self.assertTrue(self.refused(run, ("the river", meander(90, length))), length)
        for aside, refused in ((29, False), (31, True)):
            self.assertEqual(self.refused(run, ("the canal", [(0, 0), (1950, aside), (3900, 0)])), refused, aside)
        self.assertFalse(self.refused(run, ("the canal", [(0, -60), (3900, 60)])))  # straight, across her way
        for aside, refused in ((60, False), (88, True)):  # she goes 28 m the other way for a moment: up to 116 m from it
            self.assertEqual(self.refused(ground((0, 0), (1750, 0), (1850, -28), (1950, 0), (3700, 0)), ("the canal", [(0, aside), (3900, aside)])), refused, aside)
        self.assertTrue(self.refused(run, ("the river", [*meander(90, 400), (3900, 300), (0, 300)])))  # its straight part is 300 m away
        self.assertTrue(self.refused(run, *((f"brook {x}", [(x, -500), (x, 500)]) for x in range(0, 3901, 190))))

    def test_a_long_flight_beside_a_thread_does_not_hide_a_shorter_one_without(self):
        self.assertTrue(self.refused(ground((0, 0), (3500, 0), (3500, 2500)), ("the canal", [(0, 0), (3500, 0)])))

    def test_it_is_found_between_two_curves_and_over_a_hairpin(self):
        long, start = longest_straight(resample(ground((0, 0), (0, 1000), (3000, 1000), (3000, 0)), 50))
        self.assertTrue(3000 <= long < 3200 and 900 <= start <= 1000, (long, start))
        self.assertLess(self.longest(ground((0, 0), (1500, 0), (1500, 40), (0, 40), (0, 0))), 2000)


def thing(key, layer, **more):
    return {"name": f"my {key}", "layer": layer, "key": key, **more}


class Things(unittest.TestCase):
    """What the IGN says of a declared object, against what the route says of it."""
    IGN = {
        "eure": {"toponyme": "l'Eure"}, "vanne": {"toponyme": "Aqueduc de la Vanne"}, "avre": {"toponyme": "AQUEDUC DE L'AVRE"}, "ditch": {"toponyme": None},
        "arch brook": {"toponyme": "Ruisseau de l'Aqueduc"}, "tour": {"toponyme": "Étang de la Tour", "nature": "Retenue"},
        "a11": {"toponyme": None, "nature": "Type autoroutier", "nom_collaboratif_gauche": "ALL A11"}, "rails": {"nature": "Voie ferrée principale"},
        "street": {"nature": "Route à 1 chaussée", "nom_collaboratif_gauche": "ALL DES TULIPES"}, "path": {"nature": "Sentier", "nom_collaboratif_gauche": None},
        "alley": {"nature": "Route empierrée", "nom_collaboratif_gauche": "ALL DE BAILLY"}, "alley too": {"nature": "Chemin", "nom_collaboratif_gauche": "Allée Royale"},
        "shore": {"type_de_limite": None, "niveau": "Plus hautes eaux"}, "salt": {"type_de_limite": "Limite de salure des eaux", "niveau": None},
        "oaks": {"nature": "Forêt fermée de feuillus"}, "public": {"toponyme": "Forêt de Rambouillet", "nature": "Forêt domaniale"},
        "arches": {"toponyme": None, "nature": "Pont", "nature_detaillee": "Aqueduc"}, "bridge": {"toponyme": None, "nature": "Pont", "nature_detaillee": None},
        "house": {"nature": "Indifférenciée"}, "church": {"nature": "Eglise"}, "mast": {"toponyme": None, "nature": "Antenne"},
        "castle": {"toponyme": "Château de Maintenon", "nature": "Château"}, "hamlet": {"toponyme": "la Petite Venise", "nature": "Lieu-dit habité"},
        "horseshoe": {"toponyme": "le Fer à Cheval", "nature": "Lieu-dit non habité"}, "island": {"toponyme": "Île Seguin", "nature": "Ile"},
        "dead": {"toponyme": None, "nature": "Monument", "nature_detaillee": "Monument aux morts"}, "stele": {"toponyme": None, "nature": "Monument", "nature_detaillee": "Stèle"},
        "dead too": {"toponyme": "Monument aux Morts du Maquis", "nature": "Monument"}, "stele too": {"toponyme": "Stèles Gauloises", "nature": "Mégalithe"},
        "cross": {"toponyme": "Croix des Martyrs", "nature": "Monument"}, "calvary": {"toponyme": "le Calvaire", "nature": "Culte chrétien"},
        "iron cross": {"toponyme": None, "nature": "Monument", "nature_detaillee": "Croix de Lorraine"}, "monument": {"toponyme": None, "nature": "Monument"},
        "milestone": {"toponyme": "Borne Armoriée", "nature": "Monument"}, "milestones": {"toponyme": "les Bornes du Planet", "nature": "Monument"},
        "kilometre": {"toponyme": "Kilomètre Zéro", "nature": "Monument", "nature_detaillee": "Borne"}, "museum": {"toponyme": None, "nature": "Musée"},
        "dolmen": {"toponyme": "Dolmen de la Pierre Levée", "nature": "Mégalithe"}, "borne church": {"toponyme": "Église de la Grande Borne", "nature": "Culte chrétien"},
        "bornel": {"toponyme": "Bornel l'Ancien", "nature": "Vestige archéologique"},
        "calvary church": {"toponyme": "Église Notre-Dame du Calvaire", "nature": "Culte chrétien", "nature_detaillee": "Eglise"},
        "school": {"toponyme": "École Saint-Pierre", "nature": "Enseignement primaire", "nature_detaillee": "Ecole élémentaire"},
        "camp": {"toponyme": "Camping de la Plage", "nature": "Camping"}, "chalet": {"toponyme": "Chalet du Varchet", "nature": "Construction"},
        "abbey": {"toponyme": "Ancienne Abbaye de Josaphat", "nature": "Construction", "nature_detaillee": "Ancienne abbaye"},
        "chapel": {"toponyme": None, "nature": "Culte chrétien", "nature_detaillee": "Chapelle"}, "tower": {"toponyme": "Tour Eiffel", "nature": "Monument"},
        "ruins": {"toponyme": "Aqueduc Ruiné de Maintenon", "nature": "Vestige archéologique"}, "fort": {"nature": "Ouvrage militaire", "nature_detaillee": "Fort"},
        "bunker": {"nature": "Ouvrage militaire", "nature_detaillee": "Blockhaus"}, "park": {"nature": "Espace public", "nature_detaillee": "Parc"},
        "square": {"toponyme": "Place d'Armes", "nature": "Espace public", "nature_detaillee": "Place"}, "view": {"toponyme": "Belvédère du Rancy", "nature": "Point de vue"},
        "warehouse": {"toponyme": "Entrepôt du Sud", "nature": "Industriel, agricole ou commercial"}, "stand": {"nature": "Tribune"}, "arch": {"nature": "Arc de triomphe"},
        "pont neuf": {"toponyme": "Pont Neuf", "nature": "Pont"}, "dam": {"toponyme": "Barrage de Génissiat", "nature": "Barrage"}, "wall": {"toponyme": "Mur d'Hadrien", "nature": "Mur"},
        "lighthouse": {"nature": "Phare"}, "pond": {"toponyme": None, "nature": "Retenue"}, "basin": {"toponyme": "Bassin de Décantation", "nature": "Réservoir-bassin"},
        "lake": {"toponyme": "Lac d'Annecy", "nature": "Lac"}, "falls": {"toponyme": "Saut du Doubs", "nature": "Cascade"}, "fountain": {"toponyme": "Bassin d'Apollon", "nature": "Fontaine"},
        "pass": {"toponyme": "Col du Galibier", "nature": "Col"}, "mill": {"toponyme": "Moulin de Pierre", "nature": "Moulin"},
    }

    def judged(self, things, accepts):
        feature = lambda layer, where, name: [{"properties": self.IGN[where.split("'")[1]], "geometry": spot(0, 0)}]
        with patch.object(route, "features", feature):
            return route.judged(things, accepts)

    def test_a_thread_is_of_the_kind_it_declares_for_the_ign_too(self):
        roads, walls = "troncon_de_route", "construction_lineaire"
        for key, layer, kind, good in (
            ("eure", "cours_d_eau", "watercourse", True), ("ditch", "cours_d_eau", "watercourse", True), ("arch brook", "cours_d_eau", "watercourse", True),
            ("vanne", "cours_d_eau", "watercourse", False), ("avre", "cours_d_eau", "watercourse", False), ("tour", "plan_d_eau", "lake", True), ("tour", "plan_d_eau", "watercourse", False),
            ("a11", "route_numerotee_ou_nommee", "watercourse", False), ("a11", roads, "avenue", False), ("rails", "troncon_de_voie_ferree", "avenue", False),
            ("rails", "troncon_de_voie_ferree", "railway", False), ("street", roads, "avenue", False), ("path", roads, "avenue", False),
            ("alley", roads, "avenue", True), ("alley too", roads, "avenue", True), ("shore", "limite_terre_mer", "coast", True), ("salt", "limite_terre_mer", "coast", False),
            ("oaks", "zone_de_vegetation", "wood", False), ("public", "foret_publique", "wood", False),
            ("arches", walls, "aqueduct", True), ("bridge", walls, "aqueduct", False),
        ):
            kept, _, wrong = self.judged([thing(key, layer, kind=kind)], route.is_thread)
            self.assertEqual((len(kept), len(wrong)), (good, not good), (key, kind))
        self.assertEqual(self.judged([thing("eure", "cours_d_eau")], route.is_thread)[0], [])  # no kind
        self.assertEqual(self.judged([thing("vanne", "cours_d_eau", kind="watercourse")], route.is_thread)[2],
                         ["my vanne: Aqueduc de la Vanne, cours_d_eau in cours_d_eau does not count as a watercourse: a buried aqueduct is not seen from the sky"])

    def test_a_landmark_is_of_a_remarkable_nature_and_a_name_is_not_enough(self):
        site, linear, relief = "zone_d_activite_ou_d_interet", "construction_lineaire", "detail_orographique"
        for layer, good, bad in (
            ("batiment", ("church", "arch"), ("house", "warehouse", "stand", "monument")), ("zone_d_habitation", ("castle", "mill"), ("hamlet",)),
            (site, ("chapel", "tower", "abbey", "ruins", "fort", "park", "view", "calvary church", "museum", "dolmen", "borne church", "bornel"),
             ("school", "camp", "chalet", "bunker", "square", "dead", "dead too", "stele", "stele too", "cross", "iron cross", "calvary",
              "monument", "milestone", "milestones", "kilometre")),
            (linear, ("pont neuf", "dam"), ("bridge", "arches", "wall")), ("construction_surfacique", ("pont neuf",), ("bridge",)),
            ("construction_ponctuelle", ("lighthouse",), ("mast",)), ("plan_d_eau", ("lake", "tour"), ("pond", "basin")),
            ("detail_hydrographique", ("falls",), ("fountain",)), (relief, ("pass", "island"), ()),
            ("lieu_dit_non_habite", (), ("horseshoe", "castle")), ("troncon_de_route", (), ("a11",)), ("cours_d_eau", (), ("eure",)),
        ):
            for key in good + bad:
                kept, _, wrong = self.judged([thing(key, layer)], route.is_landmark)
                self.assertEqual((len(kept), len(wrong)), (key in good, key in bad), (key, layer))

    def test_a_monument_a_view_a_bridge_water_and_a_relief_need_a_name(self):
        for key, layer in (("tower", "zone_d_activite_ou_d_interet"), ("dolmen", "zone_d_activite_ou_d_interet"), ("ruins", "zone_d_activite_ou_d_interet"),
                           ("view", "zone_d_activite_ou_d_interet"), ("pont neuf", "construction_lineaire"), ("dam", "construction_surfacique"),
                           ("lake", "plan_d_eau"), ("falls", "detail_hydrographique"), ("pass", "detail_orographique"), ("island", "detail_orographique")):
            words = self.IGN[key]
            self.assertEqual([route.is_landmark(thing(key, layer), words | {"toponyme": name}) for name in (words["toponyme"], None, "")], [True, False, False], key)

    def test_a_key_counts_once(self):
        kept, _, wrong = self.judged([thing("castle", "zone_d_habitation"), thing("castle", "zone_d_habitation", name="another")], route.is_landmark)
        self.assertEqual((len(kept), wrong), (1, ["another: castle is already declared"]))

    def test_the_ign_words_are_told_beside_the_declared_name(self):
        things = [thing("arches", "construction_lineaire"), thing("eure", "cours_d_eau")]
        self.assertEqual(self.judged(things, lambda *_: True)[1], {"my arches": "no name, Aqueduc", "my eure": "l'Eure, cours_d_eau"})
        self.assertEqual(self.judged([thing("house", "batiment")], route.is_landmark)[2], ["my house: no name, Indifférenciée in batiment does not count as a landmark"])


class Folder(Checked):
    """The check of a whole folder: what the IGN says of every declared thing decides what is measured."""

    def told(self, threads, landmarks, ign):
        with tempfile.TemporaryDirectory() as home:
            folder = Path(home) / "west-east"
            folder.mkdir()
            for path, value in {Path(home) / "noeuds.json": NODES, folder / "trace.json": {"points": self.points},
                                folder / "fils.json": {"threads": threads, "landmarks": landmarks, "towns": []}}.items():
                path.write_text(json.dumps(value))
            with patch.object(route, "features", lambda layer, where, name: [ign[where.split("'")[1]]]):
                return control_folder(folder)

    def river(self, start, end, name):
        return {"properties": {"toponyme": name}, "geometry": {**LINE, "coordinates": flat(self.points)[start:end]}}

    def test_a_refused_thing_is_told_and_not_measured(self):
        church = lambda x, y: {"properties": {"nature": "Eglise"}, "geometry": spot(x, y)}
        ign = {f"church {i}": church(*flat(self.points)[i]) for i in (40, 80, 120)} | {
            "eure": self.river(0, 61, "l'Eure"), "rails": self.river(0, 161, None), "house": {"properties": {"nature": "Indifférenciée"}, "geometry": spot(0, 0)}}
        landmarks = [thing(f"church {i}", "batiment") for i in (40, 80, 120)]
        _, wrong = self.told([thing("eure", "cours_d_eau", kind="watercourse"), thing("rails", "troncon_de_voie_ferree", kind="railway")], [*landmarks, thing("house", "batiment")], ign)
        self.assertEqual([w.partition("%")[2] or w for w in wrong], ["my rails: no name, troncon_de_voie_ferree in troncon_de_voie_ferree does not count as a railway",
                         "my house: no name, Indifférenciée in batiment does not count as a landmark", " of the route follows its threads, under 60%: less than 400 m away for 2 km at a stretch"])

    def test_a_route_along_woods_only_is_refused(self):
        ring = [*flat(self.points), *((x, y + 300) for x, y in reversed(flat(self.points)))]
        wood = {"properties": {"nature": "Forêt fermée de feuillus"}, "geometry": {"type": "Polygon", "coordinates": [[*ring, ring[0]]]}}
        facts, wrong = self.told([thing("oaks", "zone_de_vegetation", kind="wood"), thing("public", "foret_publique", kind="wood")], [], {"oaks": wood, "public": wood})
        self.assertEqual(facts["followed"], 0)
        self.assertEqual([w.rpartition(": ")[2] for w in wrong[:2]], ["a forest is a surface, not a line"] * 2)
        self.assertIn("0% of the route follows its threads", " / ".join(wrong))

    def test_one_river_in_several_objects_is_one_thread(self):
        pieces = [thing(key, "cours_d_eau", kind="watercourse") for key in ("a", "b")]
        for why, start, name, one in (("the same river", 4, "la Seine", True), ("another name", 4, "la Marne", False), ("no name", 4, None, False), ("the same name elsewhere", 5, "la Seine", False)):
            first = "la Seine" if name else None  # 1 km each, beside her for less than 2 km, but not together
            facts, _ = self.told(pieces, [], {"a": self.river(0, 5, first), "b": self.river(start, 9, name)})
            self.assertEqual([share > 0 for share in facts["threads"].values()], [one, one], why)

    def test_a_declared_thing_that_cannot_be_read_is_said(self):
        with patch.object(route, "features", side_effect=urllib.error.URLError("no route to host")), self.assertRaises(SystemExit) as stop:
            route.declared(thing("eure", "cours_d_eau"))
        for word in ("my eure", "cours_d_eau", "eure", "fabrique/bruts", "network"):
            self.assertIn(word, str(stop.exception))


class Building(unittest.TestCase):
    """make.py builds nothing of a route whose drawing does not pass."""

    def build(self, name, told):
        """How the two commands that build end, on a straight route. No building goes further than its first step."""
        with tempfile.TemporaryDirectory() as folder:
            lines = Path(folder) / "referentiel/lignes"
            (lines / name).mkdir(parents=True)
            files = {"noeuds.json": NODES, f"{name}/trace.json": {"points": wave(0)}, f"{name}/ligne.json": {"points": []}} | ({f"{name}/fils.json": told} if told else {})
            for path, value in files.items():
                (lines / path).write_text(json.dumps(value))
            started = AssertionError("the building started")
            ends = []
            for build in (lambda: make.make_line(name, False), lambda: make.make_ground(name, None, False, False)):
                with patch.object(make, "ROOT", Path(folder)), patch.object(make, "resample", side_effect=started), \
                        patch.object(make.tile, "tiles_along", side_effect=started), patch("builtins.print") as said:
                    with self.assertRaises((SystemExit, FileNotFoundError, AssertionError)) as stop:
                        build()
                ends.append((str(stop.exception), str(said.call_args_list)))
            return ends

    def test_a_route_that_fails_is_not_built(self):
        for end, _ in self.build("west-east", {"threads": [], "landmarks": [], "towns": []}):
            self.assertIn("straight ahead", end)

    def test_a_route_without_a_declaration_is_not_built(self):
        for end, _ in self.build("west-east", None):
            self.assertIn("fils.json", end)

    def test_an_older_line_is_built_and_the_reason_is_told(self):
        for end, said in self.build("lyon-valensole", None):
            self.assertEqual(end, "the building started")
            self.assertIn(route.OLDER["lyon-valensole"], said)


class Published(unittest.TestCase):
    """The routes of the network as they are in git, without the IGN."""

    def test_every_route_joins_its_nodes_and_keeps_the_rules_of_its_drawing(self):
        nodes, folders = json.loads((LINES / "noeuds.json").read_text()), [path.parent for path in LINES.glob("*/fils.json")]
        self.assertTrue(folders)
        for folder in folders:
            allowed = lambda stretch: any(start <= stretch[0]["s"] and stretch[-1]["s"] <= end for start, end, _ in ALLOWED.get(folder.name, []))
            line, _, wrong = drawn(folder.name, json.loads((folder / "trace.json").read_text())["points"], nodes, allowed)
            self.assertEqual(wrong, [], folder.name)
            told, built = json.loads((folder / "fils.json").read_text()), json.loads((folder / "ligne.json").read_text())
            self.assertEqual([[p[k] for k in ("s", "x", "y")] for p in built["points"]], [[p[k] for k in ("s", "x", "y")] for p in line], "ligne.json is not built from trace.json")
            for things in told["threads"], told["landmarks"]:
                self.assertEqual(len({t["key"] for t in things}), len(things), folder.name)

    def test_a_line_older_than_the_network_is_excused_with_a_reason(self):
        self.assertEqual({path.parent.name for path in LINES.glob("*/trace.json")} - {path.parent.name for path in LINES.glob("*/fils.json")}, set(route.OLDER))
        self.assertEqual([name for name, reason in route.OLDER.items() if reason], ["lyon-valensole"])  # closed: a route of the network has no excuse


if __name__ == "__main__":
    unittest.main()
