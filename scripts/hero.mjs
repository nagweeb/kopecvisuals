// The home page photo in two layers, so the name can sit between them: node scripts/hero.mjs
// originals/hero-player.png is the same photo with the background removed at cutsubject.com. It stays on this computer with the originals.
import sharp from 'sharp';
const src = 'originals/drive/sports/IMG_1859.jpeg', w = 1353, h = 1787, sizes = [[800, 64], [1080, 62], [w, 66]];
// The blurred teammate on the left is toned down so the name stays readable in front of him.
const burn = Buffer.from(`<svg width="${w}" height="${h}"><defs><radialGradient id="g"><stop offset=".5" stop-color="#101314" stop-opacity=".78"/><stop offset="1" stop-color="#101314" stop-opacity="0"/></radialGradient></defs><ellipse cx="300" cy="960" rx="330" ry="420" fill="url(#g)"/></svg>`);
const player = 'originals/hero-player.png';
const back = await sharp(src).composite([{ input: burn }, { input: player }]).removeAlpha().png().toBuffer();
await Promise.all(sizes.flatMap(([s, q]) => [sharp(back).resize({ width: s }).webp({ quality: q }).toFile(`public/hero-${s}.webp`), sharp(player).resize({ width: s }).webp({ quality: q, alphaQuality: 90 }).toFile(`public/hero-front-${s}.webp`)]));
