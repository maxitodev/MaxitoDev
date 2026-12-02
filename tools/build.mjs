import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadFonts } from './lib/theme.mjs';
import { P } from './config.mjs';
import { hero } from './scenes/hero.mjs';
import { stats } from './scenes/stats.mjs';
import { sectionHeader } from './scenes/headers.mjs';
import { BUTTONS } from './scenes/buttons.mjs';
import { terminal, aboutCode } from './scenes/terminal.mjs';
import { services, SERVICES } from './scenes/services.mjs';
import { stack } from './scenes/stack.mjs';
import { activity } from './scenes/activity.mjs';
import { footer } from './scenes/footer.mjs';
import { projectCard, PROJECTS } from './scenes/projects.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '..', 'assets');
fs.mkdirSync(out, { recursive: true });

const F = loadFonts();
const portraitFile = path.join(here, 'assets', 'max-profile-red.webp');
const mdLogoFile = path.join(here, 'assets', 'md-logo-crimson.webp');
const watermarkFile = path.join(here, 'assets', 'md-watermark.webp');
const activityData = () =>
  JSON.parse(fs.readFileSync(process.env.ACTIVITY_DATA || path.join(here, 'data', 'activity.json'), 'utf8'));

const files = {
  'hero.svg': () => hero({ F, P, portraitFile, mdLogoFile, watermarkFile }),
  'stats.svg': () => stats({ F }),
  ...BUTTONS(F, P),
  'h-sobre-mi.svg': () => sectionHeader({ F, num: '01', title: 'Sobre mí', sub: 'maxitodev.config.ts' }),
  'h-proyectos.svg': () => sectionHeader({ F, num: '02', title: 'Proyectos en producción', sub: '7 apps reales en vivo' }),
  'h-servicios.svg': () => sectionHeader({ F, num: '03', title: 'Qué construyo', sub: 'Alcance escrito y precio fijo' }),
  'h-stack.svg': () => sectionHeader({ F, num: '04', title: 'Stack probado', sub: 'Web · Móvil · IA · Cloud' }),
  'h-actividad.svg': () => sectionHeader({ F, num: '05', title: 'Actividad en GitHub', sub: 'Contribuciones en vivo' }),
  'h-contacto.svg': () => sectionHeader({ F, num: '06', title: 'Cotiza tu proyecto', sub: 'Respuesta escrita el mismo día' }),
  'terminal.svg': () => terminal({ F, P, code: aboutCode(P) }).svg,
  ...Object.fromEntries(PROJECTS.map((p) => [p.file, () => projectCard({ F, p })])),
  'services.svg': () => services({ F, S: SERVICES }),
  'stack.svg': () => stack({ F }),
  'activity.svg': () => activity({ F, data: activityData() }),
  'footer.svg': () => footer({ F, P, mdLogoFile }),
};

const only = process.argv.slice(2);
for (const [name, make] of Object.entries(files)) {
  if (only.length && !only.some((o) => name.includes(o))) continue;
  const svg = make();
  fs.writeFileSync(path.join(out, name), svg);
  console.log(name.padEnd(24), (svg.length / 1024).toFixed(1).padStart(7), 'KB');
}
for (const [k, tf] of Object.entries(F)) if (tf.missing.size) console.warn(`⚠ ${k}: faltan glifos`, [...tf.missing].join(' '));
