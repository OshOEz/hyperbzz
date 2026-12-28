"""IGN public services (Géoplateforme). Raw answers are cached in fabrique/bruts/, which is not in git."""
import hashlib, json, time, urllib.parse, urllib.request
from array import array
from pathlib import Path

RAW = Path(__file__).parent / "bruts"
AGENT = {"User-Agent": "ign-client/1.0"}  # Python's default agent is refused by some of these services
# what an answer must be, by the extension of its name in the cache: its type, and a mark near its start
EXPECTED = {".json": ("application/json", b'"FeatureCollection"'), ".xml": ("application/atom+xml", b"<feed"),
            ".bil": ("image/x-bil", b""), ".jpg": ("image/jpeg", b"\xff\xd8")}
NO_DATA = -100  # a raster says -9999 or -99999 where it has nothing; no place in France is that low
PAUSE = 5  # choice of the agent: seconds before an empty raster is asked again, a failure of the service looks like a hole

last_call = 0.0


def empty(data, name):
    """Nothing there: often true, sometimes a failure of the service, or a place that IGN has not published yet.
    Kept, such an answer would last until someone deletes the file."""
    return max(array("f", data)) < NO_DATA if name.endswith(".bil") else b'"features":[]' in data


def get(url, name, size=None):
    """Cached GET, at most one request per second. The cache follows the address: another line never reads old answers.
    `size`: the bytes expected, where they are known."""
    path = RAW / f"{name}-{hashlib.sha1(url.encode()).hexdigest()[:10]}"
    if path.exists() and not empty(data := path.read_bytes(), name):
        return data
    data = ask(url, name, size)
    if name.endswith(".bil") and empty(data, name):
        time.sleep(PAUSE)
        data = ask(url, name, size)
    if not empty(data, name):
        path.parent.mkdir(exist_ok=True)
        partial = path.with_name(path.name + ".partial")
        partial.write_bytes(data)
        partial.rename(path)
    return data


def ask(url, name, size):
    global last_call
    time.sleep(max(0, last_call + 1.1 - time.time()))
    last_call = time.time()
    with urllib.request.urlopen(urllib.request.Request(url, headers=AGENT), timeout=120) as r:
        data, kind = r.read(), r.headers.get_content_type()
    expected, mark = EXPECTED[Path(name).suffix]
    if kind != expected or not data or mark not in data[:1000]:  # some errors come with status 200
        raise RuntimeError(f"{name}, {url}: {data[:500]!r}")
    if size and len(data) != size:  # cut short, and nothing else says it
        raise RuntimeError(f"{name}, {url}: {len(data)} bytes instead of {size}")
    return data


def grid(layer, x0, y0, w, h, step, half, name):
    """Float raster, first row = north. half > 0 puts pixel centres on the edges of the rectangle."""
    cols, rows = round((w + 2 * half) / step), round((h + 2 * half) / step)
    values = array("f", get(
        "https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&STYLES=&CRS=EPSG:2154"
        f"&BBOX={x0 - half},{y0 - half},{x0 + w + half},{y0 + h + half}&LAYERS={layer}"
        f"&FORMAT=image/x-bil;bits=32&WIDTH={cols}&HEIGHT={rows}", name, cols * rows * 4))
    assert len(values) == cols * rows, f"{name}: {len(values)} values instead of {cols * rows}"
    return values


def features(layer, where, name, only=""):
    """Every object of a layer that a CQL filter keeps, in Lambert-93, or its `only` attribute without its shape.
    The service sends 5,000 at most per answer."""
    found = {}
    layer += f"&PROPERTYNAME={only}" if only else ""
    while True:
        page = json.loads(get(
            "https://data.geopf.fr/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&OUTPUTFORMAT=application/json"
            f"&SRSNAME=EPSG:2154&TYPENAMES={layer}&COUNT=5000&STARTINDEX={len(found)}"
            f"&CQL_FILTER={urllib.parse.quote(where)}", f"{name}-{len(found)}.json"))
        found |= {f["id"]: f for f in page["features"]}
        if len(found) >= page["totalFeatures"] or not page["features"]:
            assert len(found) == page["totalFeatures"], f"{name}: objects lost while paging"
            return list(found.values())
