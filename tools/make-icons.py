"""Draw the Ek Din app icons (a rising sun over the horizon) with Pillow.
Run: python3 tools/make-icons.py"""
from pathlib import Path
from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parent.parent / 'icons'
INK, SUN = (27, 23, 18, 255), (255, 194, 51, 255)


def draw(size, art_scale, rounded):
    s = size * 4  # supersample, then shrink for smooth edges
    im = Image.new('RGBA', (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if rounded:
        d.rounded_rectangle([0, 0, s - 1, s - 1], radius=int(s * 0.22), fill=INK)
    else:
        d.rectangle([0, 0, s, s], fill=INK)
    u = s * art_scale / 32.0          # one unit of the 32x32 logo
    ox = (s - 32 * u) / 2
    oy = (s - 32 * u) / 2 + 1.2 * u   # nudge down: the art sits high in its box
    P = lambda x, y: (ox + x * u, oy + y * u)

    def line(x1, y1, x2, y2, w, fill):
        d.line([P(x1, y1), P(x2, y2)], fill=fill, width=int(w * u))
        r = w * u / 2
        for x, y in ((x1, y1), (x2, y2)):
            cx, cy = P(x, y)
            d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=fill)

    cx, cy = P(16, 21)
    r = 10.5 * u
    d.pieslice([cx - r, cy - r, cx + r, cy + r], 180, 360, fill=SUN)
    line(16, 4.5, 16, 8.1, 2.4, SUN)
    line(6.2, 8.6, 8.8, 11.2, 2.4, SUN)
    line(25.8, 8.6, 23.2, 11.2, 2.4, SUN)
    line(3, 21, 29, 21, 2.6, SUN)
    line(9, 25.5, 23, 25.5, 2.6, (130, 100, 33, 255))  # sun at 45% over ink
    return im.resize((size, size), Image.LANCZOS)


OUT.mkdir(exist_ok=True)
draw(192, 0.74, True).save(OUT / 'icon-192.png')
draw(512, 0.74, True).save(OUT / 'icon-512.png')
draw(512, 0.56, False).save(OUT / 'icon-maskable-512.png')
draw(180, 0.66, False).convert('RGB').save(OUT / 'apple-touch-icon.png')
(OUT / 'icon.svg').write_text(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">'
    '<rect width="32" height="32" rx="7" fill="#1b1712"/>'
    '<g transform="translate(4.2 5.4) scale(.74)">'
    '<path d="M5.5 21a10.5 10.5 0 0 1 21 0z" fill="#ffc233"/>'
    '<path d="M16 4.5v3.6M6.2 8.6l2.6 2.6M25.8 8.6l-2.6 2.6" stroke="#ffc233" stroke-width="2.4" stroke-linecap="round"/>'
    '<path d="M3 21h26" stroke="#ffc233" stroke-width="2.6" stroke-linecap="round"/>'
    '<path d="M9 25.5h14" stroke="#ffc233" stroke-width="2.6" stroke-linecap="round" opacity=".45"/></g></svg>\n')
print('icons written to', OUT)
