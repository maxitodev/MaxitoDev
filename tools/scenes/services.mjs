// "Qué construyo": cuadrícula Bento 2×2 Obsidian & Crimson idéntica a los 4 servicios de maxitodev.com,
// incluyendo la conversación animada de Agente IA / WhatsApp en el bloque 02.

import { Doc, REDUCED_MOTION } from '../lib/svg.mjs';
import { C } from '../lib/theme.mjs';
import { lucide } from '../lib/icons.mjs';
import { chipRow, paragraph } from '../lib/ui.mjs';
import { r, wrap } from '../lib/util.mjs';

const W = 1000;
const GAP = 16;
const CW = (W - GAP) / 2;
const CH = 264;
const H = CH * 2 + GAP;

export function services({ F, S }) {
  const doc = new Doc({
    w: W,
    h: H,
    title: 'Servicios — Qué construyo',
    desc: S.map((it) => `${it.num} ${it.title}: ${it.text}`).join(' '),
  });

  doc.css(
    `.b1{animation:b1 9s -3.6s infinite}` +
      `@keyframes b1{0%,4%{opacity:0;transform:translateY(8px)}10%,86%{opacity:1;transform:none}93%,100%{opacity:0}}` +
      `.b2{animation:b2 9s -3.6s infinite}` +
      `@keyframes b2{0%,28%{opacity:0;transform:translateY(8px)}34%,86%{opacity:1;transform:none}93%,100%{opacity:0}}` +
      `.ty{opacity:0;animation:ty 9s -3.6s infinite}` +
      `@keyframes ty{0%,14%{opacity:0}16%,27%{opacity:1}29%,100%{opacity:0}}` +
      `.dt{animation:dt .9s ease-in-out infinite}` +
      `@keyframes dt{0%,100%{transform:translateY(0)}40%{transform:translateY(-4px)}}` +
      REDUCED_MOTION,
  );

  let b = '';

  S.forEach((it, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = col * (CW + GAP);
    const y = row * (CH + GAP);
    const pad = 26;
    const innerW = CW - pad * 2;

    b += `<g transform="translate(${r(x)} ${r(y)})">`;
    // Tarjeta Obsidian
    b += `<rect x=".75" y=".75" width="${r(CW - 1.5)}" height="${CH - 1.5}" rx="20" fill="${C.elevated}" stroke="${it.featured ? C.crimson : C.border}" stroke-opacity="${it.featured ? '.65' : '1'}" stroke-width="1.5"/>`;
    // Franja superior de acento carmesí
    b += `<rect x="24" y="1" width="${it.featured ? 110 : 54}" height="3" rx="1.5" fill="${C.crimson}"/>`;

    // Fila superior: ícono + pill de plazo + número 01..04
    b += `<rect x="${pad}" y="22" width="42" height="42" rx="11" fill="${C.crimsonTint}" stroke="${C.crimson}" stroke-opacity=".45" stroke-width="1.2"/>`;
    b += lucide(it.icon, { x: pad + 10, y: 32, size: 22, color: C.crimsonBright, sw: 2.1 });

    const tw = Math.ceil(F.bold.measure(it.timeline, 12.5) + 20);
    b += `<rect x="${pad + 54}" y="30" width="${tw}" height="26" rx="8" fill="${C.carbon}" stroke="${C.border}" stroke-width="1"/>`;
    b += doc.text(F.bold, it.timeline, { x: pad + 64, y: 47.5, size: 12.5, fill: C.titanium }).svg;

    b += doc.text(F.monoBold, it.num, { x: CW - pad, y: 48, size: 16, fill: C.crimsonBright, anchor: 'end' }).svg;

    // Título
    b += doc.text(F.title, it.title, { x: pad, y: 98, size: 23, fill: C.white }).svg;

    if (it.chat) {
      // Descripción compacta (2 líneas) + mini chat WhatsApp/IA animado
      const ls = wrap(F.text, it.text, 14.5, innerW);
      b += paragraph(doc, F.text, ls.slice(0, 2), { x: pad, y: 122, size: 14.5, lh: 20, fill: C.muted }).svg;

      // Mini burbujas animadas (con espacio limpio debajo de la descripción)
      const cy = 151;
      const uW = Math.ceil(F.text.measure(it.chat.user, 12.5) + 22);
      b += `<g class="b1"><rect x="${pad}" y="${cy}" width="${uW}" height="25" rx="9" fill="${C.card}" stroke="${C.border}" stroke-width="1"/>`;
      b += doc.text(F.text, it.chat.user, { x: pad + 11, y: cy + 16.5, size: 12.5, fill: C.titanium }).svg + `</g>`;

      const aW = Math.ceil(F.bold.measure(it.chat.bot, 12.5) + 22);
      const ax = CW - pad - aW;
      const ay = cy + 29;
      b += `<g class="b2"><rect x="${r(ax)}" y="${ay}" width="${aW}" height="25" rx="9" fill="${C.crimson}"/>`;
      b += doc.text(F.bold, it.chat.bot, { x: ax + 11, y: ay + 16.5, size: 12.5, fill: C.white }).svg + `</g>`;

      const tx = CW - pad - 54;
      b += `<g class="ty"><rect x="${r(tx)}" y="${ay}" width="54" height="25" rx="9" fill="${C.crimsonTint}" stroke="${C.crimson}" stroke-opacity=".5" stroke-width="1"/>`;
      for (let k = 0; k < 3; k++) {
        b += `<circle class="dt" style="animation-delay:${k * 0.14}s" cx="${r(tx + 15 + k * 12)}" cy="${ay + 12.5}" r="2.6" fill="${C.crimsonBright}"/>`;
      }
      b += `</g>`;
    } else {
      const ls = wrap(F.text, it.text, 15.5, innerW);
      b += paragraph(doc, F.text, ls.slice(0, 4), { x: pad, y: 126, size: 15.5, lh: 23, fill: C.muted }).svg;
    }

    // Fila de tecnologías oficiales abajo
    b += `<line x1="${pad}" x2="${CW - pad}" y1="${CH - 54}" y2="${CH - 54}" stroke="${C.borderSoft}" stroke-width="1"/>`;
    b += chipRow(doc, F.bold, it.tags, {
      x: pad,
      y: CH - 42,
      maxW: innerW,
      size: 12.5,
      h: 26,
      padX: 10,
      gap: 7,
      fg: C.titanium,
      fill: C.card,
      stroke: C.border,
      sw: 1,
    }).svg;

    b += `</g>`;
  });

  doc.add(b);
  return doc.render();
}

export const SERVICES = [
  {
    num: '01',
    icon: 'layout-dashboard',
    title: 'Aplicaciones Web & SaaS con IA',
    timeline: '2 a 6 semanas',
    text: 'MVPs, plataformas a medida y dashboards con autenticación, roles, pagos (Stripe, MercadoPago, PayPal) e IA lista en producción.',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Stripe', 'OpenAI'],
  },
  {
    num: '02',
    icon: 'bot',
    title: 'Agentes de IA & Automatización 24/7',
    timeline: '1 a 3 semanas',
    featured: true,
    text: 'Asistentes con tus documentos (RAG), WhatsApp Cloud API, n8n y sincronización directa con Zoho o HubSpot.',
    chat: {
      user: '¿Tienen disponibilidad hoy?',
      bot: 'Sí, te agendo ahora y envío pago.',
    },
    tags: ['OpenAI', 'RAG', 'WhatsApp API', 'n8n', 'Zoho CRM'],
  },
  {
    num: '03',
    icon: 'smartphone',
    title: 'Apps Móviles Android & iOS',
    timeline: '4 a 8 semanas',
    text: 'Experiencias nativas fluidas desde un solo código base con React Native y Expo, login seguro, tiempo real y preparación para tiendas.',
    tags: ['React Native', 'Expo', 'TypeScript', 'Supabase'],
  },
  {
    num: '04',
    icon: 'globe',
    title: 'Sitios Corporativos & Landing Pages',
    timeline: '1 a 3 semanas',
    text: 'Diseño a medida (cero plantillas), animaciones fluidas, carga ultrarrápida, Sanity CMS y arquitectura SEO técnica orientada a ventas.',
    tags: ['Next.js', 'Tailwind CSS', 'GSAP', 'Sanity CMS', 'SEO'],
  },
];
