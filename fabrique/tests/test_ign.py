import io
import tempfile
import unittest
from email.message import Message
from pathlib import Path
from unittest.mock import patch

from fabrique import ign

ERROR = b'<?xml version="1.0"?>\n<ServiceExceptionReport version="1.3.0" xmlns="http://www.opengis.net/ogc"><ServiceException/></ServiceExceptionReport>'
OWS_ERROR = b'<ows:ExceptionReport xmlns:ows="http://www.opengis.net/ows/1.1"/>'


def answer(data, kind):
    out = io.BytesIO(data)
    out.headers = Message()
    out.headers["Content-Type"] = kind
    return out


class Get(unittest.TestCase):
    def get(self, data, kind, **more):
        """What get() gives or raises, and the files it leaves in its cache."""
        with tempfile.TemporaryDirectory() as folder, patch.object(ign, "RAW", Path(folder)), \
                patch("urllib.request.urlopen", lambda *a, **k: answer(data, kind)), patch("time.sleep"):
            try:
                result = ign.get("https://ign.test/feed?zone=D004", "feed", **more)
            except RuntimeError as error:
                result = error
            return result, len(list(Path(folder).iterdir()))

    def test_a_feed_is_cached_when_xml_is_expected(self):
        self.assertEqual(self.get(b"<feed/>", "application/atom+xml", xml=True), (b"<feed/>", 1))

    def test_an_error_document_is_never_cached_and_the_error_names_the_request(self):
        for data, kind, more in ((ERROR, "text/xml", {"xml": True}), (OWS_ERROR, "text/xml", {"xml": True}), (ERROR, "text/plain", {}), (ERROR, "text/xml", {})):
            error, files = self.get(data, kind, **more)
            self.assertIsInstance(error, RuntimeError, (data, kind, more))
            self.assertIn("https://ign.test/feed?zone=D004", str(error))
            self.assertEqual(files, 0)


if __name__ == "__main__":
    unittest.main()
