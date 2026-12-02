// Iconos: Lucide (trazo, licencia ISC), Simple Icons (CC0) y SVGs oficiales personalizados en tools/assets/icons/.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { r, luminance, lighten } from './util.mjs';

const libDir = path.dirname(fileURLToPath(import.meta.url));
const nm = path.join(libDir, '..', 'node_modules');
const customDir = path.join(libDir, '..', 'assets', 'icons');
const lucideDir = path.join(nm, 'lucide-static', 'icons');
const siDir = path.join(nm, 'simple-icons', 'icons');
const siData = JSON.parse(fs.readFileSync(path.join(nm, 'simple-icons', 'data', 'simple-icons.json'), 'utf8'));

const CUSTOM_COLORS = {
  openai: '#F5F6F8',
  aws: '#FF9900',
  linkedin: '#0A66C2',
  fiverr: '#1DBF73',
  whatsapp: '#25D366',
  github: '#F5F6F8',
};

const lucideCache = new Map();

function lucideInner(name) {
  if (!lucideCache.has(name)) {
    const file = path.join(lucideDir, `${name}.svg`);
    if (!fs.existsSync(file)) throw new Error(`Icono Lucide no encontrado: ${name}`);
    const raw = fs.readFileSync(file, 'utf8');
    const inner = raw
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<svg[\s\S]*?>/, '')
      .replace(/<\/svg>\s*$/, '')
      .replace(/\s+/g, ' ')
      .trim();
    lucideCache.set(name, inner);
  }
  return lucideCache.get(name);
}

export function lucide(name, { x = 0, y = 0, size = 24, color = 'currentColor', sw = 2, attrs = '' } = {}) {
  const s = size / 24;
  return (
    `<g transform="translate(${r(x)} ${r(y)}) scale(${+s.toFixed(4)})" fill="none" stroke="${color}" ` +
    `stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${attrs ? ' ' + attrs : ''}>` +
    lucideInner(name) +
    `</g>`
  );
}

/** Carga un SVG de marca desde tools/assets/icons/ o Simple Icons. */
export function brand(slug) {
  const customFile = path.join(customDir, `${slug}.svg`);
  if (fs.existsSync(customFile)) {
    const svg = fs.readFileSync(customFile, 'utf8');
    const paths = [...svg.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map((m) => m[1]);
    if (paths.length) {
      return { d: paths.join(' '), hex: CUSTOM_COLORS[slug] || '#F5F6F8' };
    }
  }
  const file = path.join(siDir, `${slug}.svg`);
  if (!fs.existsSync(file)) return null;
  const svg = fs.readFileSync(file, 'utf8');
  const d = svg.match(/<path d="([^"]+)"/)?.[1];
  const hex = '#' + (siData.find((i) => i.slug === slug)?.hex || 'ffffff');
  return { d, hex };
}

export function hasBrand(slug) {
  return !!brand(slug);
}

export function brandOnDark(slug) {
  const b = brand(slug);
  if (!b) return '#F5F6F8';
  return luminance(b.hex) < 0.14 ? lighten(b.hex, 0.88) : b.hex;
}

export function brandIcon(slug, { x = 0, y = 0, size = 24, fill } = {}) {
  const b = brand(slug);
  if (!b) return '';
  const s = size / 24;
  return `<path transform="translate(${r(x)} ${r(y)}) scale(${+s.toFixed(4)})" fill="${fill || brandOnDark(slug)}" d="${b.d}"/>`;
}
