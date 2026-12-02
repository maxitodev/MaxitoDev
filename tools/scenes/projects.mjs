// Tarjetas de los 7 proyectos reales en producción con capturas reales embebidas
// y estética de browser chrome Obsidian & Crimson idéntica a https://maxitodev.com.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Doc } from '../lib/svg.mjs';
import { C } from '../lib/theme.mjs';
import { lucide } from '../lib/icons.mjs';
import { chipRow, paragraph } from '../lib/ui.mjs';
import { r, wrap } from '../lib/util.mjs';

const assetsDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'assets');

export function projectCard({ F, p }) {
  if (p.wide) return wideProjectCard({ F, p });

  const W = 490;
  const CHROME = 36;
  const SHOT_H = 218;
  const TOP = CHROME + SHOT_H;
  const H = 434;
  const PAD = 22;

  const doc = new Doc({ w: W, h: H, title: p.name, desc: `${p.text} ${p.url}` });
  const shotB64 = fs.readFileSync(path.join(assetsDir, p.thumb)).toString('base64');

  doc.def(`<clipPath id="clipShot"><rect x="1" y="${CHROME}" width="${W - 2}" height="${SHOT_H}"/></clipPath>`);
  doc.def(
    `<linearGradient id="shotFade" x1="0" y1="0" x2="0" y2="1">` +
      `<stop offset="0" stop-color="${C.elevated}" stop-opacity="0"/>` +
      `<stop offset=".8" stop-color="${C.elevated}" stop-opacity="0"/>` +
      `<stop offset="1" stop-color="${C.elevated}" stop-opacity=".95"/>` +
      `</linearGradient>`,
  );

  let b = '';
  // Base tarjeta Obsidian
  b += `<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="20" fill="${C.elevated}" stroke="${C.border}" stroke-width="1.5"/>`;

  // Browser chrome superior (idéntico al stage de maxitodev.com)
  b += `<path d="M1 ${CHROME}V20A19 19 0 0 1 20 1H${W - 20}A19 19 0 0 1 ${W - 1} 20V${CHROME}Z" fill="${C.carbon}"/>`;
  b += `<circle cx="20" cy="${CHROME / 2}" r="4.5" fill="${C.crimson}"/>`;
  b += `<circle cx="35" cy="${CHROME / 2}" r="4.5" fill="#3A3F52"/>`;
  b += `<circle cx="50" cy="${CHROME / 2}" r="4.5" fill="#3A3F52"/>`;

  // Pill de dominio en vivo
  const dom = p.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const domW = Math.ceil(24 + F.mono.measure(dom, 12.5) + 14);
  const domX = (W - domW) / 2;
  b += `<rect x="${r(domX)}" y="7" width="${domW}" height="22" rx="7" fill="${C.void}" stroke="${C.borderSoft}" stroke-width="1"/>`;
  b += `<circle cx="${r(domX + 12)}" cy="18" r="3.2" fill="${C.emerald}"/>`;
  b += doc.text(F.mono, dom, { x: domX + 21, y: 22.5, size: 12.5, fill: C.titanium }).svg;

  // Badge país a la derecha del chrome
  b += doc.text(F.mono, p.countryShort, { x: W - 16, y: 22.5, size: 11.5, fill: C.muted, anchor: 'end' }).svg;

  // Captura real del sitio web
  b += `<g clip-path="url(#clipShot)">`;
  b += `<rect x="1" y="${CHROME}" width="${W - 2}" height="${SHOT_H}" fill="${C.void}"/>`;
  b += `<image href="data:image/webp;base64,${shotB64}" x="1" y="${CHROME}" width="${W - 2}" height="${SHOT_H}" preserveAspectRatio="xMidYMin slice"/>`;
  b += `<rect x="1" y="${CHROME}" width="${W - 2}" height="${SHOT_H}" fill="url(#shotFade)"/>`;
  b += `</g>`;
  b += `<line x1="1" x2="${W - 1}" y1="${TOP}" y2="${TOP}" stroke="${C.border}" stroke-width="1"/>`;

  // Botón flotante carmesí ↗
  const bx = W - PAD - 18;
  const by = TOP + 34;
  b += `<circle cx="${bx}" cy="${by}" r="18" fill="${C.crimsonTint}" stroke="${C.crimson}" stroke-opacity=".55" stroke-width="1.3"/>`;
  b += lucide('arrow-up-right', { x: bx - 9, y: by - 9, size: 18, color: C.crimsonBright, sw: 2.3 });

  // Categoría + Título
  const catW = Math.ceil(F.bold.measure(p.category, 12) + 18);
  b += `<rect x="${PAD}" y="${TOP + 14}" width="${catW}" height="22" rx="6" fill="${C.crimsonTint}"/>`;
  b += doc.text(F.bold, p.category, { x: PAD + 9, y: TOP + 29, size: 12, fill: C.crimsonBright }).svg;

  b += doc.text(F.display, p.name, { x: PAD, y: TOP + 68, size: 29, fill: C.white }).svg;

  // Descripción concisa (2 líneas)
  const lines = wrap(F.text, p.text, 15.5, W - PAD * 2);
  b += paragraph(doc, F.text, lines.slice(0, 2), { x: PAD, y: TOP + 94, size: 15.5, lh: 22, fill: C.muted }).svg;

  // Etiquetas de stack (fila única)
  const row = chipRow(doc, F.bold, p.tags, {
    x: PAD,
    y: H - 44,
    maxW: W - PAD * 2,
    size: 12.5,
    h: 26,
    padX: 11,
    gap: 8,
    fg: C.titanium,
    fill: C.card,
    stroke: C.border,
    sw: 1,
  });
  b += row.svg;

  doc.add(b);
  return doc.render();
}

/** Tarjeta horizontal ancho completo (1000×252) para cerrar los 7 proyectos sin huecos huérfanos. */
function wideProjectCard({ F, p }) {
  const W = 1000;
  const H = 252;
  const CHROME = 34;
  const IMG_W = 430;
  const PAD = 28;

  const doc = new Doc({ w: W, h: H, title: p.name, desc: `${p.text} ${p.url}` });
  const shotB64 = fs.readFileSync(path.join(assetsDir, p.thumb)).toString('base64');

  doc.def(`<clipPath id="wShot"><rect x="16" y="${16 + CHROME}" width="${IMG_W}" height="${H - 32 - CHROME}" rx="0"/></clipPath>`);
  doc.def(`<clipPath id="wBrowser"><rect x="16" y="16" width="${IMG_W}" height="${H - 32}" rx="14"/></clipPath>`);

  let b = '';
  b += `<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="20" fill="${C.elevated}" stroke="${C.border}" stroke-width="1.5"/>`;

  // Mini navegador izquierdo con captura real
  b += `<g clip-path="url(#wBrowser)">`;
  b += `<rect x="16" y="16" width="${IMG_W}" height="${H - 32}" fill="${C.void}"/>`;
  b += `<rect x="16" y="16" width="${IMG_W}" height="${CHROME}" fill="${C.carbon}"/>`;
  b += `<circle cx="34" cy="${16 + CHROME / 2}" r="4.2" fill="${C.crimson}"/>`;
  b += `<circle cx="48" cy="${16 + CHROME / 2}" r="4.2" fill="#3A3F52"/>`;
  b += `<circle cx="62" cy="${16 + CHROME / 2}" r="4.2" fill="#3A3F52"/>`;
  const dom = p.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const domW = Math.ceil(22 + F.mono.measure(dom, 12) + 14);
  const domX = 16 + (IMG_W - domW) / 2;
  b += `<rect x="${r(domX)}" y="22" width="${domW}" height="22" rx="7" fill="${C.void}" stroke="${C.borderSoft}" stroke-width="1"/>`;
  b += `<circle cx="${r(domX + 11)}" cy="33" r="3" fill="${C.emerald}"/>`;
  b += doc.text(F.mono, dom, { x: domX + 20, y: 37, size: 12, fill: C.titanium }).svg;
  b += `<image href="data:image/webp;base64,${shotB64}" x="16" y="${16 + CHROME}" width="${IMG_W}" height="${H - 32 - CHROME}" preserveAspectRatio="xMidYMin slice"/>`;
  b += `</g>`;
  b += `<rect x="16" y="16" width="${IMG_W}" height="${H - 32}" rx="14" fill="none" stroke="${C.border}" stroke-width="1.2"/>`;

  // Columna derecha editorial
  const rx = 16 + IMG_W + PAD;
  const rw = W - rx - PAD;

  const catW = Math.ceil(F.bold.measure(p.category, 12.5) + 20);
  b += `<rect x="${rx}" y="28" width="${catW}" height="24" rx="7" fill="${C.crimsonTint}"/>`;
  b += doc.text(F.bold, p.category, { x: rx + 10, y: 44.5, size: 12.5, fill: C.crimsonBright }).svg;
  b += doc.text(F.mono, `${p.countryShort} · 2026`, { x: rx + catW + 12, y: 44.5, size: 12.5, fill: C.muted }).svg;

  // Botón ↗ arriba a la derecha
  const bx = W - PAD - 20;
  const by = 44;
  b += `<circle cx="${bx}" cy="${by}" r="20" fill="${C.crimsonTint}" stroke="${C.crimson}" stroke-opacity=".55" stroke-width="1.3"/>`;
  b += lucide('arrow-up-right', { x: bx - 10, y: by - 10, size: 20, color: C.crimsonBright, sw: 2.3 });

  b += doc.text(F.display, p.name, { x: rx, y: 92, size: 34, fill: C.white }).svg;
  const lines = wrap(F.text, p.text, 16.5, rw);
  b += paragraph(doc, F.text, lines.slice(0, 3), { x: rx, y: 124, size: 16.5, lh: 24, fill: C.muted }).svg;

  b += chipRow(doc, F.bold, p.tags, {
    x: rx,
    y: H - 52,
    maxW: rw,
    size: 13,
    h: 28,
    padX: 12,
    gap: 8,
    fg: C.titanium,
    fill: C.card,
    stroke: C.border,
    sw: 1,
  }).svg;

  doc.add(b);
  return doc.render();
}

export const PROJECTS = [
  {
    file: 'proj-triaestalvi.svg',
    thumb: 'proj-triaestalvi.webp',
    name: 'Tria Estalvi',
    url: 'https://www.triaestalvi.com',
    category: 'Plataforma Web',
    countryShort: 'ES',
    text: 'Plataforma multiidioma (CA/ES/EN) de análisis de facturas de luz y gas con dashboard de ahorro.',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'i18n'],
  },
  {
    file: 'proj-salzoom.svg',
    thumb: 'proj-salzoom.webp',
    name: 'SalZOOM 360',
    url: 'https://salzoom.com',
    category: 'IA & Productos',
    countryShort: 'US · Global',
    text: 'Concierge global de salsa en tiempo real impulsado por IA, WhatsApp Business API y SEO técnico.',
    tags: ['Next.js', 'OpenAI', 'WhatsApp API', 'ES/EN'],
  },
  {
    file: 'proj-contiggo.svg',
    thumb: 'proj-contiggo.webp',
    name: 'Contiggo',
    url: 'https://www.contiggo.app',
    category: 'Plataforma Web',
    countryShort: 'MX',
    text: 'Terapia en línea con psicólogos verificados: filtros por enfoque, agenda, Stripe y videollamada.',
    tags: ['Next.js', 'Supabase', 'Stripe', 'PostgreSQL'],
  },
  {
    file: 'proj-rilo.svg',
    thumb: 'proj-rilo.webp',
    name: 'Rilo',
    url: 'https://www.riloinc.com',
    category: 'App Móvil',
    countryShort: 'Android & iOS',
    text: 'App móvil nativa para servicios locales con ubicación privada por colonia, Supabase RLS e IA.',
    tags: ['React Native', 'Expo', 'Supabase', 'OpenAI'],
  },
  {
    file: 'proj-elementio.svg',
    thumb: 'proj-elementio.webp',
    name: 'Elementio',
    url: 'https://elementio.mx',
    category: 'Sitio Corporativo',
    countryShort: 'MX · LATAM',
    text: 'Sitio corporativo B2B para consultora de IA y automatización con Sanity CMS y alto rendimiento.',
    tags: ['Next.js', 'TypeScript', 'Sanity CMS', 'SEO'],
  },
  {
    file: 'proj-moduagora.svg',
    thumb: 'proj-moduagora.webp',
    name: 'ModuÁgora',
    url: 'https://www.moduagora.es',
    category: 'Sitio Corporativo',
    countryShort: 'ES',
    text: 'Web editorial a medida de casas modulares de madera en España con flujo de viabilidad de parcela.',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'SEO'],
  },
  {
    file: 'proj-repasito.svg',
    thumb: 'proj-repasito.webp',
    name: 'Repasito',
    url: 'https://repasito.mx',
    category: 'IA & Productos',
    countryShort: 'MX',
    text: 'Aplicación web educativa de práctica diaria para exámenes de admisión universitaria (UNAM e IPN) con tutor inteligente de IA que explica cada respuesta paso a paso.',
    tags: ['Next.js', 'TypeScript', 'OpenAI API', 'Supabase', 'Tailwind CSS'],
    wide: true,
  },
];
