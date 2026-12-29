import math
import unittest

from fabrique.line import spots

FLAT = [[100.0] * 101 for _ in range(101)]
box = lambda x0, y0, x1, y1: [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]  # open, as in a decoded tile


def roof(x, y, height=6, side=8):
    return {"kind": "Indifférenciée/Résidentiel", "height": height}, [box(x - side / 2, y - side / 2, x + side / 2, y + side / 2)]


def water(ring, persistence="Permanent"):
    return {"kind": "Ecoulement naturel", "persistence": persistence}, [ring]


def world(relief=FLAT, **layers):
    return {"relief": relief, "buildings": [], "water_areas": [], "woods": [], "roads": [], "trees": []} | layers


def found(z=112, tiles=None, **layers):
    """The spots of a line that runs east 500 m north of the corner of its first tile, over a flat ground at 100 m."""
    line = [{"s": s, "x": 3000 + s, "y": 7500, "z": z} for s in range(0, 2001, 100)]
    return spots(line, tiles or {(3, 7): world(**layers), (4, 7): world()})


class Spots(unittest.TestCase):
    def test_a_roof_from_15_to_60_m_is_kept(self):
        self.assertEqual(found(buildings=[roof(300, 540)]), [{"id": "roof-3300-7540", "s": 300, "x": 3300, "y": 7540, "z": 106, "kind": "roof"}])
        for away in (10, 80):
            self.assertEqual(found(buildings=[roof(300, 500 + away)]), [])

    def test_a_roof_behind_a_higher_one_is_not_kept(self):
        wall = roof(300, 520, height=11)
        self.assertEqual([p["y"] for p in found(buildings=[roof(300, 545), wall])], [7520])
        self.assertEqual(found(z=112, buildings=[roof(300, 545), roof(300, 513, height=11)]), [])
        self.assertEqual(len(found(z=140, buildings=[roof(300, 545), roof(300, 513, height=11)])), 1)  # she flies higher: she sees it

    def test_what_hides_may_stand_in_the_next_tile_or_be_the_ground_or_a_wood(self):
        far_side = {(3, 7): world(buildings=[roof(990, 545, side=4)]), (4, 7): world()}
        self.assertEqual(len(found(tiles=far_side)), 1)
        far_side[4, 7] = world(buildings=[({"kind": "", "height": 11}, [box(-14, 508, 6, 518)])])
        self.assertEqual(found(tiles=far_side), [])
        ridge = [[111.0 if r == 48 else 100.0] * 101 for r in range(101)]  # 20 m north of the line
        self.assertEqual(found(relief=ridge, buildings=[roof(300, 545)]), [])
        self.assertEqual(found(woods=[({"height": 11}, [box(200, 510, 400, 530)])], buildings=[roof(300, 545)]), [])

    def test_a_wood_hides_nothing_where_it_goes_over_the_water(self):
        wood, river = ({"height": 11}, [box(200, 510, 400, 530)]), water(box(200, 501, 400, 539), "Intermittent")
        self.assertEqual([len(found(woods=[wood], buildings=[roof(300, 545)], water_areas=more)) for more in ([], [river])], [0, 1])

    def test_a_roof_without_a_height_or_with_a_yard_in_its_middle_is_left_out(self):
        yard = ({"kind": "", "height": 6}, [box(290, 530, 310, 550), box(295, 535, 305, 545)])
        self.assertEqual(found(buildings=[roof(300, 540, height=0), yard]), [])

    def test_a_lone_tree_is_a_spot_at_its_top(self):
        self.assertEqual(found(trees=[(600.5, 470.5, 9)]), [{"id": "tree-3600-7470", "s": 600.5, "x": 3600.5, "y": 7470.5, "z": 109, "kind": "tree"}])

    def test_a_false_tree_is_no_spot(self):
        lake, bridge = water(box(500, 520, 700, 600), "Intermittent"), ({"kind": "", "width": 6, "level": "1"}, [[(500, 540), (700, 540)]])
        tree = lambda **more: len(found(trees=[(600.5, 540.5, 9)], **more))
        self.assertEqual([tree(), tree(water_areas=[lake]), tree(roads=[bridge])], [1, 0, 0])
        self.assertEqual(tree(roads=[({**bridge[0], "level": "Gué ou radier"}, bridge[1])]), 1)
        self.assertEqual([len(found(z=160, trees=[(600.5, 540.5, tall)])) for tall in (42, 42.5)], [1, 0])

    def test_a_bank_is_on_the_dry_side_of_a_real_shore(self):
        # the river fills the south of the tile, in two pieces: neither their seam nor the edge of the tile is a shore
        pieces = [water(box(0, 0, 500, 530)), water(box(500, 0, 1000, 530))]
        banks = found(water_areas=pieces)
        self.assertEqual({(p["kind"], p["y"], p["z"]) for p in banks}, {("bank", 7532, 100)})
        self.assertGreater(len(banks), 3)
        self.assertEqual(found(water_areas=[water(box(0, 0, 500, 530), "Intermittent")]), [])

    def test_one_spot_every_200_m_at_most_the_first_one_seen(self):
        trees = [(x + 0.5, 530, 9) for x in range(10, 1000, 30)]
        places = [p["s"] for p in found(trees=trees)]
        self.assertEqual(places, [10.5, 220.5, 430.5, 640.5, 850.5])

    def test_heights_follow_the_slope(self):
        slope = [[100 + c / 10 for c in range(101)] for _ in range(101)]
        self.assertTrue(math.isclose(found(relief=slope, buildings=[roof(300, 540)])[0]["z"], 109))


if __name__ == "__main__":
    unittest.main()
