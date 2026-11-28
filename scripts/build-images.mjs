// Erzeugt aus allen Bildern in public/images/ (jpg/png/webp) verkleinerte
// WebP-Varianten in public/images/_generated/. Läuft automatisch vor
// "npm run dev" und "npm run build".
import { readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [640, 960, 1280, 1920, 2560]; // = lib/image-widths.ts
const SRC = path.resolve("public/images");
const OUT = path.join(SRC, "_generated");

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f) && !f.startsWith("og."));

for (const file of files) {
  const input = path.join(SRC, file);
  const base = file.replace(/\.[^.]+$/, "");
  const srcTime = (await stat(input)).mtimeMs;
  for (const w of WIDTHS) {
    const target = path.join(OUT, `${base}-${w}.webp`);
    try {
      if ((await stat(target)).mtimeMs >= srcTime) continue;
    } catch {}
    await sharp(input).resize({ width: w, withoutEnlargement: false }).webp({ quality: 72 }).toFile(target);
  }
}
console.log(`Bilder: ${files.length} Datei(en) × ${WIDTHS.length} Breiten → public/images/_generated/`);
