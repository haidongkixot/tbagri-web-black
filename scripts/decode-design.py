"""Decode the single JPX image inside the design PDF once, to a PNG used by the other scripts.

Decoding the JPEG 2000 image is slow (~1 min), so the other scripts read this PNG instead.

Usage: python -I scripts/decode-design.py <design.pdf> <out.png>
"""
import sys

import fitz

doc = fitz.open(sys.argv[1])
xref = doc[0].get_images(full=True)[0][0]
pix = fitz.Pixmap(doc, xref)
if pix.n - pix.alpha != 3:
    pix = fitz.Pixmap(fitz.csRGB, pix)
pix.save(sys.argv[2])
print(pix.width, pix.height)
