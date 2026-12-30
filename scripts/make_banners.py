"""Builds the home page artwork in public/home from the catalog's own product photos.

Run from the project root: python3 scripts/make_banners.py
Needs Pillow. Banners carry no baked-in text; copy is rendered in HTML.
"""
import random
from collections import deque
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "products"
OUT = ROOT / "public" / "home"


def find(slug):
    return next(SRC.glob(slug + ".*"))


def cutout(slug):
    """Remove the flat studio backdrop (and its drop shadow) from a product shot."""
    img = Image.open(find(slug)).convert("RGB")
    w, h = img.size
    px = img.load()
    bg = px[2, 2]

    def is_backdrop(c, prev):
        # A shadow is the backdrop colour scaled darker, so compare after scaling.
        k = sum(c) / sum(bg)
        if 0.5 <= k <= 1.06 and max(abs(c[i] - bg[i] * k) for i in range(3)) <= 11:
            return True
        # Deeper shadows turn redder than a plain scale: match their peach hue instead.
        r, g, b = c
        # Shadows fade gradually, so stop at any hard edge (that edge is the product).
        smooth = max(abs(c[i] - prev[i]) for i in range(3)) <= 8
        return smooth and r >= 130 and 0.72 <= g / r <= 0.93 and 2 <= g - b <= 14

    mask = Image.new("L", (w, h), 255)
    m = mask.load()
    queue = deque(
        [(x, y, px[x, y]) for x in range(w) for y in (0, h - 1)]
        + [(x, y, px[x, y]) for y in range(h) for x in (0, w - 1)]
    )
    while queue:
        x, y, prev = queue.popleft()
        if m[x, y] == 0 or not is_backdrop(px[x, y], prev):
            continue
        m[x, y] = 0
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h:
                queue.append((nx, ny, px[x, y]))
    mask = mask.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.6))
    out = img.convert("RGBA")
    out.putalpha(mask)
    return out.crop(mask.point(lambda a: 255 if a > 40 else 0).getbbox())


def backdrop(size, top, bottom):
    w, h = size
    ramp = Image.linear_gradient("L").resize(size)
    return Image.composite(Image.new("RGB", size, bottom), Image.new("RGB", size, top), ramp).convert("RGBA")


def shadow(canvas, box, opacity, blur):
    layer = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    ImageDraw.Draw(layer).ellipse(box, fill=(60, 20, 30, opacity))
    canvas.alpha_composite(layer.filter(ImageFilter.GaussianBlur(blur)))


def lineup(name, items, size, colors):
    """Arrange cut-outs on a gradient studio backdrop. items: (slug, centre_x, base_y, height) as fractions."""
    w, h = size
    canvas = backdrop(size, *colors)
    # Soft spotlight behind the products.
    glow = Image.new("RGBA", size, (0, 0, 0, 0))
    ImageDraw.Draw(glow).ellipse((w * 0.08, -h * 0.1, w * 0.92, h * 0.95), fill=(255, 255, 255, 120))
    canvas.alpha_composite(glow.filter(ImageFilter.GaussianBlur(w // 10)))
    for slug, cx, base, height in items:
        item = cutout(slug)
        ih = int(h * height)
        iw = int(item.width * ih / item.height)
        item = item.resize((iw, ih), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2, 60, 2))
        x, y = int(w * cx - iw / 2), int(h * base - ih)
        shadow(canvas, (x - iw * 0.08, y + ih - h * 0.03, x + iw * 1.08, y + ih + h * 0.03), 110, h // 60)
        canvas.alpha_composite(item, (x, y))
    canvas.convert("RGB").save(OUT / f"{name}.webp", quality=90)


def crop(name, slug, size, focus=(0.5, 0.5), zoom=1.0):
    """Cover-crop a lifestyle photo."""
    img = Image.open(find(slug)).convert("RGB")
    scale = max(size[0] / img.width, size[1] / img.height) * zoom
    img = img.resize((round(img.width * scale), round(img.height * scale)), Image.LANCZOS)
    x = round((img.width - size[0]) * focus[0])
    y = round((img.height - size[1]) * focus[1])
    img.crop((x, y, x + size[0], y + size[1])).save(OUT / f"{name}.webp", quality=88)


FONTS = ROOT / "node_modules" / "@fontsource" / "playfair-display" / "files"


def font(weight, size):
    return ImageFont.truetype(str(FONTS / f"playfair-display-latin-{weight}-normal.woff2"), size)


def sale_banner(name, size=(1200, 800)):
    """Red textured campaign art with sequin clusters and the offer set in type."""
    w, h = size
    rng = random.Random(7)  # fixed seed so reruns give the same picture

    canvas = backdrop(size, (196, 28, 62), (150, 12, 44))
    glow = Image.new("RGBA", size, (0, 0, 0, 0))
    ImageDraw.Draw(glow).ellipse((w * 0.15, h * 0.05, w * 0.85, h * 0.95), fill=(232, 60, 92, 150))
    canvas.alpha_composite(glow.filter(ImageFilter.GaussianBlur(w // 9)))
    noise = Image.frombytes("L", size, rng.randbytes(w * h))
    grain = Image.merge("RGBA", [noise, noise, noise, Image.new("L", size, 22)])
    canvas.alpha_composite(grain)

    def disc(cx, cy, r, colour):
        layer = Image.new("RGBA", size, (0, 0, 0, 0))
        d = ImageDraw.Draw(layer)
        d.ellipse((cx - r + 8, cy - r + 12, cx + r + 8, cy + r + 12), fill=(60, 0, 16, 120))
        layer = layer.filter(ImageFilter.GaussianBlur(6))
        d = ImageDraw.Draw(layer)
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=colour)
        d.arc((cx - r * 0.7, cy - r * 0.7, cx + r * 0.7, cy + r * 0.7), 190, 280, fill=(255, 255, 255, 150), width=4)
        d.ellipse((cx - 3, cy - r * 0.68, cx + 3, cy - r * 0.68 + 6), fill=(90, 0, 24, 255))
        canvas.alpha_composite(layer)

    shades = [(255, 120, 150), (232, 36, 78), (255, 178, 196), (176, 8, 46), (246, 72, 112)]
    # (x, y, columns, rows) for each hanging cluster, kept clear of the central type.
    for x, y, cols, rows in [(30, 40, 4, 4), (55, 330, 3, 3), (45, 590, 3, 4), (1050, 30, 3, 3), (1040, 300, 3, 4), (1075, 610, 3, 3)]:
        for row in range(rows):
            for col in range(cols):
                if rng.random() < 0.12:
                    continue
                disc(x + col * 42 + (21 if row % 2 else 0), y + row * 46 + rng.randint(-5, 5), 24, rng.choice(shades))

    d = ImageDraw.Draw(canvas)

    def centred(text, y, face, tracking=0):
        widths = [face.getlength(c) + tracking for c in text]
        x = (w - sum(widths) + tracking) / 2
        if not tracking:
            d.text((w / 2, y), text, font=face, fill="white", anchor="ms")
            return
        for c, cw in zip(text, widths):
            d.text((x, y), c, font=face, fill="white", anchor="ls")
            x += cw

    centred("BELLE LOVE STARTS EXCLUSIVE", 150, font(500, 34), tracking=5)
    centred("EXTRA", 340, font(700, 140))
    centred("20% OFF", 500, font(700, 160))
    centred("SALE ITEMS", 660, font(500, 112))
    canvas.convert("RGB").save(OUT / f"{name}.webp", quality=90)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    sale_banner("slide-sale")

    crop("hero", "the-ordinary-hyaluronic-acid-2-b5-30ml", (1200, 800), (0.5, 0.45))
    crop("duo-cleanse", "cerave-hydrating-micellar-cleansing-water-296ml", (1200, 800), (0.5, 0.42))
    crop("duo-glow", "the-ordinary-multi-peptide-for-hair-density", (800, 640), (0.5, 0.5))
    crop("tile-skincare", "the-ordinary-ascorbyl-glucoside-solution-12-30ml", (480, 480))
    crop("tile-haircare", "cantu-for-natural-hair-400ml", (480, 480), (0.5, 0.4))

    lineup(
        "duo-hair",
        [
            ("garnier-hair-food-banana-and-coconut-350ml", 0.26, 0.88, 0.68),
            ("garnier-hair-food-papaya-coconut-350ml", 0.50, 0.92, 0.74),
            ("garnier-hair-food-coconut-macadama-350ml", 0.74, 0.88, 0.68),
        ],
        (1200, 800),
        ((255, 236, 168), (247, 190, 92)),
    )
    lineup(
        "wide-fragrance",
        [
            ("victorias-secret-violet-lily-mist-250ml", 0.22, 0.90, 0.72),
            ("victorias-secret-patchouli-rose-mist-250ml", 0.40, 0.93, 0.80),
            ("victorias-secret-bare-vanilla-mist-250ml", 0.59, 0.89, 0.76),
            ("victorias-secret-harvest-moon-gaze-mist-250ml", 0.77, 0.93, 0.72),
        ],
        (1200, 700),
        ((236, 214, 244), (182, 140, 206)),
    )
    lineup(
        "duo-wellness",
        [
            ("perfectil-plus-skin-56-tablets", 0.24, 0.86, 0.60),
            ("now-c-1000-sustained-release-100-tablets", 0.51, 0.91, 0.66),
            ("perfectil-hair-crush-60-gummies", 0.77, 0.87, 0.62),
        ],
        (800, 640),
        ((214, 240, 228), (142, 200, 182)),
    )

    # Hero slider art.
    for name, slugs, colors in [
        (
            "slide-fragrance",
            ["victorias-secret-wander-the-meadow-mist-250ml", "victorias-secret-pure-seduction-mist-250ml",
             "victorias-secret-silver-of-sun-mist-250ml"],
            ((255, 214, 224), (236, 150, 176)),
        ),
        (
            "slide-hair",
            ["ogx-keratin-smooth-385ml", "ogx-strength-length-keratin-oil-385ml",
             "ogx-quenching-coconut-curls-385ml"],
            ((255, 240, 204), (232, 184, 120)),
        ),
        (
            "slide-wellness",
            ["wellwoman-50-30-tablets", "gold-apple-cider-vinegar-60-gummies",
             "boots-cod-liver-oil-1000mg-180-capsules"],
            ((214, 240, 228), (132, 190, 172)),
        ),
    ]:
        items = [(slug, x, base, 0.68) for slug, x, base in zip(slugs, (0.24, 0.5, 0.76), (0.85, 0.89, 0.85))]
        lineup(name, items, (1200, 800), colors)

    for name, slug, colors in [
        ("tile-makeup", "essence-i-love-flawless-skin-foundation", ((255, 222, 228), (244, 170, 186))),
        ("tile-fragrance", "victorias-secret-pure-seduction-mist-250ml", ((236, 214, 244), (190, 150, 212))),
        ("tile-bath-body", "neutrogena-intense-repair-body-lotion-250ml", ((214, 232, 250), (160, 194, 232))),
        ("tile-wellness", "gold-apple-cider-vinegar-60-gummies", ((214, 240, 228), (142, 200, 182))),
        ("tile-baby-care", "johnsons-baby-lotion-500ml", ((255, 236, 214), (246, 200, 160))),
    ]:
        lineup(name, [(slug, 0.5, 0.9, 0.78)], (480, 480), colors)


if __name__ == "__main__":
    main()
