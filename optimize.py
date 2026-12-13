"""Generate production web assets in a fresh directory, leaving sources intact."""
import io
import re
import shutil
import subprocess
import sys
from pathlib import Path

import brotli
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
index.write_text(html)
# HTML and CSS are rewritten by Go at startup. Only precompress stable bodies.
for path in list(out.rglob("*")):
    if path.suffix in {".js", ".json", ".svg"}:
        encoded = brotli.compress(path.read_bytes(), quality=10)
        if len(encoded) < path.stat().st_size:
            path.with_name(path.name + ".br").write_bytes(encoded)
