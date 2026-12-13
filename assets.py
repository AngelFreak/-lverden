"""Generate Rust routes with precompressed bodies and cache keys."""
import gzip
import hashlib
import json
import re
import sys
from pathlib import Path

import brotli

source, out = map(Path, sys.argv[1:])
out.mkdir(parents=True, exist_ok=True)
types = {".png": "image/png", ".ico": "image/x-icon", ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
         ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml",
         ".json": "application/json", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8"}
files = {}
for path in sorted(source.rglob("*")):
    name = path.relative_to(source)
    if path.suffix in types and not any(part.startswith(".") for part in name.parts):
        files[name.as_posix()] = path.read_bytes()


def digest(data):
    return hashlib.sha256(data).hexdigest()[:24]


def version(name):
    return "?v=" + digest(files[name])


# Resolve fonts before the CSS, then the HTML (including deferred data-src).
for name in files:
    if name.startswith("css/"):
        for font in (f for f in files if f.startswith("fonts/")):
            files[name] = files[name].replace(font.encode(), (font + version(font)).encode())


def fingerprint(match):
    name = match[1]
    if name in ("/privacy", "/_fjord/consent.js", "/manifest.json", "/apple-touch-icon.png"):
        return match[0]
    if name not in files:
        raise ValueError(f"Unknown asset: {name}")
    return match[0][:-1] + version(name) + '"'


html = files["index.html"].decode()
files["index.html"] = re.sub(r'(?:href|src)="([a-zA-Z0-9_./-]+)"', fingerprint, html).encode()
files["health"] = b"ok"


def representation(name, data):
    path = out / name
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)
    return f'Variant {{ data: include_bytes!("{name}"), etag: "\\"{digest(data)}\\"" }}'


with (out / "routes.rs").open("w") as routes:
    print("fn lookup(path: &str) -> Option<Asset> { match path {", file=routes)
    for name, data in files.items():
        ext = Path(name).suffix
        mime = "application/manifest+json" if name == "manifest.json" else types[ext] if ext else "text/plain"
        paths = ["/" + name]
        immutable = "false"
        if name == "index.html":
            paths.append("/")
        elif name != "health":
            paths.append("/" + name + version(name))
            immutable = f'path == "{paths[-1]}"'
        variants = [representation(name, data)]
        if ext == ".woff2" or len(data) < 128:
            variants.extend(["None", "None"])
        else:
            for suffix, encoded in [(".br", brotli.compress(data, quality=10)),
                                    (".gz", gzip.compress(data, mtime=0))]:
                variants.append("Some(" + representation(name + suffix, encoded) + ")"
                                if len(encoded) < len(data) else "None")
        raw, br, gz = variants
        keys = " | ".join(map(json.dumps, paths))
        print(f'{keys} => Some(Asset {{ mime: "{mime}", raw: {raw}, br: {br}, gz: {gz}, '
              f'immutable: {immutable} }}),', file=routes)
    print("_ => None } }", file=routes)
