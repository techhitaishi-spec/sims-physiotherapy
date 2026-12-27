// Builds the news photos: one small and one large WebP per picture, plus src/data/events.json with their sizes.
// Usage: node scripts/optimize-events.mjs /path/to/event-list.json /path/to/event-photos
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const [list, folder] = process.argv.slice(2);
if (!list || !folder) { console.error("Usage: node scripts/optimize-events.mjs event-list.json photo-folder"); process.exit(1); }
const root = path.resolve(import.meta.dirname, "..");
const events = JSON.parse(await readFile(list, "utf8"));
const jobs = events.flatMap((event) => event.photos.map((file, i) => ({ event, file, i })));

await Promise.all(Array.from({ length: 4 }, async () => {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    const target = path.join(root, "public/events", job.event.id);
    await mkdir(target, { recursive: true });
    const source = sharp(await readFile(path.join(folder, job.file))).rotate();
    const { data, info } = await source.resize({ width: 1280, height: 1280, fit: "inside", withoutEnlargement: true }).toBuffer({ resolveWithObject: true });
    await sharp(data).webp({ quality: 74 }).toFile(path.join(target, `${job.i + 1}.webp`));
    await sharp(data).resize({ width: 560, withoutEnlargement: true }).webp({ quality: 72 }).toFile(path.join(target, `${job.i + 1}-s.webp`));
    job.event.photos[job.i] = [info.width, info.height];
  }
}));
await writeFile(path.join(root, "src/data/events.json"), "[\n" + events.map((e) => JSON.stringify(e)).join(",\n") + "\n]\n");
console.log(`${events.length} events, ${events.reduce((n, e) => n + e.photos.length, 0)} photos`);
