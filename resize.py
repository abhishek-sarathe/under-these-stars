# resize_assets.py — run once from the frontend project root
from PIL import Image
from pathlib import Path

PUBLIC = Path("public")

#   (folder, glob, max width px)
TARGETS = [
    (PUBLIC / "themes", "*.png",        360),   # swatch thumbnails
    (PUBLIC,            "poster-*.png",  1200),  # example / gallery posters
]

for folder, pattern, max_w in TARGETS:
    for path in sorted(folder.glob(pattern)):
        img = Image.open(path)
        if img.width <= max_w:
            print(f"skip    {path.name} (already {img.width}px)")
            continue
        h = round(img.height * max_w / img.width)
        img.resize((max_w, h), Image.LANCZOS).save(path, optimize=True)
        print(f"resized {path.name} -> {max_w}x{h}")