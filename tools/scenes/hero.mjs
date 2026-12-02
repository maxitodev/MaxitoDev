// Banner principal MaxitoDev — espejo exacto del Hero de https://maxitodev.com:
// fondo Obsidian (#07070A), retícula tecnológica, haces carmesí animados,
// emblema MD + MaxitoDev, subtítulo dinámico SMIL y tarjeta de retrato oficial rojo.

import fs from 'node:fs';
import { Doc, REDUCED_MOTION } from '../lib/svg.mjs';
import { C } from '../lib/theme.mjs';
import { brandIcon, lucide } from '../lib/icons.mjs';
import { r } from '../lib/util.mjs';

const W = 1200;
const H = 540;

const HERO_TECHS = ['nextdotjs', 'react', 'typescript', 'expo', 'supabase', 'openai', 'n8n'];

export function hero({ F, P, portraitFile, mdLogoFile, watermarkFile }) {
  const doc = new Doc({
    w: W,
    h: H,
    title: `${P.handle} — ${P.fullName}`,
    desc: `Desarrollador Full-Stack, Apps Móviles e IA (${P.location}). ${P.roles.join(' · ')}.`,
  });

  // ── Defs ────────────────────────────────────────────────────────────────
  doc.def(`<clipPath id="clipCard"><rect width="${W}" height="${H}" rx="28"/></clipPath>`);
  doc.def(`<clipPath id="clipPortrait"><rect x="816" y="42" width="336" height="318" rx="18"/></clipPath>`);
  doc.def(
    `<pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse">` +
      `<path d="M44 0H0V44" fill="none" stroke="${C.white}" stroke-opacity=".045" stroke-width="1"/>` +
      `</pattern>`,
  );
  doc.def(
    `<radialGradient id="glowHero" cx="980" cy="240" r="460" gradientUnits="userSpaceOnUse">` +
      `<stop offset="0" stop-color="${C.crimson}" stop-opacity=".28"/>` +
      `<stop offset=".5" stop-color="${C.crimsonDeep}" stop-opacity=".12"/>` +
      `<stop offset="1" stop-color="${C.void}" stop-opacity="0"/>` +
      `</radialGradient>`,
  );
  doc.def(
    `<radialGradient id="glowLeft" cx="140" cy="480" r="420" gradientUnits="userSpaceOnUse">` +
      `<stop offset="0" stop-color="${C.crimsonBright}" stop-opacity=".16"/>` +
      `<stop offset="1" stop-color="${C.void}" stop-opacity="0"/>` +
      `</radialGradient>`,
  );
  doc.def(
    `<linearGradient id="topBeam" x1="0" x2="1" y1="0" y2="0">` +
      `<stop offset="0" stop-color="${C.crimson}" stop-opacity="0"/>` +
      `<stop offset=".5" stop-color="${C.crimsonBright}" stop-opacity="1"/>` +
      `<stop offset="1" stop-color="${C.crimson}" stop-opacity="0"/>` +
      `</linearGradient>`,
  );
  doc.def(
    `<linearGradient id="beamDiag" x1="0" y1="0" x2="1" y2="1">` +
      `<stop offset="0" stop-color="${C.crimson}" stop-opacity="0"/>` +
      `<stop offset=".5" stop-color="${C.crimsonBright}" stop-opacity=".35"/>` +
      `<stop offset="1" stop-color="${C.crimson}" stop-opacity="0"/>` +
      `</linearGradient>`,
  );
  doc.def(
    `<linearGradient id="portraitFade" x1="0" y1="0" x2="0" y2="1">` +
      `<stop offset="0" stop-color="${C.elevated}" stop-opacity="0"/>` +
      `<stop offset=".68" stop-color="${C.elevated}" stop-opacity="0"/>` +
      `<stop offset="1" stop-color="${C.elevated}" stop-opacity="1"/>` +
      `</linearGradient>`,
  );

  doc.css(
    `.ping{transform-box:fill-box;transform-origin:center;animation:ping 2.2s ease-out infinite}` +
      `@keyframes ping{0%{transform:scale(1);opacity:.85}100%{transform:scale(2.8);opacity:0}}` +
      `.beamA{animation:bA 9s ease-in-out infinite alternate}` +
      `@keyframes bA{from{transform:translateX(-24px);opacity:.45}to{transform:translateX(36px);opacity:.95}}` +
      `.beamB{animation:bB 12s ease-in-out infinite alternate}` +
      `@keyframes bB{from{transform:translateX(30px);opacity:.35}to{transform:translateX(-28px);opacity:.8}}` +
      `.pulseLine{stroke-dasharray:80 760;animation:pL 5.5s linear infinite}` +
      `@keyframes pL{from{stroke-dashoffset:840}to{stroke-dashoffset:0}}` +
      REDUCED_MOTION,
  );

  const portraitB64 = fs.readFileSync(portraitFile).toString('base64');
  const mdLogoB64 = fs.readFileSync(mdLogoFile).toString('base64');
  const watermarkB64 = fs.readFileSync(watermarkFile).toString('base64');

  let b = `<g clip-path="url(#clipCard)">`;

  // ── Fondo Obsidian + Grid + Crimson Beams ───────────────────────────────
  b += `<rect width="${W}" height="${H}" fill="${C.void}"/>`;
  b += `<rect width="${W}" height="${H}" fill="url(#grid)"/>`;
  b += `<rect width="${W}" height="${H}" fill="url(#glowHero)"/>`;
  b += `<rect width="${W}" height="${H}" fill="url(#glowLeft)"/>`;

  // Haces carmesí diagonales animados (estilo CrimsonBeamsCanvas de maxitodev.com)
  b += `<g class="beamA"><polygon points="120,0 245,0 65,540 -60,540" fill="url(#beamDiag)" opacity=".32"/></g>`;
  b += `<g class="beamB"><polygon points="540,0 690,0 470,540 320,540" fill="url(#beamDiag)" opacity=".24"/></g>`;
  b += `<path class="pulseLine" d="M0 132H1200" stroke="${C.crimsonBright}" stroke-width="1.5" stroke-opacity=".65" fill="none"/>`;
  b += `<path class="pulseLine" style="animation-delay:-2.7s" d="M0 396H1200" stroke="${C.crimson}" stroke-width="1.2" stroke-opacity=".55" fill="none"/>`;

  // Marca de agua MD </> sutil en el fondo
  b += `<image href="data:image/webp;base64,${watermarkB64}" x="520" y="155" width="380" height="201" opacity=".06"/>`;

  // Haz superior carmesí
  b += `<rect x="120" y="0" width="960" height="3" fill="url(#topBeam)"/>`;

  // ── Columna Izquierda Editorial ─────────────────────────────────────────
  const lx = 56;

  // Status pill con pulso carmesí
  const statusText = P.status;
  const stW = Math.ceil(44 + F.bold.measure(statusText, 16) + 22);
  b += `<rect x="${lx}" y="44" width="${stW}" height="38" rx="19" fill="${C.elevated}" stroke="${C.border}" stroke-width="1.3"/>`;
  b += `<circle class="ping" cx="${lx + 22}" cy="63" r="5" fill="${C.crimson}"/>`;
  b += `<circle cx="${lx + 22}" cy="63" r="4.5" fill="${C.crimsonBright}"/>`;
  b += doc.text(F.bold, statusText, { x: lx + 38, y: 63 + F.bold.capHeight(16) / 2, size: 16, fill: C.titanium }).svg;

  // Emblema oficial MD </> + MaxitoDev (centrado óptico exacto)
  const logoH = 58;
  const logoW = Math.round(logoH * (403 / 214));
  const brandY = 178;
  b += `<image href="data:image/webp;base64,${mdLogoB64}" x="${lx}" y="${brandY - logoH + 2}" width="${logoW}" height="${logoH}"/>`;
  const titleX = lx + logoW + 18;
  const maxitoT = doc.text(F.display, 'Maxito', { x: titleX, y: brandY + 4, size: 84, fill: C.white });
  b += maxitoT.svg;
  b += doc.text(F.display, 'Dev', { x: titleX + maxitoT.width + 1, y: brandY + 4, size: 84, fill: C.crimsonBright }).svg;

  // Titular editorial 2 líneas (mismo mensaje que maxitodev.com)
  b += doc.text(F.title, 'Desarrollo productos web, apps móviles e IA', { x: lx, y: 242, size: 32, fill: C.white }).svg;
  b += doc.text(F.title, 'listos para vender en producción.', { x: lx, y: 282, size: 32, fill: C.crimsonBright }).svg;

  // Línea animada SMIL (roles de maxitodev.com)
  b += `<rect x="${lx}" y="314" width="690" height="58" rx="14" fill="${C.carbon}" stroke="${C.border}" stroke-width="1.3"/>`;
  b += `<path d="M${lx + 20} 335l11 8-11 8" fill="none" stroke="${C.crimsonBright}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  b += typed(doc, F.monoBold, P.roles, { x: lx + 46, y: 351, size: 25, fill: C.white });

  // Subtítulo global (con amplio margen antes de la tarjeta de retrato)
  b += doc.text(F.text, 'Max Uriel Sánchez Díaz · Remoto internacional (MX · ES · EE. UU. · CA · Global)', {
    x: lx,
    y: 410,
    size: 16.5,
    fill: C.muted,
  }).svg;

  // Badges inferiores verificados (Fiverr 5.0★ + Talent Land 2026)
  const by = 442;
  const bh = 44;
  const b1Txt = '5.0 / 5 en Fiverr (Level 1)';
  const b1W = Math.ceil(46 + F.bold.measure(b1Txt, 15.5) + 20);
  b += `<rect x="${lx}" y="${by}" width="${b1W}" height="${bh}" rx="12" fill="${C.elevated}" stroke="${C.border}" stroke-width="1.3"/>`;
  b += brandIcon('fiverr', { x: lx + 15, y: by + 12, size: 20, fill: C.fiverr });
  b += doc.text(F.bold, b1Txt, { x: lx + 44, y: by + bh / 2 + F.bold.capHeight(15.5) / 2, size: 15.5, fill: C.white }).svg;

  const b2X = lx + b1W + 12;
  const b2Txt = 'Finalista Talent Land México 2026';
  const b2W = Math.ceil(44 + F.bold.measure(b2Txt, 15.5) + 20);
  b += `<rect x="${r(b2X)}" y="${by}" width="${b2W}" height="${bh}" rx="12" fill="${C.elevated}" stroke="${C.crimson}" stroke-opacity=".45" stroke-width="1.3"/>`;
  b += lucide('award', { x: b2X + 14, y: by + 12, size: 20, color: C.crimsonBright, sw: 2.2 });
  b += doc.text(F.bold, b2Txt, { x: b2X + 42, y: by + bh / 2 + F.bold.capHeight(15.5) / 2, size: 15.5, fill: C.titanium }).svg;

  // ── Columna Derecha: Tarjeta de Retrato Oficial (espejo de maxitodev.com) ─
  const px = 816;
  const py = 42;
  const pw = 336;
  const ph = 456;

  // Resplandor exterior carmesí
  b += `<rect x="${px - 2}" y="${py - 2}" width="${pw + 4}" height="${ph + 4}" rx="24" fill="none" stroke="${C.crimson}" stroke-opacity=".35" stroke-width="2"/>`;
  b += `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="22" fill="${C.elevated}" stroke="${C.border}" stroke-width="1.5"/>`;

  // Foto oficial con fondo rojo MD (clip superior)
  b += `<g clip-path="url(#clipPortrait)">`;
  b += `<rect x="${px}" y="${py}" width="${pw}" height="318" fill="${C.crimson}"/>`;
  b += `<image href="data:image/webp;base64,${portraitB64}" x="${px}" y="${py - 4}" width="${pw}" height="${pw}" preserveAspectRatio="xMidYMin slice"/>`;
  b += `<rect x="${px}" y="${py}" width="${pw}" height="318" fill="url(#portraitFade)"/>`;
  b += `</g>`;

  // Línea superior carmesí brillante sobre la tarjeta
  b += `<rect x="${px + 28}" y="${py}" width="${pw - 56}" height="3" rx="1.5" fill="url(#topBeam)"/>`;

  // Pie de la tarjeta del retrato
  b += `<line x1="${px + 18}" x2="${px + pw - 18}" y1="364" y2="364" stroke="${C.border}" stroke-width="1"/>`;
  const pn = doc.text(F.title, 'Max Sánchez · ', { x: px + 20, y: 392, size: 18, fill: C.white });
  b += pn.svg;
  b += doc.text(F.title, 'MaxitoDev', { x: px + 20 + pn.width, y: 392, size: 18, fill: C.crimsonBright }).svg;
  b += doc.text(F.text, 'Full-Stack · Apps Móviles · IA', { x: px + 20, y: 415, size: 13.5, fill: C.muted }).svg;

  // 7 iconos oficiales de stack (igual que la tarjeta del Hero en maxitodev.com)
  b += `<line x1="${px + 18}" x2="${px + pw - 18}" y1="432" y2="432" stroke="${C.borderSoft}" stroke-width="1"/>`;
  const iconBox = 34;
  const iconStep = (pw - 40 - iconBox) / (HERO_TECHS.length - 1);
  HERO_TECHS.forEach((slug, idx) => {
    const ix = px + 20 + idx * iconStep;
    const iy = 446;
    b += `<rect x="${r(ix)}" y="${iy}" width="${iconBox}" height="${iconBox}" rx="9" fill="${C.card}" stroke="${C.border}" stroke-width="1"/>`;
    b += brandIcon(slug, { x: ix + 8, y: iy + 8, size: 18 });
  });

  // Borde perimetral del hero
  b += `<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="27.5" fill="none" stroke="${C.border}" stroke-width="1.5"/>`;
  b += `</g>`;

  doc.add(b);
  return doc.render();
}

function typed(doc, tf, phrases, { x, y, size, fill }) {
  const dtType = 0.05;
  const hold = 1.9;
  const dtErase = 0.025;
  const gap = 0.35;
  let t = 0.5;
  const plan = phrases.map((str) => {
    const { glyphs } = tf.layout(str, { size });
    const n = glyphs.length;
    const p = { str, n, start: t, glyphs };
    p.typeEnd = t + n * dtType;
    p.eraseStart = p.typeEnd + hold;
    p.eraseEnd = p.eraseStart + n * dtErase;
    t = p.eraseEnd + gap;
    return p;
  });
  const T = +t.toFixed(3);
  const s = size / tf.upm;
  const f = (v) => (v / T).toFixed(4);

  let out = '';
  plan.forEach((p, pi) => {
    const g = doc.text(tf, p.str, {
      x,
      y,
      size,
      fill,
      glyphAttrs: () => `opacity="${pi === 0 ? 1 : 0}"`,
      glyphKids: (_gl, i) => {
        const on = p.start + i * dtType;
        const off = p.eraseStart + (p.n - 1 - i) * dtErase;
        return `<animate attributeName="opacity" calcMode="discrete" values="0;1;0" keyTimes="0;${f(on)};${f(off)}" dur="${T}s" repeatCount="indefinite"/>`;
      },
    });
    out += g.svg;
  });

  const ev = [[0, 0]];
  plan.forEach((p) => {
    const endX = (i) => (i < 0 ? 0 : (p.glyphs[i].x + p.glyphs[i].adv) * s);
    ev.push([p.start, 0]);
    for (let i = 0; i < p.n; i++) ev.push([p.start + i * dtType, endX(i)]);
    for (let i = p.n - 1; i >= 0; i--) ev.push([p.eraseStart + (p.n - 1 - i) * dtErase, endX(i - 1)]);
  });
  ev.sort((a, b) => a[0] - b[0]);
  const times = [];
  const xs = [];
  for (const [tm, cx] of ev) {
    if (times.length && Math.abs(times[times.length - 1] - tm) < 1e-6) xs[xs.length - 1] = cx;
    else {
      times.push(tm);
      xs.push(cx);
    }
  }
  times[0] = 0;
  const curH = size * 0.88;
  const staticX = x + (plan[0].glyphs.at(-1).x + plan[0].glyphs.at(-1).adv) * s + 6;
  out +=
    `<rect y="${r(y - size * 0.76)}" width="4" height="${r(curH)}" rx="1.5" fill="${C.crimsonBright}" x="${r(staticX)}">` +
    `<animate attributeName="x" calcMode="discrete" dur="${T}s" repeatCount="indefinite" ` +
    `keyTimes="${times.map(f).join(';')}" values="${xs.map((v) => r(x + v + 6, 1)).join(';')}"/>` +
    `<animate attributeName="opacity" calcMode="discrete" values="1;0" keyTimes="0;.5" dur=".9s" repeatCount="indefinite"/>` +
    `</rect>`;
  return out;
}
