import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const source = path.join(root, 'content', 'home', 'images', 'hero-home.jpg');
const outputDir = path.join(root, 'public', 'og');
const output = path.join(outputDir, 'default.jpg');

await mkdir(outputDir, { recursive: true });

const photo = await sharp(source)
  .resize({ width: 520, height: 630, fit: 'cover', position: 'attention' })
  .toBuffer();

const overlay = Buffer.from(`
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#FDFAF6" />
  <circle cx="88" cy="170" r="26" fill="none" stroke="#D97941" stroke-width="1.5" />
  <text x="88" y="176" text-anchor="middle" font-family="Courier New, monospace" font-size="14" letter-spacing="2" fill="#333333">FF</text>
  <text x="64" y="280" font-family="Arial, Helvetica, sans-serif" font-size="64" font-weight="600" fill="#333333">Faby Fonseca</text>
  <text x="66" y="320" font-family="Courier New, monospace" font-size="16" letter-spacing="8" fill="#5F5F5F">FOTOGRAFIA</text>
  <text x="64" y="410" font-family="Arial, Helvetica, sans-serif" font-size="27" fill="#333333">Histórias reais,</text>
  <text x="64" y="446" font-family="Arial, Helvetica, sans-serif" font-size="27" fill="#333333">registradas com sensibilidade</text>
</svg>
`);

await sharp(overlay)
  .composite([{ input: photo, left: 680, top: 0 }])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(output);

console.log(`Imagem de compartilhamento gerada em ${path.relative(root, output)}.`);
