"""Crop the website's temporary images out of the design PDF.

The design is one 2500 x 14883 px image; coordinates below are in those pixels
(x0, y0, x1, y1). Re-run this script after editing a box to re-crop.

Usage:
  python -I scripts/decode-design.py <design.pdf> <design-full.png>
  python -I scripts/extract-assets.py <design-full.png> public/images
"""
import os
import sys

import cv2
import numpy as np
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
SRC = np.asarray(Image.open(sys.argv[1]).convert("RGB"))
OUT = sys.argv[2]
os.makedirs(OUT, exist_ok=True)


def crop(box):
    x0, y0, x1, y1 = box
    return SRC[y0:y1, x0:x1].copy()


def save(name, arr, quality=82):
    path = os.path.join(OUT, name)
    img = Image.fromarray(arr)
    if name.endswith(".webp"):
        img.save(path, "WEBP", quality=quality, method=6)
    else:
        img.save(path, optimize=True)
    print(f"{name:32s} {img.width}x{img.height}")


# --- Photos (opaque) --------------------------------------------------------
PHOTOS = {
    # Hero: sky, circle photos, harvester, field. Title text is painted out below.
    "hero.webp": (322, 130, 2170, 1117),
    # Audience cards (Intro)
    "audience-farmers.webp": (483, 1525, 967, 1830),
    "audience-authorities.webp": (1007, 1525, 1488, 1830),
    "audience-companies.webp": (1530, 1525, 2013, 1830),
    # Filosofía carousel (labels are rendered as text, so the label strip is cut off)
    "philosophy-training.webp": (962, 3828, 1455, 4150),
    "philosophy-guidance.webp": (1499, 3828, 1992, 4150),
    "philosophy-followup.webp": (2052, 3828, 2500, 4150),
    # Modelo de servicio: product packs over a rice field
    "service-products.webp": (0, 4667, 2500, 5333),
    # Steppers (only step 1 exists in the design)
    "products-1.webp": (330, 5540, 1215, 6362),
    "inputs-1.webp": (1275, 6545, 2160, 7226),
    # Mecanización cards
    "machinery-land.webp": (448, 7510, 940, 7856),
    "machinery-sowing.webp": (1000, 7510, 1493, 7856),
    "machinery-care.webp": (1556, 7510, 2050, 7856),
    # Postcosecha
    "post-drying.webp": (684, 9906, 1222, 10288),
    "post-harvester.webp": (1242, 10267, 2500, 10750),
    # Digital
    "digital-farmer.webp": (1515, 11310, 2500, 12490),
    # Beneficio background (right half, no text)
    "benefit-sky.webp": (1360, 12660, 2500, 14278),
}

# Postcosecha flow illustrations (white background)
FLOW = {
    "flow-1.webp": (317, 8925, 640, 9150),
    "flow-2.webp": (822, 8920, 1070, 9150),
    "flow-3.webp": (1278, 8900, 1560, 9175),
    "flow-4.webp": (1820, 8890, 2056, 9172),
    "flow-5.webp": (1840, 9360, 2100, 9648),
    "flow-6.webp": (1364, 9336, 1553, 9648),
    "flow-7.webp": (876, 9336, 1090, 9648),
    "flow-8.webp": (340, 9368, 606, 9635),
}

# Round icons: cropped with a circular alpha mask (background differs from page)
ROUND_ICONS = {
    "icon-audience-farmers.png": (455, 1420, 543, 1508),
    "icon-audience-authorities.png": (978, 1420, 1067, 1508),
    "icon-audience-companies.png": (1508, 1420, 1597, 1508),
    "icon-service-inputs.png": (320, 4428, 430, 4538),
    "icon-service-machinery.png": (653, 4428, 763, 4538),
    "icon-service-postharvest.png": (987, 4428, 1097, 4538),
    "icon-service-digital.png": (1325, 4428, 1435, 4538),
    "icon-service-assistance.png": (1658, 4428, 1768, 4538),
    "icon-service-package.png": (1993, 4428, 2103, 4538),
    "icon-digital-water.png": (358, 11483, 467, 11592),
    "icon-digital-log.png": (942, 11487, 1051, 11596),
}

# 12 cycle icons: keyed to a single-colour green glyph on transparency
CYCLE_ICONS = {
    1: (1092, 2582, 1202, 2668),
    2: (1312, 2592, 1418, 2672),
    3: (1515, 2730, 1610, 2808),
    4: (1662, 2905, 1752, 2992),
    5: (1662, 3142, 1738, 3232),
    6: (1525, 3375, 1632, 3465),
    7: (1328, 3478, 1412, 3562),
    8: (1072, 3470, 1165, 3563),
    9: (852, 3348, 958, 3432),
    10: (758, 3137, 832, 3230),
    11: (753, 2903, 825, 2992),
    12: (868, 2720, 995, 2788),
}

# Graphics keyed against a flat background: (box, background RGB, output colour or None=keep)
KEYED = {
    "logo.png": ((322, 22, 552, 115), (255, 255, 255), None),
    "logo-white.png": ((318, 14362, 590, 14472), None, (255, 255, 255)),
    "solo-socio-mark.png": ((798, 1872, 862, 2036), None, None),
    "stalk-light.png": ((88, 7955, 420, 8480), None, None),
    "stalk-footer.png": ((1755, 14362, 2155, 14883), None, None),
}


def round_mask(arr):
    h, w = arr.shape[:2]
    alpha = np.zeros((h, w), np.uint8)
    cv2.circle(alpha, (w // 2, h // 2), min(w, h) // 2 - 1, 255, -1, cv2.LINE_AA)
    return np.dstack([arr, alpha])


def key_glyph(arr, colour=(98, 187, 71)):
    """Turn a green glyph on a light background into colour + alpha."""
    lum = arr.astype(float) @ [0.299, 0.587, 0.114]
    bg = np.percentile(lum, 92)
    fg = np.percentile(lum, 3)
    a = np.clip((bg - lum) / max(bg - fg, 1) * 1.15, 0, 1)
    out = np.zeros((*arr.shape[:2], 4), np.uint8)
    out[..., :3] = colour
    out[..., 3] = (a * 255).astype(np.uint8)
    return out


def key_against(arr, bg_rgb, out_rgb):
    """Alpha from colour distance to the background; keep or recolour the foreground."""
    f = arr.astype(float)
    if bg_rgb is None:  # estimate background from the crop's border
        border = np.concatenate([f[0], f[-1], f[:, 0], f[:, -1]])
        bg_rgb = np.median(border, axis=0)
    d = np.linalg.norm(f - np.array(bg_rgb, float), axis=2)
    ref = np.percentile(d, 99)
    a = np.clip((d - 12) / max(ref - 12, 1), 0, 1)
    out = np.zeros((*arr.shape[:2], 4), np.uint8)
    if out_rgb is None:
        # un-premultiply against the background so edges don't keep a halo
        safe = np.maximum(a, 0.05)[..., None]
        fg = (f - (1 - a[..., None]) * np.array(bg_rgb, float)) / safe
        out[..., :3] = np.clip(fg, 0, 255).astype(np.uint8)
    else:
        out[..., :3] = out_rgb
    out[..., 3] = (a * 255).astype(np.uint8)
    return out


def hero_without_title(arr):
    """Paint the title text out of the sky so it can be rendered as real HTML text."""
    # title block in hero-local coords (hero crop starts at 322,130)
    x0, y0, x1, y1 = 780 - 322, 185 - 130, 1740 - 322, 392 - 130
    region = arr[y0:y1, x0:x1]
    f = region.astype(int)
    lum = f @ [0.299, 0.587, 0.114]
    blue_sky = (f[..., 2] > f[..., 0] + 25) & (lum > 150)
    mask = (~blue_sky).astype(np.uint8) * 255
    mask = cv2.dilate(mask, np.ones((7, 7), np.uint8), iterations=2)
    full = np.zeros(arr.shape[:2], np.uint8)
    full[y0:y1, x0:x1] = mask
    bgr = cv2.cvtColor(arr, cv2.COLOR_RGB2BGR)
    fixed = cv2.inpaint(bgr, full, 9, cv2.INPAINT_TELEA)
    fixed = cv2.GaussianBlur(fixed, (0, 0), 0.1)
    blurred = cv2.GaussianBlur(fixed, (0, 0), 14)
    soft = cv2.GaussianBlur(full.astype(float) / 255, (0, 0), 6)[..., None]
    out = (fixed * (1 - soft) + blurred * soft).astype(np.uint8)
    return cv2.cvtColor(out, cv2.COLOR_BGR2RGB)


for name, box in PHOTOS.items():
    arr = crop(box)
    if name == "hero.webp":
        arr = hero_without_title(arr)
    save(name, arr)

for name, box in FLOW.items():
    save(name, crop(box), quality=88)

for name, box in ROUND_ICONS.items():
    save(name, round_mask(crop(box)))

for i, box in CYCLE_ICONS.items():
    save(f"cycle-{i:02d}.png", key_glyph(crop(box)))

for name, (box, bg, colour) in KEYED.items():
    save(name, key_against(crop(box), bg, colour))
