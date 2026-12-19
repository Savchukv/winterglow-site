// Regenerates every optimized image and the demo clip in public/ from media-src/.
// Requires ffmpeg on PATH for the video steps (brew install ffmpeg).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync } from 'node:fs';
import sharp from 'sharp';

const SRC = 'media-src';
const OUT = 'public/media';
const VIDEO = `${SRC}/video_1999.mov`;
const FRAME = `${SRC}/frame-desktop.jpg`;
const FRAME_TIME = '4';

mkdirSync(OUT, { recursive: true });

const ffmpeg = (...args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });

if (existsSync(VIDEO)) {
  ffmpeg('-ss', FRAME_TIME, '-i', VIDEO, '-frames:v', '1', '-q:v', '1', FRAME);

  // 7 s clip, downscaled to 1280 px at 30 fps, no audio.
  const clip = ['-ss', '0.5', '-t', '7', '-i', VIDEO, '-an', '-vf', 'fps=30,scale=1280:-2'];
  ffmpeg(...clip, '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${OUT}/winterglow-demo.mp4`);
  ffmpeg(...clip, '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '42', '-row-mt', '1', `${OUT}/winterglow-demo.webm`);
} else if (!existsSync(FRAME)) {
  throw new Error(`Put ${VIDEO} or ${FRAME} into ${SRC}/`);
}

async function variants(input, name, widths, { crop, avifQuality = 52, webpQuality = 74 } = {}) {
  for (const width of widths) {
    let img = sharp(input);
    if (crop) img = img.extract(crop);
    img = img.resize({ width, withoutEnlargement: true });
    await img.clone().avif({ quality: avifQuality, effort: 6 }).toFile(`${OUT}/${name}-${width}.avif`);
    await img.clone().webp({ quality: webpQuality, effort: 6 }).toFile(`${OUT}/${name}-${width}.webp`);
  }
}

const { width: W, height: H } = await sharp(FRAME).metadata();
const sx = W / 4096;
const sy = H / 2258;
const box = (left, top, width, height) => ({
  left: Math.round(left * sx), top: Math.round(top * sy),
  width: Math.round(width * sx), height: Math.round(height * sy),
});

// Wide desktop hero (full frame).
await variants(FRAME, 'hero', [960, 1440, 1920, 2560]);
// Portrait phone crop centred on the cabin, with the menu-bar garland on top.
await variants(FRAME, 'hero-mobile', [480, 720, 960], { crop: box(760, 0, 1806, 2258) });
// Dock garland close-up.
await variants(FRAME, 'dock', [800, 1200, 1600], { crop: box(1240, 1838, 1620, 420) });
// Menu-bar garland strip.
await variants(FRAME, 'menubar', [800, 1200, 1600], { crop: box(0, 0, 2200, 380) });
// Snow detail: falling snow over the trees on the right.
await variants(FRAME, 'snow', [640, 960, 1280], { crop: box(2350, 380, 1500, 1100) });

// Settings window screenshots (Retina, ~2100 px wide).
await variants(`${SRC}/settings-garlands-ru.png`, 'settings-garlands', [640, 1024, 1600], { avifQuality: 60, webpQuality: 80 });
await variants(`${SRC}/settings-general-ru.png`, 'settings-general', [640, 1024, 1600], { avifQuality: 60, webpQuality: 80 });
await variants(`${SRC}/settings-lights-en.png`, 'settings-lights-en', [640, 1024, 1600], { avifQuality: 60, webpQuality: 80 });
await variants(`${SRC}/settings-general-en.png`, 'settings-general-en', [640, 1024, 1600], { avifQuality: 60, webpQuality: 80 });

// Video poster.
await sharp(FRAME).resize({ width: 1280 }).webp({ quality: 70 }).toFile(`${OUT}/winterglow-demo-poster.webp`);

// App icon: cut the squircle out of the white background.
const ICON_BOX = { left: 98, top: 96, size: 826, radius: 186 };
const mask = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${ICON_BOX.size}" height="${ICON_BOX.size}">` +
  `<rect width="100%" height="100%" rx="${ICON_BOX.radius}" ry="${ICON_BOX.radius}" fill="#fff"/></svg>`,
);
const icon = await sharp(`${SRC}/app-icon.jpg`)
  .extract({ left: ICON_BOX.left, top: ICON_BOX.top, width: ICON_BOX.size, height: ICON_BOX.size })
  .ensureAlpha()
  .composite([{ input: mask, blend: 'dest-in' }])
  .png()
  .toBuffer();
const padded = (size, pad) => sharp(icon)
  .resize(size - pad * 2, size - pad * 2)
  .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } });

await sharp(icon).resize(512).png({ compressionLevel: 9 }).toFile(`${SRC}/app-icon-transparent.png`);
for (const size of [128, 256]) {
  await sharp(icon).resize(size).webp({ quality: 82 }).toFile(`${OUT}/icon-${size}.webp`);
  await sharp(icon).resize(size).avif({ quality: 60 }).toFile(`${OUT}/icon-${size}.avif`);
}
await padded(32, 1).png().toFile('public/favicon-32.png');
await padded(180, 0).flatten({ background: '#0b1433' }).png().toFile('public/apple-touch-icon.png');
// favicon.ico is a single 48 px PNG-in-ICO.
{
  const png = await padded(48, 2).png().toBuffer();
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
  header.writeUInt8(48, 6); header.writeUInt8(48, 7); header.writeUInt8(0, 8); header.writeUInt8(0, 9);
  header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
  header.writeUInt32LE(png.length, 14); header.writeUInt32LE(22, 18);
  const { writeFileSync } = await import('node:fs');
  writeFileSync('public/favicon.ico', Buffer.concat([header, png]));
}

// Open Graph image, 1200x630: desktop frame with icon and name.
const og = (title) => Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">` +
  `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050b24" stop-opacity=".15"/>` +
  `<stop offset="1" stop-color="#050b24" stop-opacity=".85"/></linearGradient></defs>` +
  `<rect width="1200" height="630" fill="url(#g)"/>` +
  `<text x="200" y="548" font-family="-apple-system, Helvetica, Arial, sans-serif" font-size="64" font-weight="700" fill="#fff">WinterGlow</text>` +
  `<text x="200" y="590" font-family="-apple-system, Helvetica, Arial, sans-serif" font-size="28" fill="#dfe6ff">${title}</text></svg>`,
);
for (const [lang, title] of [['ru', 'Новогодние гирлянды и снег на экране Mac'], ['en', 'Holiday lights and snow on your Mac screen']]) {
  await sharp(FRAME)
    .resize(1200, 630, { fit: 'cover', position: 'top' })
    .composite([
      { input: og(title) },
      { input: await sharp(icon).resize(140).png().toBuffer(), left: 44, top: 462 },
    ])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`public/og-${lang}.jpg`);
}

for (const f of ['winterglow-demo.mp4', 'winterglow-demo.webm']) {
  if (existsSync(`${OUT}/${f}`)) console.log(f, Math.round(statSync(`${OUT}/${f}`).size / 1024), 'KB');
}
console.log('Media ready.');
