// Genera favicons PNG y la imagen Open Graph (1200x630) con Playwright.
// Uso: node scripts/brand-assets.mjs  (requiere Playwright + Chromium)
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const svg = readFileSync(join(root, 'src/static/favicon.svg'), 'utf8');
const font = (f) => 'data:font/woff2;base64,' + readFileSync(join(root, 'src/assets/fonts', f)).toString('base64');
const img = (f) => 'data:image/webp;base64,' + readFileSync(join(root, 'src/assets/img', f)).toString('base64');

const browser = await chromium.launch();
const page = await browser.newPage();
for (const [size, file, bg] of [[32, 'favicon-32.png', 'transparent'], [180, 'apple-touch-icon.png', '#47252f'], [512, 'icon-512.png', 'transparent']]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>html,body{margin:0;background:${bg}}svg{width:${size}px;height:${size}px;display:block}</style>${svg}`);
  await page.screenshot({ path: join(root, 'src/static', file), omitBackground: bg === 'transparent' });
}
await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(`<style>
@font-face{font-family:S;src:url(${font('instrument-serif-latin-400-normal.woff2')})}
@font-face{font-family:S;font-style:italic;src:url(${font('instrument-serif-latin-400-italic.woff2')})}
@font-face{font-family:N;src:url(${font('instrument-sans-latin-500-normal.woff2')})}
html,body{margin:0;width:1200px;height:630px;background:#f3f1ea;overflow:hidden}
.w{position:relative;height:100%;padding:56px 64px;box-sizing:border-box}
.l{font:500 15px N;letter-spacing:.14em;text-transform:uppercase;color:#47252f}
h1{font:400 108px/.88 S;color:#5b1d1f;margin:48px 0 0;letter-spacing:-.025em;max-width:640px}
h1 em{color:#d15e45}
.i{position:absolute;right:64px;top:56px;width:380px;height:475px;background:#3a151b url(${img('champagne-planners-1200.webp')}) 50% 50%/cover}
.s{position:absolute;right:400px;top:420px;width:120px}
.b{position:absolute;left:64px;bottom:52px;font:400 34px S;color:#47252f;display:flex;gap:10px;align-items:center}
</style><div class="w"><div class="l">Maga Studio — Branding &amp; dirección de arte</div><h1>Marcas con <em>magia</em>, diseñadas con criterio.</h1><div class="i"></div><img class="s" src="${img('star-lilac-480.webp')}"><div class="b"><span style="color:#d15e45">✷</span> magastudio.xyz</div></div>`);
await page.waitForTimeout(300);
await page.screenshot({ path: join(root, 'src/assets/brand/og.jpg'), type: 'jpeg', quality: 86 });
await browser.close();
console.log('brand assets ok');
