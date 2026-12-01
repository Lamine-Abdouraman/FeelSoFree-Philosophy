"""Generates the parchment texture for the quote-of-the-day scroll (assets/images/parchment.jpg).

Run from the project root:  python scripts/make-parchment.py
Procedural: layered blurred noise for mottling, stretched noise for fibers, a few soft stains
and a darkened vignette toward the edges, like aged paper.
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

W, H = 720, 960
rng = np.random.default_rng(7)
OUT = Path(__file__).resolve().parent.parent / 'assets/images/parchment.jpg'


def blurred_noise(scale: float, radius: float) -> np.ndarray:
    small = rng.random((max(2, int(H / scale)), max(2, int(W / scale))))
    img = Image.fromarray((small * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC)
    img = img.filter(ImageFilter.GaussianBlur(radius))
    a = np.asarray(img).astype(np.float32) / 255
    return (a - a.mean()) / (a.std() + 1e-6)


mottle = 0.55 * blurred_noise(60, 18) + 0.3 * blurred_noise(20, 6) + 0.15 * blurred_noise(6, 1.5)

# Fibers: noise stretched horizontally.
fib = Image.fromarray((rng.random((H, W // 8)) * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC)
fibers = np.asarray(fib.filter(ImageFilter.GaussianBlur(0.8))).astype(np.float32) / 255 - 0.5

# A few soft stains.
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
stains = np.zeros((H, W), np.float32)
for _ in range(5):
    cx, cy, r = rng.uniform(0, W), rng.uniform(0, H), rng.uniform(60, 180)
    stains += np.exp(-(((xx - cx) ** 2 + (yy - cy) ** 2) / (2 * r * r))) * rng.uniform(0.3, 0.7)

# Vignette: darker toward the edges, strongest at the left/right borders.
nx, ny = (xx / W - 0.5) * 2, (yy / H - 0.5) * 2
vignette = np.clip(np.abs(nx) ** 3 * 0.9 + np.abs(ny) ** 4 * 0.35, 0, 1)

base = np.array([236, 220, 186], np.float32)   # warm parchment
dark = np.array([168, 128, 78], np.float32)    # burnt edge / stain color
amount = np.clip(0.10 * mottle + 0.05 * fibers + 0.12 * stains + 0.55 * vignette, -0.15, 1)[..., None]
rgb = base * (1 - amount) + dark * amount
rgb = np.clip(rgb, 0, 255).astype(np.uint8)

Image.fromarray(rgb, 'RGB').save(OUT, quality=86, optimize=True)
print('wrote', OUT, OUT.stat().st_size // 1024, 'KB')
