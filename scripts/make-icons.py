"""Generates all app icons from the Feel So Free logo (assets/brand/logo-source.jpg).

Run from the project root:  python scripts/make-icons.py
The paper background is keyed out to transparency, then the bird mark and the full
wordmark are cropped and placed on the canvases iOS, Android and web expect.
"""
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'assets/brand/logo-source.jpg'
OUT = ROOT / 'assets/images'
BRAND = ROOT / 'assets/brand'
BG = (247, 245, 240)  # icon background, matches Colors.light.background

img = np.asarray(Image.open(SRC).convert('RGB')).astype(np.float32)
h, w, _ = img.shape

# Paper color: median of the border.
border = np.concatenate([img[:20].reshape(-1, 3), img[-20:].reshape(-1, 3), img[:, :20].reshape(-1, 3), img[:, -20:].reshape(-1, 3)])
paper = np.median(border, axis=0)

# Soft key: distance from paper color -> alpha, then un-mix the paper from the edge pixels.
dist = np.abs(img - paper).max(axis=2)
alpha = np.clip((dist - 18) / (70 - 18), 0, 1)
a3 = np.maximum(alpha[..., None], 1e-3)
rgb = np.clip((img - (1 - a3) * paper) / a3, 0, 255)
rgba = np.dstack([rgb, alpha * 255]).astype(np.uint8)
keyed = Image.fromarray(rgba, 'RGBA')

# Split the bird mark from the wordmark at the first empty row band below the bird.
rows = (alpha > 0.5).sum(axis=1)
ink = np.where(rows > 0)[0]
top = ink[0]
gap = next(y for y in range(top + 50, h) if rows[y] == 0 and rows[y + 1 : y + 12].sum() == 0)
cols_mark = np.where((alpha[top:gap] > 0.5).any(axis=0))[0]
mark = keyed.crop((cols_mark[0], top, cols_mark[-1] + 1, gap))
cols_all = np.where((alpha > 0.5).any(axis=0))[0]
full = keyed.crop((cols_all[0], top, cols_all[-1] + 1, ink[-1] + 1))


def place(im: Image.Image, size: int, fraction: float, bg=None) -> Image.Image:
    """Scale `im` so its longer side is `fraction` of `size`, centered on a square canvas."""
    canvas = Image.new('RGBA', (size, size), bg + (255,) if bg else (0, 0, 0, 0))
    scale = size * fraction / max(im.size)
    resized = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    canvas.alpha_composite(resized, ((size - resized.width) // 2, (size - resized.height) // 2))
    return canvas


BRAND.mkdir(exist_ok=True)
mark.save(BRAND / 'mark.png')
full.save(BRAND / 'logo.png')

place(mark, 1024, 0.62, BG).convert('RGB').save(OUT / 'icon.png')
# Android adaptive icons: only the central ~61% is guaranteed visible.
place(mark, 1024, 0.50).save(OUT / 'android-icon-foreground.png')
Image.new('RGB', (1024, 1024), BG).save(OUT / 'android-icon-background.png')
mono = place(mark, 1024, 0.50)
white = Image.new('RGBA', mono.size, (255, 255, 255, 255))
white.putalpha(mono.getchannel('A'))
white.save(OUT / 'android-icon-monochrome.png')
# Android status-bar notification icon: white silhouette.
white.resize((96, 96), Image.LANCZOS).save(OUT / 'notification-icon.png')
# Splash (bird only – works on light and dark backgrounds) and in-app mark.
place(mark, 600, 0.96).save(OUT / 'splash-icon.png')
place(mark, 256, 0.96).save(OUT / 'mark.png')
place(mark, 48, 0.9, BG).save(OUT / 'favicon.png')

print('paper', paper.round(), 'mark', mark.size, 'full', full.size)
