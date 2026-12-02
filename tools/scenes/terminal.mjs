// "Sobre mí" como editor Obsidian & Crimson — maxitodev.config.ts coherente con maxitodev.com.

import { Doc, REDUCED_MOTION } from '../lib/svg.mjs';
import { C } from '../lib/theme.mjs';
import { r } from '../lib/util.mjs';

const W = 1000;

// Sintaxis elegante en paleta Obsidian + Crimson + Titanium
const S = {
  kw: C.crimsonBright,
  prop: '#F59E0B',
  str: '#34D399',
  bool: '#60A5FA',
  punct: C.muted,
  com: C.subtle,
  plain: C.white,
};

export function terminal({ F, P, code }) {
  const size = 19.5;
  const lh = 34;
  const top = 58;
  const padX = 28;
  const gutter = 48;
  const H = top + 24 + code.length * lh + 22;

  const doc = new Doc({
    w: W,
    h: H,
    title: `Sobre ${P.handle}`,
    desc: code.map((l) => l.map(([t]) => t).join('')).join('\n'),
  });
  doc.css(`.cur{animation:blink 1.1s steps(1) infinite}@keyframes blink{50%{opacity:0}}` + REDUCED_MOTION);
  doc.def(
    `<linearGradient id="tline" x1="0" x2="1" y1="0" y2="0">` +
      `<stop offset="0" stop-color="${C.crimson}" stop-opacity="0"/>` +
      `<stop offset=".5" stop-color="${C.crimsonBright}" stop-opacity=".9"/>` +
      `<stop offset="1" stop-color="${C.crimson}" stop-opacity="0"/>` +
      `</linearGradient>`,
  );

  let b = '';
  b += `<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="20" fill="${C.elevated}" stroke="${C.border}" stroke-width="1.5"/>`;
  // Barra superior estilo browser chrome de maxitodev.com
  b += `<path d="M1 ${top}V20A19 19 0 0 1 20 1H${W - 20}A19 19 0 0 1 ${W - 1} 20V${top}Z" fill="${C.carbon}"/>`;
  b += `<line x1="1" x2="${W - 1}" y1="${top}" y2="${top}" stroke="${C.border}" stroke-width="1"/>`;
  b += `<rect x="140" y="1" width="720" height="2.5" fill="url(#tline)"/>`;

  // Puntos estilo maxitodev.com (carmesí + 2 grises)
  b += `<circle cx="28" cy="${top / 2}" r="6" fill="${C.crimson}"/>`;
  b += `<circle cx="48" cy="${top / 2}" r="6" fill="#3A3F52"/>`;
  b += `<circle cx="68" cy="${top / 2}" r="6" fill="#3A3F52"/>`;

  // Pestaña activa
  const tab = 'maxitodev.config.ts';
  const tw = F.mono.measure(tab, 15.5);
  b += `<rect x="108" y="12" width="${r(tw + 46)}" height="${top - 12}" rx="10" fill="${C.elevated}" stroke="${C.border}" stroke-width="1"/>`;
  b += `<rect x="109" y="${top - 2}" width="${r(tw + 44)}" height="4" fill="${C.elevated}"/>`;
  b += `<circle cx="126" cy="${top / 2 + 4}" r="4" fill="${C.crimsonBright}"/>`;
  b += doc.text(F.mono, tab, { x: 140, y: top / 2 + 10, size: 15.5, fill: C.white }).svg;

  // Etiqueta derecha (TS · Global)
  b += doc.text(F.mono, 'TypeScript · Remoto Global', { x: W - 24, y: top / 2 + 5, size: 13.5, fill: C.muted, anchor: 'end' }).svg;

  // Líneas de código
  const cw = F.mono.measure('M', size);
  code.forEach((line, i) => {
    const y = top + 24 + i * lh + 22;
    b += doc.text(F.mono, String(i + 1).padStart(2, ' '), { x: padX + gutter - 16, y, size: 15, fill: C.subtle, anchor: 'end' }).svg;
    let x = padX + gutter + 10;
    for (const [txt, kind] of line) {
      b += doc.text(F.mono, txt, { x, y, size, fill: S[kind] || S.plain }).svg;
      x += txt.length * cw;
    }
    if (i === code.length - 1) {
      b += `<rect class="cur" x="${r(x + 4)}" y="${r(y - 18)}" width="9" height="23" rx="2" fill="${C.crimsonBright}"/>`;
    }
  });

  doc.add(b);
  return { svg: doc.render() };
}

export function aboutCode(P) {
  const k = (t) => [t, 'prop'];
  const s = (t) => [t, 'str'];
  const p = (t) => [t, 'punct'];
  return [
    [['export ', 'kw'], ['const ', 'kw'], ['maxitodev ', 'plain'], p('= {')],
    [p('  '), k('nombre'), p(':       '), s(`"${P.fullName}"`), p(',')],
    [p('  '), k('rol'), p(':          '), s('"Full-Stack, Apps Móviles e IA"'), p(',')],
    [p('  '), k('clientes'), p(':     ['), s('"México"'), p(', '), s('"España"'), p(', '), s('"EE. UU."'), p(', '), s('"Canadá"'), p(', '), s('"Global"'), p('],')],
    [p('  '), k('construyo'), p(':    ['), s('"SaaS con IA"'), p(', '), s('"Android & iOS"'), p(', '), s('"Agentes WhatsApp"'), p('],')],
    [p('  '), k('stack'), p(':        ['), s('"Next.js"'), p(', '), s('"React Native"'), p(', '), s('"Supabase"'), p(', '), s('"OpenAI"'), p(', '), s('"n8n"'), p('],')],
    [p('  '), k('prueba'), p(':       '), s('"5.0/5 Fiverr (Level 1) · Finalista Talent Land 2026"'), p(',')],
    [p('  '), k('modalidad'), p(':    '), s('"Por escrito · Precio fijo · Link en vivo semana 1"'), p(',')],
    [p('  '), k('disponible'), p(':   '), ['true', 'bool'], p(',')],
    [p('};')],
    [['// Portafolio interactivo y cotizaciones -> ', 'com'], ['https://maxitodev.com', 'str']],
  ];
}
