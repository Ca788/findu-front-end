/**
 * Gera os ícones do app (web e Android) a partir do símbolo da marca.
 * Rode com: node scripts/generate-brand-icons.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import sharp from 'sharp';

const INK = '#F3EEEF';
const BG = '#000000';

const MARK = (color, stroke) => `
  <circle cx="50" cy="50" r="47" fill="none" stroke="${color}" stroke-width="${stroke}"/>
  <g transform="rotate(-30 50 50)">
    <path d="M50,10 A40,40 0 0 0 50,90 A20,20 0 0 0 50,50 A20,20 0 0 1 50,10 Z M50,63.5 L56.5,70 L50,76.5 L43.5,70 Z" fill="${color}" fill-rule="evenodd"/>
    <path d="M50,23.5 L56.5,30 L50,36.5 L43.5,30 Z" fill="${color}"/>
  </g>`;

function squareIcon(size, { background, color, inset }) {
  const scale = (100 - inset * 2) / 100;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">
  ${background ? `<rect width="100" height="100" fill="${background}"/>` : ''}
  <g transform="translate(${inset} ${inset}) scale(${scale})">${MARK(color, 5)}</g>
</svg>`;
}

async function png(target, svg, size) {
  mkdirSync(dirname(target), { recursive: true });
  await sharp(Buffer.from(svg)).resize(size, size).png().toFile(target);
  console.log('→', target);
}

const root = resolve(import.meta.dirname, '..');

const web = [
  ['app/icon.png', 512, { background: BG, color: INK, inset: 18 }],
  ['app/apple-icon.png', 180, { background: BG, color: INK, inset: 16 }],
];

// Densidades do Android: o ícone adaptativo reserva as bordas para a máscara.
const android = [
  ['mdpi', 48, 108],
  ['hdpi', 72, 162],
  ['xhdpi', 96, 216],
  ['xxhdpi', 144, 324],
  ['xxxhdpi', 192, 432],
];

for (const [path, size, opts] of web) {
  await png(resolve(root, path), squareIcon(size, opts), size);
}

for (const [density, legacy, adaptive] of android) {
  const dir = `android/app/src/main/res/mipmap-${density}`;
  await png(
    resolve(root, `${dir}/ic_launcher.png`),
    squareIcon(legacy, { background: BG, color: INK, inset: 16 }),
    legacy,
  );
  await png(
    resolve(root, `${dir}/ic_launcher_round.png`),
    squareIcon(legacy, { background: BG, color: INK, inset: 16 }),
    legacy,
  );
  // Foreground do adaptive icon: 1/3 das bordas é zona de corte.
  await png(
    resolve(root, `${dir}/ic_launcher_foreground.png`),
    squareIcon(adaptive, { background: null, color: INK, inset: 30 }),
    adaptive,
  );
}

writeFileSync(
  resolve(root, 'android/app/src/main/res/values/ic_launcher_background.xml'),
  `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">${BG}</color>
</resources>
`,
);
console.log('→ ic_launcher_background.xml');
