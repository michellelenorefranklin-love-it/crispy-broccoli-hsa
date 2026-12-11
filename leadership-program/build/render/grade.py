"""Gentle tonal grade for the renders: deeper mid-tones, slightly warm highlights."""
import sys
from PIL import Image, ImageEnhance
for name in sys.argv[1:]:
    im = Image.open(name).convert('RGB')
    im = im.point([int(255 * ((i / 255) ** 1.25)) for i in range(256)] * 3)
    im = ImageEnhance.Contrast(im).enhance(1.18)
    im = ImageEnhance.Color(im).enhance(0.85)
    im.save(name.replace('render-', 'photo-').replace('.png', '.jpg'), quality=90)
