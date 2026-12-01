"""Generates the surface textures for the quote-of-the-day visuals (one per school).

Run from the project root:  python scripts/make-textures.py
  assets/images/marble.jpg     Stoa – white marble with grey veins
  assets/images/paper.jpg      Renaissance letter / typewriter sheet – cream laid paper
  assets/images/newsprint.jpg  20th century – yellowed newsprint
(The Greek parchment comes from scripts/make-parchment.py.)
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

W, H = 720, 960
OUT = Path(__file__).resolve().parent.parent / 'assets/images'
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)


def noise(rng, scale, radius):
    small = rng.random((max(2, int(H / scale)), max(2, int(W / scale))))
    img = Image.fromarray((small * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC)
    a = np.asarray(img.filter(ImageFilter.GaussianBlur(radius))).astype(np.float32) / 255
    return (a - a.mean()) / (a.std() + 1e-6)


def save(rgb, name, quality=86):
    Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8), 'RGB').save(OUT / name, quality=quality, optimize=True)
    print('wrote', name, (OUT / name).stat().st_size // 1024, 'KB')


# — Marble: turbulent sine veins over a soft mottled white —
rng = np.random.default_rng(11)
turb = 0.8 * noise(rng, 240, 60) + 0.2 * noise(rng, 60, 14)
phase = (xx * 0.8 + yy * 0.5) / W * 2 * np.pi * 1.3 + turb * 1.6
veins = np.abs(np.sin(phase)) ** 0.12          # 0 on the vein, 1 elsewhere (thin lines)
fine = np.abs(np.sin(phase * 2.7 + turb * 2.2 + 1.3)) ** 0.1
v = np.clip(0.8 * (1 - veins) + 0.35 * (1 - fine), 0, 1)[..., None]
base = np.array([238, 236, 231], np.float32) + 5 * noise(rng, 40, 12)[..., None]
save(base * (1 - 0.7 * v) + np.array([104, 108, 116], np.float32) * 0.7 * v, 'marble.jpg')

# — Laid paper: cream with faint horizontal laid lines and vertical chain lines —
rng = np.random.default_rng(3)
laid = (np.sin(yy * 2 * np.pi / 5) > 0.6).astype(np.float32) * 0.5
chain = (np.abs(((xx + 40) % 110) - 55) < 1.2).astype(np.float32)
mott = 0.6 * noise(rng, 70, 20) + 0.4 * noise(rng, 10, 1.5)
edge = np.clip((np.abs(xx / W - 0.5) * 2) ** 4 * 0.5 + (np.abs(yy / H - 0.5) * 2) ** 4 * 0.3, 0, 1)
amount = (0.025 * laid + 0.03 * chain + 0.03 * mott + 0.25 * edge)[..., None]
save(np.array([248, 242, 226], np.float32) * (1 - amount) + np.array([190, 165, 120], np.float32) * amount, 'paper.jpg')

# — Newsprint: greyish-yellow, speckled, darker edges —
rng = np.random.default_rng(5)
speck = (rng.random((H, W)) > 0.996).astype(np.float32)
mott = 0.5 * noise(rng, 50, 15) + 0.5 * noise(rng, 4, 0.8)
edge = np.clip((np.abs(xx / W - 0.5) * 2) ** 5 * 0.4 + (np.abs(yy / H - 0.5) * 2) ** 5 * 0.4, 0, 1)
amount = (0.05 * mott + 0.5 * speck + 0.3 * edge)[..., None]
save(np.array([232, 226, 206], np.float32) * (1 - amount) + np.array([150, 140, 115], np.float32) * amount, 'newsprint.jpg')
