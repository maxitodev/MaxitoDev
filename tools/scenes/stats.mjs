// Franja de 4 métricas estilo MagicBento (idéntica a la barra inferior del Hero de maxitodev.com).

import { Doc } from '../lib/svg.mjs';
import { C } from '../lib/theme.mjs';
import { lucide } from '../lib/icons.mjs';
import { r } from '../lib/util.mjs';

const W = 1000;
const H = 98;

const METRICS = [
  { val: '5.0 / 5', label: 'Fiverr Level 1 (8/8)', icon: 'star' },
  { val: '4+ países', label: 'MX · ES · EE. UU. · CA', icon: 'globe' },
  { val: '7+ apps', label: 'Activas en producción', icon: 'layers' },
  { val: '100%', label: 'Propiedad del código', icon: 'shield-check' },
];

export function stats({ F }) {
  const doc = new Doc({
    w: W,
    h: H,
    title: 'Métricas verificadas de MaxitoDev',
    desc: METRICS.map((m) => `${m.val} ${m.label}`).join(' · '),
  });

  const gap = 14;
  const cw = (W - gap * 3) / 4;
  let b = '';

  METRICS.forEach((m, i) => {
    const x = i * (cw + gap);
    b += `<g transform="translate(${r(x)} 0)">`;
    b += `<rect x=".75" y=".75" width="${r(cw - 1.5)}" height="${H - 1.5}" rx="16" fill="${C.elevated}" stroke="${C.border}" stroke-width="1.5"/>`;
    // Top subtle crimson highlight bar
    b += `<rect x="16" y="1" width="44" height="2.5" rx="1.25" fill="${C.crimson}"/>`;
    // Icon box
    b += `<rect x="16" y="25" width="46" height="46" rx="12" fill="${C.crimsonTint}" stroke="${C.crimson}" stroke-opacity=".45" stroke-width="1.2"/>`;
    b += lucide(m.icon, { x: 27, y: 36, size: 24, color: C.crimsonBright, sw: 2 });
    // Value + label
    b += doc.text(F.display, m.val, { x: 74, y: 47, size: 28, fill: C.white }).svg;
    b += doc.text(F.text, m.label, { x: 74, y: 71, size: 13.5, fill: C.muted }).svg;
    b += `</g>`;
  });

  doc.add(b);
  return doc.render();
}
