# Sources and dates of the tiles of a line: near, then far
import json, collections, sys
i = json.load(open("referentiel/lignes/paris-sens/carreaux.json"))
o = json.load(open("referentiel/lignes/chartres-paris/carreaux.json"))
for folder, k in (("carreaux", "tiles"), ("lointain", "far")):
    c = collections.defaultdict(list); size = 0
    for key in i[k]:
        t = open(f"referentiel/{folder}/{key}.json").read(); size += len(t.encode())
        for s in json.loads(t)["sources"]: c[s].append(key)
    print(folder, len(i[k]), "shared", len(set(i[k]) & set(o[k])), "bytes", size)
    for s in sorted(c): print("  ", s, len(c[s]), c[s][:3])
