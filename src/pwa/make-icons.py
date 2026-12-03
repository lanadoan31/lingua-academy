"""Draws the app icons (run once; the PNGs are committed): navy square, cream serif « L », saffron rule (Carnet de Paris palette).
Content stays inside the central 60 % so the same image works as a maskable icon."""
import pathlib
from PIL import Image, ImageDraw, ImageFont
HERE = pathlib.Path(__file__).parent
FONT = '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'
GREEN, IVORY, GOLD = (25, 43, 67), (248, 240, 225), (229, 182, 80)  # Carnet de Paris: navy, cream, saffron
for size in (180, 192, 512):
    im = Image.new('RGB', (size, size), GREEN); d = ImageDraw.Draw(im)
    f = ImageFont.truetype(FONT, int(size * 0.46))
    box = d.textbbox((0, 0), 'L', font=f); w, h = box[2] - box[0], box[3] - box[1]
    x, y = (size - w) / 2 - box[0], (size - h) / 2 - box[1] - size * 0.04
    d.text((x, y), 'L', font=f, fill=IVORY)
    rule_y = y + box[3] + size * 0.05
    d.rectangle([size * 0.36, rule_y, size * 0.64, rule_y + max(2, size * 0.022)], fill=GOLD)
    im.save(HERE / f'icon-{size}.png', optimize=True)
