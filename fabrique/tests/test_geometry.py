import math
import unittest

from fabrique.geometry import area, clip_line, convergence, inside, lambert93, meet, outlines, simplify


class Geometry(unittest.TestCase):
    def test_lambert93_finds_its_control_points(self):
        self.assertLess(math.dist(lambert93(3, 46.5), (700000, 6600000)), 0.01)  # origin of EPSG:2154
        self.assertLess(math.dist(lambert93(5.98, 43.84), (939628, 6309077)), 5)  # E2, section 9

    def test_convergence_is_the_way_true_north_leans_on_the_grid(self):
        (x, y), (north_x, north_y) = lambert93(5.98, 43.84), lambert93(5.98, 43.85)
        self.assertAlmostEqual(convergence(x, y), -math.degrees(math.atan2(north_x - x, north_y - y)), places=3)
        self.assertGreater(convergence(x, y), 2)

    def test_clip_line_cuts_at_the_edges_and_splits(self):
        self.assertEqual(clip_line([(-5, 5), (5, 5), (15, 5)], 10, 10), [[(0, 5), (5, 5), (10, 5)]])
        self.assertEqual(clip_line([(2, -1), (2, 1), (4, 1), (4, -1)], 10, 10), [[(2, 0), (2, 1), (4, 1), (4, 0)]])
        self.assertEqual(len(clip_line([(2, 5), (2, 15), (4, 15), (4, 5)], 10, 10)), 2)
        self.assertEqual(clip_line([(-5, 5), (-1, 5)], 10, 10), [])

    def test_simplify_keeps_corners_only(self):
        self.assertEqual(simplify([(0, 0), (5, 0.1), (10, 0), (10, 10)], 0.5), [(0, 0), (10, 0), (10, 10)])

    def test_meet_gives_the_share_of_the_first_segment(self):
        self.assertAlmostEqual(meet((0, 0), (10, 0), (4, -1), (4, 1)), 0.4)
        self.assertIsNone(meet((0, 0), (10, 0), (12, -1), (12, 1)))
        self.assertIsNone(meet((0, 0), (10, 0), (0, 1), (10, 1)))

    def test_inside_honours_holes(self):
        rings = [[(0, 0), (10, 0), (10, 10), (0, 10), (0, 0)], [(4, 4), (6, 4), (6, 6), (4, 6), (4, 4)]]
        self.assertTrue(inside((2, 2), rings))
        self.assertFalse(inside((5, 5), rings))
        self.assertFalse(inside((12, 5), rings))

    def test_outlines_turn_around_what_is_wet(self):
        self.assertEqual([set(ring) for ring in outlines({(0, 0)})], [{((0, 0), p) for p in ((1, 0), (0, 1), (-1, 0), (0, -1))}])
        block = {(x, y) for x in range(5) for y in range(5)}
        middles = [[((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) for a, b in ring] for ring in outlines(block - {(2, 2)})]
        self.assertEqual(sorted(map(area, middles)), [-0.5, 24.5])  # a hole runs the other way
        self.assertEqual(len(outlines({(0, 0), (1, 1)})), 1)  # two wet points across a cell are joined


if __name__ == "__main__":
    unittest.main()
