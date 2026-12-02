// Actividad en GitHub: 3 métricas Obsidian & Crimson + calendario heatmap carmesí
// con serpiente ciber-titanio animada. 100% compatible con .github/workflows/activity.yml.

import { Doc } from '../lib/svg.mjs';
import { C } from '../lib/theme.mjs';
import { summarize, layoutWeeks, fmt } from '../lib/activity.mjs';
import { r } from '../lib/util.mjs';

const W = 1000;
const LEVEL = ['#1E2230', '#4A121C', '#88111C', C.crimson, C.crimsonBright];
const EMPTY_OPACITY = 0.85;

const T = 34; // segundos por vuelta
const MOVE = 0.9;
const BODY = 7;

export function activity({ F, data }) {
  const placeholder = !!data.placeholder;
  const s = summarize(data.days);
  const { cells, cols, months } = layoutWeeks(s.days);

  const PAD = 24;
  const L = PAD + 36;
  const p = (W - L - PAD) / 53;
  const c = +(p - 3.4).toFixed(2);
  const tileH = 96;
  const monthY = PAD + tileH + 38;
  const Y0 = monthY + 14;
  const H = Math.ceil(Y0 + 6 * p + c + 56);
  const cx = (col) => L + col * p + c / 2;
  const cy = (row) => Y0 + row * p + c / 2;

  const desc = placeholder
    ? 'Calendario de contribuciones en GitHub'
    : `${fmt(s.total)} contribuciones en el último año; racha actual de ${s.current} días; mejor racha de ${s.longest} días.`;
  const doc = new Doc({ w: W, h: H, title: 'Actividad en GitHub', desc });
  doc.css(
    `.still{display:inline}` +
      `@media (prefers-reduced-motion:no-preference){.still{display:none}}` +
      `@media (prefers-reduced-motion:reduce){.anim{display:none}}`,
  );
  doc.def(`<rect id="cell" width="${c}" height="${c}" rx="3.5"/>`);

  let b = '';
  // Contenedor Obsidian general (100% legible en GitHub Light y Dark Mode)
  b += `<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="20" fill="${C.carbon}" stroke="${C.border}" stroke-width="1.5"/>`;

  // ---- 3 tarjetas métricas Obsidian & Crimson
  const plural = (n, a, bb) => (n === 1 ? a : bb);
  const tiles = [
    { n: s.total, a: 'contribuciones', b: 'en el último año', accent: C.crimsonBright },
    { n: s.current, a: plural(s.current, 'día seguido', 'días seguidos'), b: 'racha actual', accent: C.emerald },
    { n: s.longest, a: plural(s.longest, 'día seguido', 'días seguidos'), b: 'mejor racha del año', accent: C.crimson },
  ];
  const tgap = 16;
  const tw = (W - PAD * 2 - tgap * 2) / 3;
  tiles.forEach((t, i) => {
    const x = PAD + i * (tw + tgap);
    b += `<g transform="translate(${r(x)} ${PAD})">`;
    b += `<rect x=".5" y=".5" width="${r(tw - 1)}" height="${tileH - 1}" rx="16" fill="${C.elevated}" stroke="${C.border}" stroke-width="1.2"/>`;
    b += `<rect x="20" y="1" width="52" height="3" rx="1.5" fill="${t.accent}"/>`;
    const num = placeholder ? '—' : fmt(t.n);
    const size = 48;
    const nw = F.display.measure(num, size);
    const mid = tileH / 2;
    b += doc.text(F.display, num, { x: 22, y: mid + F.display.capHeight(size) / 2 + 1, size, fill: C.white }).svg;
    const lx = 22 + nw + 16;
    b += doc.text(F.bold, t.a, { x: lx, y: mid - 4, size: 16, fill: C.titanium }).svg;
    b += doc.text(F.text, t.b, { x: lx, y: mid + 18, size: 14.5, fill: C.muted }).svg;
    b += `</g>`;
  });

  // ---- etiquetas de meses y días
  for (const m of months) {
    b += doc.text(F.text, m.label, { x: cx(m.col) - c / 2, y: monthY, size: 13.5, fill: C.muted }).svg;
  }
  [[1, 'Lun'], [3, 'Mié'], [5, 'Vie']].forEach(([row, lab]) => {
    b += doc.text(F.text, lab, { x: PAD, y: cy(row) + F.text.capHeight(13) / 2, size: 13, fill: C.subtle }).svg;
  });

  // ---- celdas base
  b += `<g fill="${LEVEL[0]}" fill-opacity="${EMPTY_OPACITY}">`;
  for (const k of cells) b += `<use href="#cell" x="${r(L + k.col * p)}" y="${r(Y0 + k.row * p)}"/>`;
  b += `</g>`;

  // ---- celdas activas
  const active = cells.filter((k) => k.level > 0);
  b += `<g class="still">`;
  for (const k of active) {
    b += `<rect x="${r(L + k.col * p)}" y="${r(Y0 + k.row * p)}" width="${c}" height="${c}" rx="3.5" fill="${LEVEL[k.level]}"/>`;
  }
  b += `</g>`;

  const steps = cols * 7 - 1;
  const order = (col, row) => col * 7 + (col % 2 === 0 ? row : 6 - row);
  const f = (v) => (+v.toFixed(4)).toString();
  b += `<g class="anim">`;
  for (const k of active) {
    const a = (order(k.col, k.row) / steps) * MOVE;
    b +=
      `<rect x="${r(L + k.col * p)}" y="${r(Y0 + k.row * p)}" width="${c}" height="${c}" rx="3.5" fill="${LEVEL[k.level]}">` +
      `<animate attributeName="opacity" values="1;1;0;0;1;1" keyTimes="0;${f(a)};${f(a + 0.003)};.955;.985;1" dur="${T}s" repeatCount="indefinite"/></rect>`;
  }

  // ---- serpiente ciber-titanio & carmesí
  const run = 6 * p;
  let d = 'M0 0';
  for (let j = 0; j < cols; j++) {
    d += `v${r(j % 2 === 0 ? run : -run)}`;
    if (j < cols - 1) d += `h${r(p)}`;
  }
  doc.def(`<path id="route" d="${d}"/>`);
  const delta = MOVE / steps;
  const sizes = [19, 16, 15.5, 15, 14.5, 13.5, 12.5, 11];
  let snake = '';
  for (let k = BODY; k >= 0; k--) {
    const lag = k * delta;
    const kt = [0];
    const kp = [0];
    if (lag > 0) {
      kt.push(lag);
      kp.push(0);
    }
    kt.push(MOVE + lag, 0.97, 0.971, 1);
    kp.push(1, 1, 0, 0);
    const sz = sizes[k];
    let shape;
    if (k === 0) {
      shape =
        `<rect x="${-sz / 2}" y="${-sz / 2}" width="${sz}" height="${sz}" rx="6" fill="${C.white}" stroke="${C.crimson}" stroke-width="1.8"/>` +
        `<path d="M${sz / 2} 0h5.5m0 0 3.5-2.8m-3.5 2.8 3.5 2.8" fill="none" stroke="${C.crimsonBright}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<circle cx="3" cy="-4.2" r="2.2" fill="${C.crimson}"/><circle cx="3" cy="4.2" r="2.2" fill="${C.crimson}"/>`;
    } else {
      shape =
        `<rect x="${-sz / 2}" y="${-sz / 2}" width="${sz}" height="${sz}" rx="4.5" fill="${k % 2 ? C.white : C.titanium}" stroke="${C.void}" stroke-width="1.2"/>` +
        `<circle r="${(sz * 0.18).toFixed(2)}" fill="${C.crimsonBright}"/>`;
    }
    snake +=
      `<g>${shape}<animateMotion dur="${T}s" repeatCount="indefinite" rotate="auto" calcMode="linear" ` +
      `keyPoints="${kp.map(f).join(';')}" keyTimes="${kt.map(f).join(';')}"><mpath href="#route"/></animateMotion></g>`;
  }
  b +=
    `<g transform="translate(${r(cx(0))} ${r(cy(0))})">${snake}` +
    `<animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;.925;.955;.985;1" dur="${T}s" repeatCount="indefinite"/></g>`;
  b += `</g>`;

  // ---- leyenda inferior
  const ly = Y0 + 6 * p + c + 34;
  b += doc.text(F.mono, 'Actualización diaria automática · GitHub Actions', { x: PAD, y: ly, size: 12.5, fill: C.subtle }).svg;

  const more = 'Más';
  const less = 'Menos';
  const mw = F.text.measure(more, 13.5);
  const lw = F.text.measure(less, 13.5);
  let x = W - PAD - mw;
  b += doc.text(F.text, more, { x, y: ly, size: 13.5, fill: C.muted }).svg;
  x -= 8;
  for (let lv = 4; lv >= 0; lv--) {
    x -= c;
    b += `<rect x="${r(x)}" y="${r(ly - c + 2)}" width="${c}" height="${c}" rx="3.5" fill="${LEVEL[lv]}"${lv === 0 ? ` fill-opacity="${EMPTY_OPACITY}"` : ''}/>`;
    x -= 4;
  }
  x -= 6 + lw;
  b += doc.text(F.text, less, { x: x + 4, y: ly, size: 13.5, fill: C.muted }).svg;

  doc.add(b);
  return doc.render();
}
