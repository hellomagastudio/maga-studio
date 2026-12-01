// One-off asset pipeline: converts the original Canva exports into
// optimized, semantically named WebP renditions + compressed reels.
// Usage: node scripts/process-assets.mjs <raw-dir>
// Requires ImageMagick (convert/identify) and ffmpeg on PATH.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const raw = process.argv[2];
if (!raw) throw new Error('Pass the raw assets directory');
const map = JSON.parse(readFileSync(join(root, 'scripts/asset-map.json'), 'utf8'));
const reels = JSON.parse(readFileSync(join(root, 'scripts/reels.json'), 'utf8'));
const imgOut = join(root, 'src/assets/img');
const vidOut = join(root, 'src/assets/video');
mkdirSync(imgOut, { recursive: true });
mkdirSync(vidOut, { recursive: true });

const WIDTHS = [480, 800, 1200, 1800, 2400];
const manifest = {};
const size = (f) => execFileSync('identify', ['-format', '%w %h', f + '[0]']).toString().split(' ').map(Number);

function renditions(name, src, maxW = 2400) {
  const [w, h] = size(src);
  const widths = WIDTHS.filter((x) => x < w && x <= maxW);
  if (w <= maxW) widths.push(w); else widths.push(maxW);
  const uniq = [...new Set(widths)].sort((a, b) => a - b);
  for (const rw of uniq) {
    const out = join(imgOut, `${name}-${rw}.webp`);
    if (!existsSync(out)) execFileSync('convert', [src + '[0]', '-strip', '-resize', `${rw}x`, '-quality', '78', '-define', 'webp:method=6', out]);
  }
  manifest[name] = { w, h, widths: uniq };
}

for (const [name, file] of Object.entries(map)) renditions(name, join(raw, 'media', file));
for (const r of reels) {
  renditions(`reel-${r.slug}`, join(raw, 'video', r.poster), 720);
  const out = join(vidOut, `${r.slug}.mp4`);
  if (!existsSync(out)) execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', join(raw, 'video', r.video), '-vf', 'scale=720:-2', '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', out]);
}
writeFileSync(join(root, 'src/data/images.json'), JSON.stringify(manifest, null, 1));
console.log('images:', Object.keys(manifest).length, 'reels:', reels.length);
