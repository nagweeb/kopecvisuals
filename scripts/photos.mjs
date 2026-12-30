// Turns the originals into web sizes: node scripts/photos.mjs. Originals stay on the computer, never in the repository.
// Folders: originals/drive/sports, news, events and about. IMG_1859.jpeg in sports becomes "sports-1859".
import sharp from 'sharp';
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
const from = 'originals/drive', slug = (f) => f.replace(/\.\w+$/, '').replace(/\(\d\)|-Duplicate/g, '').replace(/^(IMG|SCRL)_/, '').replace(/^K89A/, 'k').toLowerCase();
/** White frames around two of the pictures, cut off: left, top, width, height */
const crop = { 'sports-5744': [28, 334, 1096, 868], 'news-0018': [36, 37, 1156, 1462] };
await rm('public/photos', { recursive: true, force: true }); await mkdir('public/photos', { recursive: true }); sharp.concurrency(2);
const sizes = {}, queue = []; for (const set of ['sports', 'news', 'events']) for (const f of await readdir(`${from}/${set}`)) queue.push([`${set}-${slug(f)}`, `${from}/${set}/${f}`]);
const total = queue.length;
const work = async () => { for (let e; (e = queue.shift()); ) {
  const [id, file] = e, box = crop[id]; if (sizes[id]) throw new Error(`Two photos named ${id}`); sizes[id] = [0, 0]; let src = sharp(file).rotate(); if (box) src = src.extract({ left: box[0], top: box[1], width: box[2], height: box[3] });
  const { data, info } = await src.removeAlpha().raw().toBuffer({ resolveWithObject: true }), raw = { raw: { width: info.width, height: info.height, channels: info.channels } }; sizes[id] = [info.width, info.height];
  // The width follows the longer side, so tall and wide photos weigh about the same.
  for (const [side, q] of [[640, 70], [1200, 74], [2000, 80]]) await sharp(data, raw).resize({ width: side, height: side, fit: 'inside', withoutEnlargement: true }).webp({ quality: q, effort: 4 }).toFile(`public/photos/${id}-${side}.webp`);
} };
await Promise.all([work(), work(), work(), work()]);
await writeFile('src/data/sizes.json', JSON.stringify(Object.fromEntries(Object.entries(sizes).sort()), null, 1) + '\n');

// Logan: file, then left, top, width, height
const me = { 'camera': ['IMG_9814.jpeg', 180, 230, 1080, 1350], 'walking': ['IMG_9298.jpeg', 0, 190, 1365, 1820], 'gym': ['IMG_9812.jpeg', 140, 150, 1080, 1440], 'peace': ['IMG_9815.jpeg', 170, 230, 1080, 1440] };
await Promise.all(Object.entries(me).flatMap(([id, [f, left, top, width, height]]) => [560, 1000].map((w) => sharp(`${from}/about/${f}`).rotate().extract({ left, top, width, height }).resize({ width: w }).webp({ quality: 78 }).toFile(`public/logan-${id}-${w}.webp`))));
console.log(total, 'photos');
