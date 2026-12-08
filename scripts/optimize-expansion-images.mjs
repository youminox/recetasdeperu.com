import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const [, , inputPath, slug] = process.argv;

if (!inputPath || !slug) {
  console.error('Usage: node scripts/optimize-expansion-images.mjs <inputImagePath> <slug>');
  process.exit(1);
}

const outDir = path.join(process.cwd(), 'public', 'images', 'posts');
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, `${slug}.webp`);

const qualities = [78, 72, 66, 60, 54, 48, 42];
let finalBytes = 0;

for (const q of qualities) {
  const buf = await sharp(inputPath)
    .resize(800, 450, { fit: 'cover', position: 'attention' })
    .webp({ quality: q, effort: 5 })
    .toBuffer();

  if (buf.length <= 102400 || q === qualities[qualities.length - 1]) {
    fs.writeFileSync(outPath, buf);
    finalBytes = buf.length;
    break;
  }
}

const kb = (finalBytes / 1024).toFixed(1);
if (finalBytes > 102400) {
  // Fallback resize slightly smaller if still > 100KB
  const buf = await sharp(inputPath)
    .resize(680, 382, { fit: 'cover', position: 'attention' })
    .webp({ quality: 45, effort: 6 })
    .toBuffer();
  fs.writeFileSync(outPath, buf);
  finalBytes = buf.length;
}

console.log(`✅ ${slug}.webp -> ${(finalBytes / 1024).toFixed(1)} KB`);
