import math
import unittest

from fabrique.geometry import lambert93
from fabrique.route import control, longest_straight

WEST, EAST = [2.0, 48.0], [2.4, 48.0]  # 29.8 km apart
NODES = {"west": {"name": "West", "point": WEST}, "east": {"name": "East", "point": EAST}}
LINE = {"type": "LineString"}


def wave(height=0.012, points=121):
    """A route that winds from one node to the other: ten arches, a point every 400 m or so."""
    out = [[2 + 0.4 * i / (points - 1), 48 + height * math.sin(10 * math.pi * i / (points - 1)), None] for i in range(points)]
    return [[*WEST, "West"], *out[1:-1], [*EAST, "East"]]


def flat(points):
    return [lambert93(lon, lat) for lon, lat, _ in points]


def spot(x, y):
    return {"type": "Point", "coordinates": [x, y]}


class Route(unittest.TestCase):
    def setUp(self):
        self.points = wave()
        self.threads = [("the river", {**LINE, "coordinates": flat(self.points)})]
        self.landmarks = [(f"mark {i}", spot(*flat(self.points)[i])) for i in (20, 60, 100)]

    def wrong(self, points=None, threads=None, landmarks=None, towns=()):
        given = lambda value, normal: normal if value is None else value
        return " / ".join(control("west-east", given(points, self.points), NODES, given(threads, self.threads), given(landmarks, self.landmarks), towns)[1])

    def test_a_route_that_follows_its_river_passes(self):
        facts, wrong = control("west-east", self.points, NODES, self.threads, self.landmarks, [])
        self.assertEqual(wrong, [])
        self.assertEqual((facts["followed"], [name for name, _, _ in facts["landmarks"]]), (1, ["mark 20", "mark 60", "mark 100"]))
        self.assertTrue(1.15 < facts["ratio"] < 1.6)

    def test_the_ends_are_the_nodes_to_the_digit(self):
        self.assertIn("end", self.wrong(points=[*self.points[:-1], [2.40001, 48.0, "East"]]))
        self.assertIn("start", self.wrong(points=[[2.00001, 48.0, "West"], *self.points[1:]]))

    def test_an_unknown_node_is_said(self):
        self.assertIn("noeuds.json", " / ".join(control("west-north", self.points, NODES, self.threads, self.landmarks, [])[1]))

    def test_a_straight_flight_is_refused_even_cut_in_small_pieces(self):
        for points in (wave(0), [self.points[0], *self.points[8:]]):
            self.assertIn("straight", self.wrong(points=points))

    def test_a_route_too_short_or_too_long_is_refused(self):
        for height in (0.004, 0.03):
            self.assertIn("as the crow flies", self.wrong(points=wave(height)))

    def test_a_route_away_from_its_threads_is_refused(self):
        aside = [("the river", {**LINE, "coordinates": [(x, y + 5000) for x, y in flat(self.points)]})]
        half = [("the river", {**LINE, "coordinates": flat(self.points)[:61]})]
        for threads in ([], aside, half):
            self.assertIn("threads", self.wrong(threads=threads))

    def test_a_town_is_left_out_of_the_share_that_follows_a_thread(self):
        half = [("the river", {**LINE, "coordinates": flat(self.points)[:61]})]
        self.assertEqual(self.wrong(threads=half, towns=[["mark 60", "mark 100"]]), "")
        self.assertIn("mark 99", self.wrong(threads=half, towns=[["mark 60", "mark 99"]]))

    def test_a_landmark_too_far_is_refused(self):
        x, y = flat(self.points)[60]
        self.assertIn("far away: 4", self.wrong(landmarks=[*self.landmarks, ("far away", spot(x + 280, y + 340))]))

    def test_a_landmark_is_where_its_middle_is(self):
        x, y = flat(self.points)[60]
        near_edge = {"type": "MultiPolygon", "coordinates": [[[[x, y], [x + 2000, y], [x + 2000, y + 2000], [x, y + 2000], [x, y]]]]}
        self.assertIn("park", self.wrong(landmarks=[*self.landmarks, ("park", near_edge)]))

    def test_the_rhythm_counts_both_ends(self):
        self.assertIn("nothing for", self.wrong(landmarks=self.landmarks[:1]))
        self.assertIn("a landmark every", self.wrong(landmarks=self.landmarks[:1]))
        self.assertIn("nothing for", self.wrong(landmarks=[]))


class Straight(unittest.TestCase):
    def test_a_bend_of_three_degrees_starts_a_new_run(self):
        turn = lambda degrees: [(0, 0), (1500, 0), (1500 + 1500 * math.cos(math.radians(degrees)), 1500 * math.sin(math.radians(degrees)))]
        self.assertAlmostEqual(longest_straight(turn(2.5))[0], 3000)
        self.assertAlmostEqual(longest_straight(turn(3.5))[0], 1500)

    def test_a_long_slow_curve_is_not_straight(self):
        x = y = 0
        path = [(0, 0)]
        for i in range(60):
            x, y = x + 500 * math.cos(math.radians(1.2 * i)), y + 500 * math.sin(math.radians(1.2 * i))
            path.append((x, y))
        self.assertLessEqual(longest_straight(path)[0], 2000)


if __name__ == "__main__":
    unittest.main()
