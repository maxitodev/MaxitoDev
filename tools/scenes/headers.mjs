// Encabezados editoriales Obsidian & Crimson — legibles al 100% en GitHub Light y Dark Mode.

import { Doc, REDUCED_MOTION } from '../lib/svg.mjs';
import { C } from '../lib/theme.mjs';
import { r } from '../lib/util.mjs';

const W = 1000;
const H = 64;

export function sectionHeader({ F, num, title, sub = '' }) {
  const doc = new Doc({ w: W, h: H, title: `${num} ${title}`, desc: sub || title });
  doc.css(
    `.pulse{transform-box:fill-box;transform-origin:center;animation:pulse 2.4s ease-in-out infinite}` +
      `@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(.82)}}` +
      REDUCED_MOTION,
  );
  doc.def(
    `<linearGradient id="beam" x1="0" x2="1" y1="0" y2="0">` +
      `<stop offset="0" stop-color="${C.crimson}" stop-opacity=".95"/>` +
      `<stop offset=".55" stop-color="${C.crimsonBright}" stop-opacity=".35"/>` +
      `<stop offset="1" stop-color="${C.border}" stop-opacity="0"/>` +
      `</linearGradient>`,
  );

  let b = '';
  // Contenedor oscuro Obsidian con borde sutil para contraste perfecto en modo claro y oscuro
  b += `<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="16" fill="${C.carbon}" stroke="${C.border}" stroke-width="1.5"/>`;
  // Acento lateral carmesí
  b += `<rect x="14" y="16" width="4" height="32" rx="2" fill="${C.crimson}"/>`;

  // Número de sección en mono carmesí
  const numSize = 18;
  const numT = doc.text(F.monoBold, num, { x: 30, y: H / 2 + F.monoBold.capHeight(numSize) / 2, size: numSize, fill: C.crimsonBright });
  b += numT.svg;

  // Separador //
  const sepX = 30 + numT.width + 10;
  const sepT = doc.text(F.mono, '//', { x: sepX, y: H / 2 + F.mono.capHeight(16) / 2, size: 16, fill: C.subtle });
  b += sepT.svg;

  // Título en Bricolage Display
  const tx = sepX + sepT.width + 12;
  const titleSize = 28;
  const tt = doc.text(F.title, title, { x: tx, y: H / 2 + F.title.capHeight(titleSize) / 2 + 1, size: titleSize, fill: C.white });
  b += tt.svg;

  // Línea láser carmesí hacia la derecha
  const lx = tx + tt.width + 22;
  const rightPad = sub ? F.text.measure(sub, 15) + 46 : 36;
  const lineW = Math.max(40, W - rightPad - lx);
  b += `<rect x="${r(lx)}" y="${r(H / 2 - 1)}" width="${r(lineW)}" height="2" rx="1" fill="url(#beam)"/>`;

  if (sub) {
    b += doc.text(F.text, sub, { x: W - 24, y: H / 2 + F.text.capHeight(15) / 2, size: 15, fill: C.muted, anchor: 'end' }).svg;
  } else {
    b += `<circle class="pulse" cx="${W - 24}" cy="${H / 2}" r="4.5" fill="${C.crimsonBright}"/>`;
  }

  doc.add(b);
  return doc.render();
}
