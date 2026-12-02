// Botones Obsidian & Crimson estilo maxitodev.com con iconos oficiales vectoriales.

import { Doc } from '../lib/svg.mjs';
import { C } from '../lib/theme.mjs';
import { brandIcon, lucide } from '../lib/icons.mjs';
import { r } from '../lib/util.mjs';

const H = 54;

export function button({ F, label, icon, variant = 'dark', desc }) {
  const size = 19;
  const tw = F.bold.measure(label, size);
  const iconS = 20;
  const arrowW = variant === 'primary' ? 22 : 0;
  const padL = 22;
  const padR = variant === 'primary' ? 20 : 24;
  const w = Math.ceil(padL + iconS + 11 + tw + arrowW + padR);

  const doc = new Doc({ w, h: H, title: label, desc });
  const isPrimary = variant === 'primary';
  const bg = isPrimary ? C.crimson : C.elevated;
  const stroke = isPrimary ? C.crimsonBright : C.border;
  const fg = C.white;

  if (isPrimary) {
    doc.def(
      `<linearGradient id="pg" x1="0" y1="0" x2="1" y2="1">` +
        `<stop offset="0" stop-color="${C.crimsonBright}"/>` +
        `<stop offset=".45" stop-color="${C.crimson}"/>` +
        `<stop offset="1" stop-color="#B91322"/>` +
        `</linearGradient>`,
    );
  }

  let b = `<rect x=".75" y=".75" width="${w - 1.5}" height="${H - 1.5}" rx="14" fill="${isPrimary ? 'url(#pg)' : bg}" stroke="${stroke}" stroke-width="1.5"/>`;
  const iy = (H - iconS) / 2;

  if (icon.brand) {
    b += brandIcon(icon.brand, { x: padL, y: iy, size: iconS, fill: icon.color });
  } else if (icon.lucide) {
    b += lucide(icon.lucide, { x: padL, y: iy, size: iconS, color: icon.color || fg, sw: 2.2 });
  }

  const tx = padL + iconS + 11;
  b += doc.text(F.bold, label, { x: tx, y: H / 2 + F.bold.capHeight(size) / 2 + 1, size, fill: fg }).svg;

  if (isPrimary) {
    b += lucide('arrow-up-right', { x: r(tx + tw + 7), y: (H - 18) / 2, size: 18, color: fg, sw: 2.4 });
  }

  doc.add(b);
  return doc.render();
}

export const BUTTONS = (F, P) => ({
  'btn-portafolio.svg': () =>
    button({ F, label: 'Ver maxitodev.com', icon: { lucide: 'globe', color: C.white }, variant: 'primary', desc: P.site }),
  'btn-proyecto.svg': () =>
    button({ F, label: 'Solicitar cotización escrita', icon: { lucide: 'sparkles', color: C.white }, variant: 'primary', desc: P.contactUrl }),
  'btn-whatsapp.svg': () =>
    button({ F, label: 'WhatsApp', icon: { brand: 'whatsapp', color: C.whatsapp }, variant: 'dark', desc: P.whatsapp }),
  'btn-fiverr.svg': () =>
    button({ F, label: 'Fiverr 5.0', icon: { brand: 'fiverr', color: C.fiverr }, variant: 'dark', desc: P.fiverr }),
  'btn-linkedin.svg': () =>
    button({ F, label: 'LinkedIn', icon: { brand: 'linkedin', color: C.linkedin }, variant: 'dark', desc: P.linkedin }),
  'btn-email.svg': () =>
    button({ F, label: 'Email', icon: { lucide: 'mail', color: C.crimsonBright }, variant: 'dark', desc: P.email }),
});
