# Copies the converted photos into the site repo and registers them in images.manifest.json.
# Run in PowerShell:  python add_to_repo.py
# Safe to run again: existing entries are kept, only new images are added.
import os, re, json, shutil
from PIL import Image

HOME = os.path.expanduser("~")
SRC = os.path.join(HOME, "Desktop", "site-images")
REPO = os.path.join(HOME, "Documents", "farc-worlds-in-two-languages")
DST = os.path.join(REPO, "src", "assets", "projects")
MANIFEST = os.path.join(DST, "images.manifest.json")

with open(MANIFEST, encoding="utf-8") as fh:
    manifest = json.load(fh)

groups = {}
for f in sorted(os.listdir(SRC)):
    m = re.fullmatch(r"(r\d{4}-\d{2}b?)-(\d+)\.webp", f)
    if m:
        groups.setdefault(m.group(1), []).append((int(m.group(2)), f))

added = 0
for name, files in sorted(groups.items()):
    if name in manifest:
        print("skip (already registered):", name)
        continue
    files.sort()
    variants = []
    for width, f in files:
        shutil.copyfile(os.path.join(SRC, f), os.path.join(DST, f))
        with Image.open(os.path.join(SRC, f)) as im:
            w, h = im.size
        variants.append({"file": f, "width": w, "height": h, "bytes": os.path.getsize(os.path.join(SRC, f))})
    with Image.open(os.path.join(SRC, files[-1][1])) as big:
        r, g, b = big.convert("RGB").resize((1, 1), Image.BOX).getpixel((0, 0))
    manifest[name] = {
        "aspect": "6250/3519",
        "maxWidth": variants[-1]["width"],
        "dominantColor": "#%02x%02x%02x" % (r, g, b),
        "variants": variants,
    }
    added += 1

with open(MANIFEST, "w", encoding="utf-8", newline="\n") as fh:
    json.dump(manifest, fh, indent=2, ensure_ascii=False)
    fh.write("\n")
print("added", added, "images; manifest now has", len(manifest), "entries")