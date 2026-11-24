"""Backup extractor for the AL RAEES brochure (PyMuPDF + Pillow).

    pip install pymupdf pillow
    python scripts/extract.py [path/to/brochure.pdf] [--out some/folder]

Does the same job as scripts/extract-images-from-pdf.js and writes the same
file names: the 8 full page images plus every crop listed in crop-map.json.
"""
import argparse
import io
import json
import sys
from pathlib import Path

import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PDF_CANDIDATES = [
    "public/Brochure_New-01_2.pdf",
    "Brochure_New-01_2.pdf",
    "Brochure New-01.pdf",
    "public/Brochure New-01.pdf",
]
JPEG_QUALITY = 92


def find_pdf(arg):
    if arg:
        return Path(arg).resolve()
    for candidate in PDF_CANDIDATES:
        path = ROOT / candidate
        if path.exists():
            return path
    sys.exit("Brochure PDF not found. Looked for: " + ", ".join(PDF_CANDIDATES))


def largest_page_image(doc, page):
    """Returns the largest embedded image on the page as an RGB Pillow image."""
    images = page.get_images(full=True)
    if not images:
        # No embedded image: render the page instead (2x for sharpness).
        pix = page.get_pixmap(matrix=pymupdf.Matrix(2, 2), alpha=False)
    else:
        xref = max(images, key=lambda item: item[2] * item[3])[0]
        pix = pymupdf.Pixmap(doc, xref)
        if pix.colorspace is None or pix.colorspace.n != 3 or pix.alpha:
            pix = pymupdf.Pixmap(pymupdf.csRGB, pix, 0) if pix.alpha else pymupdf.Pixmap(pymupdf.csRGB, pix)
    return Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGB")


def crops_for_page(entry, crop_map):
    crops = [(c["file"], c["box"]) for c in entry.get("crops", [])]
    inset = crop_map["cardInset"]
    for grid in entry.get("grids", []):
        top, bottom = grid["y"]
        for index, (left, right) in enumerate(crop_map["columns"][grid["columns"]]):
            name = f"{grid['slug']}-{grid.get('start', 1) + index}"
            crops.append((name, [left + inset, top + inset, right - inset, bottom - inset]))
    return crops


def main():
    parser = argparse.ArgumentParser(description="Extract brochure photos with PyMuPDF.")
    parser.add_argument("pdf", nargs="?", help="path to the brochure PDF")
    parser.add_argument("--out", default=str(ROOT / "public" / "images" / "extracted"))
    args = parser.parse_args()

    crop_map = json.loads((ROOT / "scripts" / "crop-map.json").read_text(encoding="utf-8"))
    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)

    pdf_path = find_pdf(args.pdf)
    doc = pymupdf.open(pdf_path)
    print(f"Opened {pdf_path.name} ({len(doc)} pages)")

    written = 0
    for entry in crop_map["pages"]:
        image = largest_page_image(doc, doc[entry["page"] - 1])
        image.save(out_dir / f"{entry['file']}.jpg", quality=JPEG_QUALITY)
        written += 1

        sx = image.width / crop_map["base"]["width"]
        sy = image.height / crop_map["base"]["height"]
        crops = crops_for_page(entry, crop_map)
        for name, (left, top, right, bottom) in crops:
            box = (round(left * sx), round(top * sy), min(image.width, round(right * sx)), min(image.height, round(bottom * sy)))
            image.crop(box).save(out_dir / f"{name}.jpg", quality=JPEG_QUALITY)
            written += 1
        print(f"  page {entry['page']}: {entry['file']}.jpg ({image.width}x{image.height}) + {len(crops)} crops")

    print(f"Done. {written} images written to {out_dir}")


if __name__ == "__main__":
    main()
