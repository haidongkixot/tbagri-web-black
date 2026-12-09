"""Sample design colours from the decoded design PNG (see decode-design.py).

Usage: python -I scripts/sample-colors.py <design-full.png>
"""
import sys

import numpy as np
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
img = np.asarray(Image.open(sys.argv[1]).convert("RGB")).astype(int)


def region(x0, y0, x1, y1):
    return img[y0:y1, x0:x1].reshape(-1, 3)


def hexc(c):
    return "#%02x%02x%02x" % tuple(int(v) for v in c)


flat = {
    "contact_btn_navy": (1990, 3615, 2010, 3635),
    "btn_green": (1910, 5750, 1925, 5765),
    "green_pale_bg": (160, 5890, 180, 5910),
    "footer_green": (160, 14720, 180, 14740),
    "band_green": (160, 1990, 180, 2010),
    "mint_card": (560, 11790, 600, 11810),
    "solo_socio_bg": (620, 2040, 650, 2060),
    "sky": (160, 2620, 180, 2640),
    "digital_bg": (60, 11500, 90, 11530),
    "tab_panel": (700, 10700, 740, 10720),
}
for k, r in flat.items():
    print(k, hexc(np.median(region(*r), axis=0)))


def dark(name, r, thr):
    px = region(*r)
    lum = px @ [0.299, 0.587, 0.114]
    print(name, hexc(np.median(px[lum < thr], axis=0)))


dark("navy_title", (800, 200, 1700, 265), 90)
dark("ink_body", (1355, 5960, 1880, 6080), 90)
px = region(800, 285, 1720, 375)
g = px[(px[:, 1] > px[:, 0] + 40) & (px[:, 1] > px[:, 2] + 40) & (px[:, 1] < 170)]
print("green_title", hexc(np.median(g, axis=0)))
