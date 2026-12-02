// Stack: 4 carriles Obsidian & Crimson opuestos con logotipos oficiales (1:1 con maxitodev.com).

import { Doc, REDUCED_MOTION } from '../lib/svg.mjs';
import { C } from '../lib/theme.mjs';
import { brand, brandOnDark, brandIcon, lucide } from '../lib/icons.mjs';
import { r } from '../lib/util.mjs';

const W = 1000;

export const LANES = [
  {
    label: 'Frontend & Móvil',
    items: [
      ['Next.js', 'nextdotjs'], ['React', 'react'], ['React Native', 'react'], ['Expo', 'expo'],
      ['TypeScript', 'typescript'], ['Tailwind CSS', 'tailwindcss'], ['GSAP', 'gsap'], ['Figma', 'figma'],
    ],
  },
  {
    label: 'Backend & Datos',
    items: [
      ['Supabase', 'supabase'], ['PostgreSQL', 'postgresql'], ['Node.js', 'nodedotjs'], ['Express', 'express'],
      ['Python', 'python'], ['FastAPI', 'fastapi'], ['MongoDB', 'mongodb'], ['MySQL', 'mysql'],
      ['Sanity CMS', 'sanity'], ['JWT', 'jsonwebtokens'],
    ],
  },
  {
    label: 'IA & Automatización',
    items: [
      ['OpenAI', 'openai'], ['Claude', 'claude'], ['LangChain', 'langchain'], ['RAG', { lucide: 'database' }],
      ['n8n', 'n8n'], ['WhatsApp API', 'whatsapp'], ['Meta Cloud', 'meta'], ['Zoho CRM', 'zoho'],
      ['Make', 'make'], ['Zapier', 'zapier'],
    ],
  },
  {
    label: 'Pagos & Cloud',
    items: [
      ['Stripe', 'stripe'], ['MercadoPago', 'mercadopago'], ['PayPal', 'paypal'], ['Vercel', 'vercel'],
      ['Google Cloud', 'googlecloud'], ['AWS', 'aws'], ['Docker', 'docker'], ['Ubuntu', 'ubuntu'],
      ['Git', 'git'], ['GitHub', 'github'],
    ],
  },
];

export function stack({ F }) {
  const pad = 18;
  const chipH = 46;
  const gapY = 14;
  const H = pad * 2 + LANES.length * chipH + (LANES.length - 1) * gapY;

  const doc = new Doc({
    w: W,
    h: H,
    title: 'Stack probado en producción',
    desc: LANES.map((l) => `${l.label}: ${l.items.map((i) => i[0]).join(', ')}`).join('. '),
  });

  const labelSize = 15.5;
  const labelW = Math.ceil(Math.max(...LANES.map((l) => F.bold.measure(l.label, labelSize))) + 38);
  const laneX = pad + labelW + 14;
  const visible = W - laneX - pad;

  let css = REDUCED_MOTION;
  let b = '';

  // Marco Obsidian contenedor (contraste 100% en Light & Dark Mode)
  b += `<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="20" fill="${C.carbon}" stroke="${C.border}" stroke-width="1.5"/>`;

  doc.def(
    `<linearGradient id="fade" x1="${laneX}" x2="${W - pad}" gradientUnits="userSpaceOnUse">` +
      `<stop offset="0" stop-color="#000"/><stop offset=".07" stop-color="#fff"/>` +
      `<stop offset=".93" stop-color="#fff"/><stop offset="1" stop-color="#000"/>` +
      `</linearGradient>`,
  );
  doc.def(`<mask id="m" maskUnits="userSpaceOnUse" x="${laneX}" y="0" width="${visible}" height="${H}"><rect x="${laneX}" width="${visible}" height="${H}" fill="url(#fade)"/></mask>`);

  const chipSvg = (name, ic, x) => {
    const size = 15.5;
    const tw = F.bold.measure(name, size);
    const w = Math.ceil(12 + 26 + 9 + tw + 16);
    let s = `<rect x="${r(x + 0.5)}" y=".5" width="${w - 1}" height="${chipH - 1}" rx="12" fill="${C.elevated}" stroke="${C.border}" stroke-width="1.2"/>`;
    s += `<rect x="${r(x + 8)}" y="10" width="26" height="26" rx="7" fill="${C.card}"/>`;
    if (typeof ic === 'string' && brand(ic)) {
      s += brandIcon(ic, { x: x + 13, y: 15, size: 16, fill: brandOnDark(ic) });
    } else if (ic && ic.lucide) {
      s += lucide(ic.lucide, { x: x + 13, y: 15, size: 16, color: C.crimsonBright, sw: 2.1 });
    }
    s += doc.text(F.bold, name, { x: x + 43, y: chipH / 2 + F.bold.capHeight(size) / 2, size, fill: C.titanium }).svg;
    return { s, w };
  };

  LANES.forEach((lane, li) => {
    const y = pad + li * (chipH + gapY);

    // Etiqueta izquierda fija
    b += `<g transform="translate(${pad} ${y})">`;
    b += `<rect x=".5" y=".5" width="${labelW - 1}" height="${chipH - 1}" rx="12" fill="${C.crimsonTint}" stroke="${C.crimson}" stroke-opacity=".45" stroke-width="1.2"/>`;
    b += `<rect x="1" y="10" width="3.5" height="${chipH - 20}" rx="1.75" fill="${C.crimsonBright}"/>`;
    b += doc.text(F.bold, lane.label, { x: 16, y: chipH / 2 + F.bold.capHeight(labelSize) / 2, size: labelSize, fill: C.white }).svg;
    b += `</g>`;

    // Carril animado opuesto (izq / der)
    const gap = 10;
    let x = 0;
    let row = '';
    for (const [name, ic] of lane.items) {
      const c = chipSvg(name, ic, x);
      row += c.s;
      x += c.w + gap;
    }
    const gw = Math.ceil(x);
    const copies = Math.max(2, Math.ceil((visible + gw) / gw));
    let all = '';
    for (let k = 0; k < copies; k++) all += `<g transform="translate(${k * gw} 0)">${row}</g>`;
    const dir = li % 2 === 0 ? 'l' : 'r';
    const dur = Math.max(20, Math.round(gw / 34));
    css +=
      `.m${li}{animation:m${li} ${dur}s linear infinite}` +
      `@keyframes m${li}{from{transform:translateX(${dir === 'l' ? 0 : -gw}px)}to{transform:translateX(${dir === 'l' ? -gw : 0}px)}}`;
    b += `<g mask="url(#m)"><g transform="translate(${laneX} ${y})"><g class="m${li}">${all}</g></g></g>`;
  });

  doc.css(css);
  doc.add(b);
  return doc.render();
}
