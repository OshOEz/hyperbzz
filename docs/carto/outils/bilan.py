"""What a finished route weighs and where it comes from, for its sources.md and its PR. Run it from the tree of the route:

    python3 <kit>/docs/carto/outils/bilan.py dieppe-rouen
"""
import json, subprocess, sys
from collections import defaultdict
from pathlib import Path

DATA = Path.cwd() / "referentiel"
name = sys.argv[1]
line, index = (json.loads((DATA / "lignes" / name / f"{file}.json").read_text()) for file in ("ligne", "carreaux"))
km, brought = line["length"] / 1000, 0
print(f"{name}: {km:.1f} km, flight {min(p['z'] for p in line['points']):.0f} to {max(p['z'] for p in line['points']):.0f} m")
for folder, kind in ("carreaux", "tiles"), ("lointain", "far"):
    there = set(subprocess.run(["git", "ls-tree", "--name-only", "origin/dev", f"referentiel/{folder}/"], capture_output=True, text=True, check=True).stdout.split())
    sizes = {key: (DATA / folder / f"{key}.json").stat().st_size for key in index[kind]}
    new = [key for key in sizes if f"referentiel/{folder}/{key}.json" not in there]
    brought += sum(sizes[key] for key in new)
    print(f"{folder}: {len(sizes)}, {sum(sizes.values()) / 1e6:.1f} MB, of which {len(new)} are not in origin/dev, {sum(sizes[key] for key in new) / 1e6:.1f} MB")
    cited = defaultdict(list)
    for key in sizes:
        for source in json.loads((DATA / folder / f"{key}.json").read_text())["sources"]:
            cited[source].append(key)
    for source, keys in sorted(cited.items()):
        print(f"  {source}: {len(keys)}, such as {keys[0]}")
print(f"what the route brings to dev: {brought / 1e6:.1f} MB, {brought / 1e6 / km:.2f} MB per km")
