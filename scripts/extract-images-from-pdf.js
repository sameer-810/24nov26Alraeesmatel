/**
 * Extracts every photo from the AL RAEES brochure PDF.
 *
 *   node scripts/extract-images-from-pdf.js [path/to/brochure.pdf]
 *
 * Each of the 8 pages in the brochure is one flattened scan, so this script
 *   1. pulls the embedded page image out of the PDF with pdfjs-dist (no re-rendering),
 *   2. saves it as public/images/extracted/pageN-<name>.jpg,
 *   3. cuts the individual photos out of it using scripts/crop-map.json.
 */
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const cropMap = require('./crop-map.json');

const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'images', 'extracted');
const PDF_CANDIDATES = [
  'public/Brochure_New-01_2.pdf',
  'Brochure_New-01_2.pdf',
  'Brochure New-01.pdf',
  'public/Brochure New-01.pdf',
];
const JPEG = { quality: 92, mozjpeg: true };

function findPdf() {
  const fromArg = process.argv[2];
  if (fromArg) return path.resolve(fromArg);
  const hit = PDF_CANDIDATES.map((p) => path.join(ROOT, p)).find((p) => fs.existsSync(p));
  if (!hit) {
    throw new Error(`Brochure PDF not found. Looked for: ${PDF_CANDIDATES.join(', ')}`);
  }
  return hit;
}

/** Returns the largest image painted on a page as { data, width, height, channels }. */
async function largestPageImage(page, OPS) {
  const ops = await page.getOperatorList();
  let best = null;
  for (let i = 0; i < ops.fnArray.length; i += 1) {
    if (ops.fnArray[i] !== OPS.paintImageXObject) continue;
    const name = ops.argsArray[i][0];
    const store = name.startsWith('g_') ? page.commonObjs : page.objs;
    const img = await new Promise((resolve) => store.get(name, resolve));
    if (!img || !img.data) continue;
    const channels = Math.round(img.data.length / (img.width * img.height));
    if (channels !== 3 && channels !== 4) continue;
    if (!best || img.width * img.height > best.width * best.height) {
      best = { data: Buffer.from(img.data), width: img.width, height: img.height, channels };
    }
  }
  return best;
}

/** Expands a page entry of the crop map into a flat list of { file, box } in base pixels. */
function cropsForPage(entry) {
  const list = [...(entry.crops || [])];
  const inset = cropMap.cardInset;
  for (const grid of entry.grids || []) {
    const [top, bottom] = grid.y;
    cropMap.columns[grid.columns].forEach(([left, right], index) => {
      list.push({
        file: `${grid.slug}-${(grid.start || 1) + index}`,
        box: [left + inset, top + inset, right - inset, bottom - inset],
      });
    });
  }
  return list;
}

async function main() {
  const pdfPath = findPdf();
  const { getDocument, OPS } = await import('pdfjs-dist/legacy/build/pdf.mjs');
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const pdf = await getDocument({
    data: new Uint8Array(fs.readFileSync(pdfPath)),
    isOffscreenCanvasSupported: false,
    verbosity: 0,
  }).promise;
  console.log(`Opened ${path.relative(ROOT, pdfPath)} (${pdf.numPages} pages)`);

  let written = 0;
  for (const entry of cropMap.pages) {
    const page = await pdf.getPage(entry.page);
    const img = await largestPageImage(page, OPS);
    if (!img) throw new Error(`No embedded image on page ${entry.page}. Try: python scripts/extract.py`);

    const raw = { raw: { width: img.width, height: img.height, channels: img.channels } };
    const pageBuffer = await sharp(img.data, raw).removeAlpha().png({ compressionLevel: 1 }).toBuffer();
    await sharp(pageBuffer).jpeg(JPEG).toFile(path.join(OUT_DIR, `${entry.file}.jpg`));
    written += 1;

    const sx = img.width / cropMap.base.width;
    const sy = img.height / cropMap.base.height;
    const crops = cropsForPage(entry);
    for (const { file, box } of crops) {
      const left = Math.max(0, Math.round(box[0] * sx));
      const top = Math.max(0, Math.round(box[1] * sy));
      const width = Math.min(img.width - left, Math.round((box[2] - box[0]) * sx));
      const height = Math.min(img.height - top, Math.round((box[3] - box[1]) * sy));
      await sharp(pageBuffer)
        .extract({ left, top, width, height })
        .jpeg(JPEG)
        .toFile(path.join(OUT_DIR, `${file}.jpg`));
      written += 1;
    }
    console.log(`  page ${entry.page}: ${entry.file}.jpg (${img.width}x${img.height}) + ${crops.length} crops`);
  }
  console.log(`Done. ${written} images written to ${path.relative(ROOT, OUT_DIR)}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
