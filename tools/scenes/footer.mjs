// Cierre Obsidian & Crimson coherente con el footer oficial de https://maxitodev.com.

import fs from 'node:fs';
import { Doc } from '../lib/svg.mjs';
import { C } from '../lib/theme.mjs';
import { r } from '../lib/util.mjs';

const W = 1000;
const H = 148;

export function footer({ F, P, mdLogoFile }) {
  const doc = new Doc({ w: W, h: H, title: 'MaxitoDev — maxitodev.com', desc: `${P.fullName} · ${P.site}` });
  const mdLogoB64 = fs.readFileSync(mdLogoFile).toString('base64');

  doc.def(
    `<linearGradient id="fBeam" x1="0" x2="1" y1="0" y2="0">` +
      `<stop offset="0" stop-color="${C.crimson}" stop-opacity="0"/>` +
      `<stop offset=".5" stop-color="${C.crimsonBright}" stop-opacity="1"/>` +
      `<stop offset="1" stop-color="${C.crimson}" stop-opacity="0"/>` +
      `</linearGradient>`,
  );

  let b = '';
  b += `<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="20" fill="${C.void}" stroke="${C.border}" stroke-width="1.5"/>`;
  b += `<rect x="140" y="1" width="720" height="2.5" fill="url(#fBeam)"/>`;

  // Lockup centrado ópticamente: [MD </>] MaxitoDev
  const logoH = 26;
  const logoW = Math.round(logoH * (403 / 214));
  const txtSize = 32;
  const wMaxito = F.display.measure('Maxito', txtSize);
  const wDev = F.display.measure('Dev', txtSize);
  const gap = 12;
  const totalW = logoW + gap + wMaxito + wDev;
  const startX = (W - totalW) / 2;
  const centerY = 50;

  b += `<image href="data:image/webp;base64,${mdLogoB64}" x="${r(startX)}" y="${r(centerY - logoH / 2)}" width="${logoW}" height="${logoH}"/>`;
  const baseline = centerY + F.display.capHeight(txtSize) / 2 + 1;
  b += doc.text(F.display, 'Maxito', { x: startX + logoW + gap, y: baseline, size: txtSize, fill: C.white }).svg;
  b += doc.text(F.display, 'Dev', { x: startX + logoW + gap + wMaxito, y: baseline, size: txtSize, fill: C.crimsonBright }).svg;

  // Subtítulo internacional + contacto
  b += doc.text(F.text, `${P.fullName} · Full-Stack, Apps Móviles e IA · Remoto Internacional (MX · ES · US · CA)`, {
    x: W / 2,
    y: 92,
    size: 14.5,
    fill: C.muted,
    anchor: 'middle',
  }).svg;

  b += doc.text(F.mono, `maxitodev.com  ·  ${P.email}  ·  ${P.phone}`, {
    x: W / 2,
    y: 120,
    size: 14,
    fill: C.titanium,
    anchor: 'middle',
  }).svg;

  doc.add(b);
  return doc.render();
}
