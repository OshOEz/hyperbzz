import io
import tempfile
import unittest
from array import array
from email.message import Message
from pathlib import Path
from unittest.mock import patch

from fabrique import ign

ERROR = b'<?xml version="1.0"?>\n<ServiceExceptionReport version="1.3.0" xmlns="http://www.opengis.net/ogc"><ServiceException/></ServiceExceptionReport>'
OWS_ERROR = b'<ows:ExceptionReport xmlns:ows="http://www.opengis.net/ows/1.1"/>'
ANSWERS = (
    ("feed.xml", b"<?xml version='1.0'?>\n<feed xmlns='http://www.w3.org/2005/Atom'/>", "application/atom+xml"),
    ("trees.json", b'{"type":"FeatureCollection","features":[{"id":"a"}]}', "application/json;charset=UTF-8"),
    ("relief.bil", b"\0\0\0\0", "image/x-bil;bits=32"),
    ("photo.jpg", b"\xff\xd8\xff\xe0", "image/jpeg"),
)


def answer(data, kind):
    out = io.BytesIO(data)
    out.headers = Message()
    out.headers["Content-Type"] = kind
    return out


class Get(unittest.TestCase):
    def get(self, data, kind, name):
        """What get() gives or raises, and the files it leaves in its cache."""
        with tempfile.TemporaryDirectory() as folder, patch.object(ign, "RAW", Path(folder)), \
                patch("urllib.request.urlopen", lambda *a, **k: answer(data, kind)), patch("time.sleep"):
            try:
                result = ign.get("https://ign.test/feed?zone=D004", name)
            except RuntimeError as error:
                result = error
            return result, len(list(Path(folder).iterdir()))

    def test_what_was_asked_is_cached(self):
        for name, data, kind in ANSWERS:
            self.assertEqual(self.get(data, kind, name), (data, 1))

    def test_anything_else_is_never_cached_and_the_error_names_the_request(self):
        for name, good, _ in ANSWERS:
            for data, kind in ((ERROR, "text/xml"), (OWS_ERROR, "application/atom+xml"), (ERROR, "text/plain"), (b"<html>busy</html>", "text/html"),
                               (b'{"error":"busy"}', "application/json"), (good, "text/html")):
                error, files = self.get(data, kind, name)
                self.assertIsInstance(error, RuntimeError, (name, data, kind))
                self.assertIn("https://ign.test/feed?zone=D004", str(error))
                self.assertEqual(files, 0)

    def test_an_empty_answer_is_never_cached(self):
        nothing = b'{"type":"FeatureCollection","features":[],"totalFeatures":0}'  # true in many places: given, and asked again next time
        self.assertEqual(self.get(nothing, "application/json", "trees.json"), (nothing, 0))
        for name, _, kind in ANSWERS:
            error, files = self.get(b"", kind, name)
            self.assertIsInstance(error, RuntimeError, name)
            self.assertEqual(files, 0)

    def test_a_raster_without_any_data_is_given_and_never_kept_nor_read_from_the_cache(self):
        nothing, half = array("f", [-9999] * 4).tobytes(), array("f", [-9999, -9999, 0, 7]).tobytes()  # a place that IGN may publish one day
        self.assertEqual(self.get(nothing, "image/x-bil", "canopy.bil"), (nothing, 0))
        self.assertEqual(self.get(half, "image/x-bil", "canopy.bil"), (half, 1))
        none = b'{"type":"FeatureCollection","features":[]}'
        for name, kept, fresh, kind in (("canopy.bil", nothing, half, "image/x-bil"), ("lidar.json", none, ANSWERS[1][1], "application/json")):
            with tempfile.TemporaryDirectory() as folder, patch.object(ign, "RAW", Path(folder)), patch("time.sleep"):
                with patch.object(ign, "empty", lambda *a: False), patch("urllib.request.urlopen", lambda *a, **k: answer(kept, kind)):
                    ign.get("https://ign.test/a", name)  # as kept by an older version
                with patch("urllib.request.urlopen", lambda *a, **k: answer(fresh, kind)):
                    self.assertEqual(ign.get("https://ign.test/a", name), fresh)
                with patch("urllib.request.urlopen", side_effect=AssertionError("asked again")):
                    self.assertEqual(ign.get("https://ign.test/a", name), fresh)

    def test_an_empty_raster_is_asked_twice_before_it_is_believed(self):
        nothing, full = array("f", [-9999] * 4).tobytes(), array("f", [1, 2, 3, 4]).tobytes()  # a failure of the service looks like a hole
        for answers, given, files in (([nothing, full], full, 1), ([nothing, nothing], nothing, 0), ([full], full, 1)):
            with tempfile.TemporaryDirectory() as folder, patch.object(ign, "RAW", Path(folder)), patch("time.sleep"), \
                    patch("urllib.request.urlopen", side_effect=[answer(data, "image/x-bil") for data in answers]) as asked:
                self.assertEqual(ign.get("https://ign.test/a", "canopy.bil"), given)
                self.assertEqual((asked.call_count, len(list(Path(folder).iterdir()))), (len(answers), files))

    def test_a_raster_cut_short_is_an_error_and_is_never_cached(self):
        whole = array("f", [1, 2, 3, 4]).tobytes()
        with tempfile.TemporaryDirectory() as folder, patch.object(ign, "RAW", Path(folder)), patch("time.sleep"), \
                patch("urllib.request.urlopen", side_effect=[answer(whole[:8], "image/x-bil"), answer(whole, "image/x-bil")]):
            with self.assertRaisesRegex(RuntimeError, "8 bytes instead of 16"):
                ign.grid("RELIEF", 0, 0, 2, 2, 1, 0, "relief.bil")
            self.assertEqual(list(ign.grid("RELIEF", 0, 0, 2, 2, 1, 0, "relief.bil")), [1, 2, 3, 4])  # the next run is not blocked


if __name__ == "__main__":
    unittest.main()
