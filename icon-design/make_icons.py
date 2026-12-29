"""Draws the app icon: a cup of coffee on the green serve button, on the brown wall.

Run from the repository root: python3 icon-design/make_icons.py
"""
from pathlib import Path
from PIL import Image, ImageDraw

SIZE = 4096
OUT = Path(__file__).resolve().parent.parent / "public" / "icons"
WALL, BUTTON, MILK, RIM, COFFEE, SHADE = "#6f4d33", "#4d9a21", "#fff6ee", "#ffe0d2", "#4a1a10", "#e6d8cf"


def draw(scale, small=False):
    image = Image.new("RGB", (SIZE, SIZE), WALL)
    d = ImageDraw.Draw(image)
    half = SIZE / 2

    def p(x, y):  # -100..100 around the centre
        return (half + x * scale * half / 100, half + y * scale * half / 100)

    d.ellipse([p(-86, -86), p(86, 86)], fill="#d3ead9")
    d.ellipse([p(-77, -77), p(77, 77)], fill=BUTTON)
    d.polygon([p(-38, -38), p(38, -38), p(27, 58), p(-27, 58)], fill=MILK)
    d.polygon([p(17, -38), p(38, -38), p(27, 58), p(11, 58)], fill=SHADE)
    d.polygon([p(-33, 6), p(33, 6), p(27, 58), p(-27, 58)], fill=COFFEE)
    d.rounded_rectangle([p(-47, -54), p(47, -36)], radius=9 * scale * half / 100, fill=RIM if not small else MILK)
    return image


def save(image, name, size):
    image.resize((size, size), Image.LANCZOS).save(OUT / name, optimize=True)


OUT.mkdir(parents=True, exist_ok=True)
full = draw(1.0)
save(full, "icon-192.png", 192)
save(full, "icon-512.png", 512)
save(full, "apple-touch-icon.png", 180)
save(draw(0.8), "icon-512-maskable.png", 512)
save(draw(1.12, small=True), "favicon-32.png", 32)
