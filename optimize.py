"""Generate production web assets in a fresh directory, leaving sources intact."""
import io
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont


def bundle(html, pattern, target):
    paths = re.findall(pattern, html)
    if not paths:
        raise ValueError(f"No inputs for {target}")
    sources = [out / path for path in paths]
    sep = "\n;\n" if target.suffix == ".js" else "\n"
    body = sep.join(source.read_text() for source in sources)
    result = subprocess.run(
        ["esbuild", "--minify", "--charset=utf8", "--target=es2020",
         "--loader=" + target.suffix[1:]], input=body.encode(), stdout=subprocess.PIPE, check=True)
    for source in sources:
        source.unlink()
    target.write_bytes(result.stdout)
    link = str(target.relative_to(out))
    return re.sub(pattern, lambda m: m[0].replace(m[1], link) if m[1] == paths[0] else "", html)


def pack_map(path):
    """Store the source's exact thousandths of a degree as successive offsets."""
    data = json.loads(path.read_text())
    for feature in data["features"]:
        geometry = feature["geometry"]
        parts = geometry["coordinates"]
        if geometry["type"] == "Polygon":
            parts = [parts]
        elif geometry["type"] != "MultiPolygon":
            raise ValueError("Unsupported map geometry")
        for polygon in parts:
            for ring in polygon:
                a = b = 0
                offsets = []
                for x, y in ring:
                    i, j = round(x * 1000), round(y * 1000)
                    if (i / 1000, j / 1000) != (x, y):
                        raise ValueError("New geography requires higher precision")
                    offsets.extend((i - a, j - b))
                    a, b = i, j
                ring[:] = offsets
    target = path.with_suffix(".delta.json")
    target.write_text(json.dumps(data, separators=(",", ":"), ensure_ascii=False))
    path.unlink()
    return target.name


out = Path(sys.argv[1])
shutil.copytree("web", out, ignore=shutil.ignore_patterns(".*"))
index = out / "index.html"
html = index.read_text()
text = "".join(p.read_text() for p in out.rglob("*")
               if p.suffix in {".js", ".css", ".html", ".json", ".svg"})
text += "ÆØÅæøåÄÖÜäöüéÉß–—…’“”−×°→↑↓\u00a0\u202f"
chars = set(range(32, 127)) | set(map(ord, text + text.upper() + text.lower()))
for path in out.glob("fonts/*.woff2"):
    font = TTFont(path, recalcTimestamp=False)
    required = chars.intersection(font.getBestCmap())
    if path.name.endswith("-latin.woff2"):
        required.update(map(ord, "ÆØÅæøå0123456789"))
    sub = subset.Subsetter()
    sub.populate(unicodes=required)
    sub.subset(font)
    buf = io.BytesIO()
    font.save(buf)
    if required.difference(TTFont(buf).getBestCmap()):
        raise ValueError(f"Missing characters in {path}")
    if len(buf.getvalue()) < path.stat().st_size:
        path.write_bytes(buf.getvalue())

html = bundle(html, r'<script defer src="(js/[^"]+\.js)"></script>', out / "js/site.js")
# Keep fonts and Leaflet separate to preserve cascade order and relative URLs.
html = bundle(html, r'<link rel="stylesheet" href="(css/(?!fonts\.css)[^"]+\.css)" />', out / "css/site.css")
geo = out / "vendor/countries-50m.json"
index.write_text(html.replace(geo.name, pack_map(geo)))
