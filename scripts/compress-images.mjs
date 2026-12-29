// Shrinks the large images in place. Run once with:
//   node scripts/compress-images.mjs
// A file is only replaced when the new version is at least 10% smaller, so
// running it again does no harm.
import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const MAX_WIDTH = {
  "src/assets/Projects": 1200,
  "src/assets/Certificates": 1200,
  "src/assets": null, // animated backgrounds keep their size
  public: 600,
};

const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;

for (const [dir, width] of Object.entries(MAX_WIDTH)) {
  for (const name of await readdir(dir)) {
    const file = path.join(dir, name);
    const type = path.extname(name).toLowerCase();
    if (![".png", ".jpg", ".jpeg", ".gif"].includes(type)) continue;
    const before = (await stat(file)).size;
    if (before < 150 * 1024) continue;

    const input = await readFile(file);
    let image = sharp(input, { animated: type === ".gif" });
    if (width) image = image.resize({ width, withoutEnlargement: true });
    if (type === ".gif") {
      image = image.gif({ effort: 10, interFrameMaxError: 6 });
    } else if (type === ".png") {
      image = image.png({ palette: true, quality: 85, effort: 10 });
    } else {
      image = image.jpeg({ quality: 80, mozjpeg: true });
    }

    const output = await image.toBuffer();
    if (output.length < before * 0.9) {
      await writeFile(file, output);
      console.log(`${file}: ${kb(before)} -> ${kb(output.length)}`);
    }
  }
}
