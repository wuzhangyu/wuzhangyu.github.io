# Make small thumbnails for the album wall: assets/photos/*.webp -> assets/photos/thumb/*.webp
# The album shows the thumbnail; clicking still opens the full photo (data-src).
# Only (re)builds a thumbnail when it is missing or older than the photo. Needs Pillow (pip install pillow).
#   python tools/make-thumbs.py          build missing / outdated thumbnails
#   python tools/make-thumbs.py --force  rebuild all
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "photos"
DST = SRC / "thumb"
BOX = (600, 800)      # max width x height: wall columns are ~260px wide, stacks are 190px tall (x2 for retina)
QUALITY = 74

def main():
    force = "--force" in sys.argv
    DST.mkdir(exist_ok=True)
    made = skipped = 0
    before = after = 0
    for src in sorted(SRC.glob("*.webp")):
        dst = DST / src.name
        if not force and dst.exists() and dst.stat().st_mtime >= src.stat().st_mtime:
            skipped += 1
            continue
        with Image.open(src) as im:
            im = im.convert("RGB")
            im.thumbnail(BOX, Image.LANCZOS)
            im.save(dst, "WEBP", quality=QUALITY, method=6)
        made += 1
        before += src.stat().st_size
        after += dst.stat().st_size
    # remove thumbnails whose photo is gone
    for t in DST.glob("*.webp"):
        if not (SRC / t.name).exists():
            t.unlink()
    msg = f"thumbs: {made} made, {skipped} up to date"
    if made:
        msg += f"  ({before // 1024} KB -> {after // 1024} KB)"
    print(msg)

if __name__ == "__main__":
    main()
