import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'public', 'images');
mkdirSync(OUT, { recursive: true });

// ---- seeded RNG so output is deterministic/reproducible ----
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Warm white / cream palette — pure-white brand, no colour on the "fabric".
const CREAMS = ['#ffffff', '#fdf8f6', '#faf2ee', '#f6ede9', '#fff9f7'];
const RED = '#ad051d';
const CHARCOAL = '#262826';

const defs = (id) => `
  <defs>
    <linearGradient id="bg${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fffdfc"/>
      <stop offset="1" stop-color="#fbf1ed"/>
    </linearGradient>
    <radialGradient id="hi${id}" cx="0.5" cy="0.32" r="0.75">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.9"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <filter id="sh${id}" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="10" stdDeviation="18" flood-color="#3c2b26" flood-opacity="0.10"/>
    </filter>
  </defs>`;

const label = (name, w, h) => {
  const y = h - h * 0.11;
  return `
    <g font-family="Georgia, 'Cormorant Garamond', serif">
      <circle cx="${w * 0.5 - 6.5 * (name.length + 8) * 0.5 - 14}" cy="${y - 6}" r="4" fill="${RED}"/>
      <text x="50%" y="${y}" text-anchor="middle" font-size="${Math.round(h * 0.035)}"
        fill="${CHARCOAL}" letter-spacing="1">${name}</text>
      <text x="50%" y="${y + h * 0.05}" text-anchor="middle"
        font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(h * 0.018)}"
        fill="#8a7d78" letter-spacing="5">RHT · BEYOND LINEN</text>
    </g>`;
};

// ---- motifs ----
function stack(rand, w, h, id) {
  // folded towels / linen stack — horizontal rounded bars
  const cx = w * 0.5;
  const bars = 5 + Math.floor(rand() * 3);
  const bw = w * (0.44 + rand() * 0.08);
  const bh = h * 0.052;
  const gap = bh * 1.45;
  const total = bars * gap;
  let y = h * 0.44 - total / 2;
  let out = `<g filter="url(#sh${id})">`;
  for (let i = 0; i < bars; i++) {
    const jitter = (rand() - 0.5) * w * 0.03;
    const wi = bw * (0.9 + rand() * 0.2);
    const fill = CREAMS[i % CREAMS.length];
    out += `<rect x="${cx - wi / 2 + jitter}" y="${y}" width="${wi}" height="${bh}" rx="${bh * 0.35}" fill="${fill}" stroke="#eaddd8" stroke-width="1.2"/>`;
    // fold line
    out += `<line x1="${cx - wi / 2 + jitter + 10}" y1="${y + bh * 0.5}" x2="${cx + wi / 2 + jitter - 10}" y2="${y + bh * 0.5}" stroke="#f0e6e1" stroke-width="1"/>`;
    y += gap;
  }
  out += `</g>`;
  return out;
}

function drape(rand, w, h, id) {
  // bed linen — soft sweeping diagonal folds
  const layers = 4 + Math.floor(rand() * 2);
  let out = `<g filter="url(#sh${id})">`;
  const baseY = h * 0.3;
  for (let i = 0; i < layers; i++) {
    const off = i * h * 0.09 + rand() * 12;
    const c1 = w * (0.25 + rand() * 0.1);
    const c2 = w * (0.7 + rand() * 0.1);
    const fill = CREAMS[i % CREAMS.length];
    out += `<path d="M ${-20} ${baseY + off}
      C ${c1} ${baseY + off - h * 0.12}, ${c2} ${baseY + off + h * 0.14}, ${w + 20} ${baseY + off}
      L ${w + 20} ${h + 20} L ${-20} ${h + 20} Z"
      fill="${fill}" stroke="#efe4df" stroke-width="1.2" opacity="0.98"/>`;
  }
  out += `</g>`;
  return out;
}

function garment(rand, w, h, id) {
  // apparel — abstract hanging garment silhouette
  const cx = w * 0.5;
  const topY = h * 0.24;
  const shoulder = w * (0.16 + rand() * 0.03);
  const bodyW = w * (0.13 + rand() * 0.02);
  const botY = h * 0.66;
  const fill = CREAMS[1];
  return `
    <g filter="url(#sh${id})">
      <path d="M ${cx - shoulder} ${topY + 20}
        Q ${cx} ${topY - 26} ${cx + shoulder} ${topY + 20}
        L ${cx + bodyW} ${botY}
        Q ${cx} ${botY + 34} ${cx - bodyW} ${botY} Z"
        fill="${fill}" stroke="#e9ddd8" stroke-width="1.4"/>
      <line x1="${cx}" y1="${topY + 6}" x2="${cx}" y2="${botY + 10}" stroke="#f1e7e2" stroke-width="1.4"/>
      <circle cx="${cx}" cy="${topY - 30}" r="7" fill="none" stroke="#d9cbc5" stroke-width="2.4"/>
    </g>`;
}

function objects(rand, w, h, id) {
  // amenities — small centred flatlay objects
  const cy = h * 0.44;
  const n = 3;
  const gap = w * 0.16;
  const startX = w * 0.5 - gap;
  let out = `<g filter="url(#sh${id})">`;
  for (let i = 0; i < n; i++) {
    const x = startX + i * gap;
    const bw = w * (0.06 + rand() * 0.02);
    const bh = h * (0.14 + rand() * 0.05);
    const fill = CREAMS[(i + 1) % CREAMS.length];
    out += `<rect x="${x - bw / 2}" y="${cy - bh / 2}" width="${bw}" height="${bh}" rx="${bw * 0.28}" fill="${fill}" stroke="#e9ddd8" stroke-width="1.3"/>`;
    out += `<rect x="${x - bw * 0.22}" y="${cy - bh / 2 - bh * 0.12}" width="${bw * 0.44}" height="${bh * 0.14}" rx="3" fill="${fill}" stroke="#e9ddd8" stroke-width="1.1"/>`;
  }
  out += `</g>`;
  return out;
}

const MOTIF = {
  'bed-linen': drape,
  bath: stack,
  amenities: objects,
  apparel: garment,
  healthcare: stack,
};

function svg({ w, h, seed, category, name }) {
  const id = seed;
  const rand = rng(seed);
  const motif = MOTIF[category] || stack;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${name}">
  ${defs(id)}
  <rect width="${w}" height="${h}" fill="url(#bg${id})"/>
  <rect width="${w}" height="${h}" fill="url(#hi${id})"/>
  ${motif(rand, w, h, id)}
  ${label(name, w, h)}
</svg>`;
}

const CATS = [
  { slug: 'bed-linen', name: 'Bed Linen' },
  { slug: 'bath', name: 'Bath' },
  { slug: 'amenities', name: 'Amenities' },
  { slug: 'apparel', name: 'Apparel' },
  { slug: 'healthcare', name: 'Healthcare' },
];

let count = 0;
// 6 square variants + 1 wide per category
CATS.forEach((c, ci) => {
  for (let i = 1; i <= 6; i++) {
    const file = `${OUT}/${c.slug}-${i}.svg`;
    writeFileSync(file, svg({ w: 1000, h: 1000, seed: ci * 100 + i, category: c.slug, name: c.name }));
    count++;
  }
  writeFileSync(
    `${OUT}/${c.slug}-wide.svg`,
    svg({ w: 1600, h: 1000, seed: ci * 100 + 99, category: c.slug, name: c.name })
  );
  count++;
});

// Scene images
writeFileSync(`${OUT}/scene-hero.svg`, svg({ w: 2000, h: 1200, seed: 9001, category: 'bed-linen', name: 'Beyond Linen' }));
writeFileSync(`${OUT}/scene-heritage.svg`, svg({ w: 1200, h: 1500, seed: 9002, category: 'bath', name: 'Since 1992' }));
writeFileSync(`${OUT}/scene-about.svg`, svg({ w: 1200, h: 1500, seed: 9003, category: 'bed-linen', name: 'Our Craft' }));
writeFileSync(`${OUT}/scene-quality.svg`, svg({ w: 1200, h: 900, seed: 9004, category: 'bath', name: 'Quality' }));
count += 4;

console.log(`Wrote ${count} SVG images to ${OUT}`);
