// Turns full-size camera originals into responsive WebP files plus a size/blur manifest.
// Usage: npm run photos -- /path/to/originals   (originals are never modified)
import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const source = process.argv[2];
if (!source) {
  console.error("Usage: npm run photos -- /path/to/originals");
  process.exit(1);
}
const root = path.resolve(import.meta.dirname, "..");
const catalog = JSON.parse(await readFile(path.join(root, "src/data/photo-catalog.json"), "utf8"));
const manifest = {};
const exists = (file) => access(file).then(() => true, () => false);

async function convert({ file, slug, hero }) {
  const original = await readFile(path.join(source, file.includes(".") ? file : `${file}.JPG`));
  // One decode at reduced size, then every variant is made from that copy.
  const { data, info } = await sharp(original).rotate().resize({ width: 2400, height: 2400, fit: "inside" })
    .raw().toBuffer({ resolveWithObject: true });
  const base = () => sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } });
  const sizes = [640, 1080, 1600, ...(hero ? [2400] : [])].filter((w) => w <= info.width);
  const widths = sizes.length ? sizes : [info.width];
  const target = path.join(root, "public/images", slug);
  await mkdir(path.dirname(target), { recursive: true });
  for (const width of widths) {
    const out = `${target}-${width}.webp`;
    if (!(await exists(out))) await base().resize({ width }).webp({ quality: width > 1600 ? 74 : 80 }).toFile(out);
  }
  const blur = await base().resize({ width: 16 }).webp({ quality: 40 }).toBuffer();
  manifest[slug] = { w: info.width, h: info.height, widths, blur: `data:image/webp;base64,${blur.toString("base64")}` };
}

const queue = [...catalog];
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let item = queue.shift(); item; item = queue.shift()) await convert(item);
}));
const ordered = Object.fromEntries(catalog.map(({ slug }) => [slug, manifest[slug]]));
await writeFile(path.join(root, "src/data/photo-manifest.json"), JSON.stringify(ordered, null, 1) + "\n");
console.log(`${catalog.length} photos written`);
