// Turns the originals into web sizes: node scripts/photos.mjs. Originals stay on the computer, never in the repository.
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
const ig = (n) => `originals/ig/${n}.jpg`, px = (n) => `originals/img_${n}.jpg`;
/** id: [file, crop as left, top, width, height] */
const list = {
  'sports-01': [ig('18')], 'sports-02': [ig('12')], 'sports-03': [ig('26')], 'sports-04': [ig('17')], 'sports-05': [ig('21')], 'sports-06': [ig('19')], 'sports-07': [ig('15')],
  'sports-08': [px(8079)], 'sports-09': [px(8147)], 'sports-10': [ig('14')], 'sports-11': [ig('24')], 'sports-12': [px(8180)], 'sports-13': [px(6807)], 'sports-14': [px(8189)],
  'sports-15': [ig('25')], 'sports-16': [px(6925)], 'sports-17': [px(8201)], 'sports-18': [px(6816)], 'sports-19': [px(8208)], 'sports-20': [ig('29')],
  'news-01': [ig('pan30')], 'news-02': [ig('38')], 'news-03': [ig('43')], 'news-04': [ig('33'), [66, 58, 2028, 2566]], 'news-05': [ig('34')], 'news-06': [ig('35')], 'news-07': [ig('37')],
  'news-08': [ig('36'), [66, 62, 1360, 2560]], 'news-09': [ig('42')], 'news-10': [ig('27')], 'news-11': [px(6929)],
  'events-01': [ig('pan01')], 'events-02': [ig('28')], 'events-03': [ig('00'), [68, 1540, 2024, 1090]], 'events-04': [ig('09')], 'events-05': [ig('08')], 'events-06': [ig('06')],
  'events-07': [px(6154)], 'events-08': [px(6139)], 'events-09': [px(6121)],
};
await mkdir('public/photos', { recursive: true }); sharp.concurrency(2);
const sizes = {}, queue = Object.entries(list);
const work = async () => { for (let e; (e = queue.shift()); ) {
  const [id, [file, box]] = e; let src = sharp(file); if (box) src = src.extract({ left: box[0], top: box[1], width: box[2], height: box[3] });
  const base = await src.removeAlpha().raw().toBuffer({ resolveWithObject: true }), raw = { raw: { width: base.info.width, height: base.info.height, channels: base.info.channels } }; sizes[id] = [base.info.width, base.info.height];
  // The width follows the longer side, so tall and wide photos weigh about the same.
  for (const [side, q] of [[640, 70], [1200, 74], [2000, 80]]) await sharp(base.data, raw).resize({ width: side, height: side, fit: 'inside', withoutEnlargement: true }).webp({ quality: q, effort: 4 }).toFile(`public/photos/${id}-${side}.webp`);
} };
await Promise.all([work(), work(), work(), work()]);
await writeFile('src/data/sizes.json', JSON.stringify(Object.fromEntries(Object.entries(sizes).sort()), null, 1) + '\n');

// The hero: the black point is lowered so the edges of the photo disappear into the page.
const hero = sharp(ig('18')).linear(1.16, -44).greyscale();
await Promise.all([[900, 68], [1600, 74]].map(([w, q]) => hero.clone().resize({ width: w }).webp({ quality: q }).toFile(`public/hero-${w}.webp`)));

// The portrait: the words Logan put on the picture for Instagram are covered with the plain wall beside them.
const me = ig('11'), wall = async (left, top, width, height, x, y) => { const soft = Buffer.from(`<svg width="${width}" height="${height}"><defs><filter id="b"><feGaussianBlur stdDeviation="9"/></filter></defs><rect x="18" y="18" width="${width - 36}" height="${height - 36}" fill="#fff" filter="url(#b)"/></svg>`);
  return { input: await sharp(me).extract({ left, top, width, height }).ensureAlpha().composite([{ input: soft, blend: 'dest-in' }]).png().toBuffer(), left: x, top: y }; };
const clean = await sharp(me).composite([await wall(880, 420, 440, 165, 925, 235), await wall(900, 420, 240, 165, 750, 235)]).jpeg({ quality: 95 }).toBuffer();
await Promise.all([560, 1000].map((w) => sharp(clean).extract({ left: 250, top: 180, width: 900, height: 1125 }).resize({ width: w }).webp({ quality: 78 }).toFile(`public/logan-${w}.webp`)));
console.log(Object.keys(sizes).length, 'photos');
