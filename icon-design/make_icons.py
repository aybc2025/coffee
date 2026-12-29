"""Draws the app icon: a kiosk cup with the morning sun rising behind it.

Run from the repository root: python3 icon-design/make_icons.py
"""
from pathlib import Path
from PIL import Image, ImageDraw

SIZE = 4096
OUT = Path(__file__).resolve().parent.parent / "public" / "icons"
COBALT, DAWN, SUN, MILK, RIM, COFFEE, SHADE = "#2443b5", "#ffb98a", "#ffd23f", "#fff8f0", "#ffe6cf", "#4a2318", "#e4dbe0"


def draw(scale, small=False):
    image = Image.new("RGB", (SIZE, SIZE), DAWN)
    d = ImageDraw.Draw(image)
    half = SIZE / 2

    def p(x, y):  # -100..100 around the centre
        return (half + x * scale * half / 100, half + y * scale * half / 100)

    d.ellipse([p(-68, -76), p(68, 60)], fill=SUN)
    d.rectangle([0, p(0, 40)[1], SIZE, SIZE], fill=COBALT)
    d.polygon([p(-40, -38), p(40, -38), p(28, 72), p(-28, 72)], fill=MILK)
    d.polygon([p(18, -38), p(40, -38), p(28, 72), p(12, 72)], fill=SHADE)
    d.polygon([p(-34.500, 12), p(34.500, 12), p(28, 72), p(-28, 72)], fill=COFFEE)
    d.rounded_rectangle([p(-49, -52), p(49, -34)], radius=9 * scale * half / 100, fill=RIM if not small else MILK)
    return image


def save(image, name, size):
    image.resize((size, size), Image.LANCZOS).save(OUT / name, optimize=True)


OUT.mkdir(parents=True, exist_ok=True)
full = draw(1.0)
save(full, "icon-192.png", 192)
save(full, "icon-512.png", 512)
save(full, "apple-touch-icon.png", 180)
save(draw(0.72), "icon-512-maskable.png", 512)
save(draw(1.12, small=True), "favicon-32.png", 32)
