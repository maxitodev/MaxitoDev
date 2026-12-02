// Sistema visual MaxitoDev: Obsidian Black (#07070A) + Crimson Red (#E11D2E / #FF3B4E).
// 100% coherente con https://maxitodev.com (fuentes Bricolage Grotesque + JetBrains Mono).

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Typeface } from './typeface.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const fontDir = path.join(here, '..', 'fonts');

export const C = {
  // Superficies Obsidian & Carbon (idénticas a maxitodev.com)
  void: '#07070A',
  carbon: '#0F1016',
  elevated: '#13151B',
  card: '#191C26',
  border: '#252938',
  borderSoft: '#1E2230',

  // Acento de marca MaxitoDev Crimson
  crimson: '#E11D2E',
  crimsonBright: '#FF3B4E',
  crimsonDeep: '#7F111D',
  crimsonTint: '#261017',

  // Tipografía Titanium
  white: '#F5F6F8',
  titanium: '#D2D6E2',
  muted: '#8F96A8',
  subtle: '#656C80',

  // Estados y plataformas oficiales
  emerald: '#10B981',
  fiverr: '#1DBF73',
  whatsapp: '#25D366',
  linkedin: '#0A66C2',
  amber: '#F59E0B',
};

/** Fuentes vectoriales (cada una con prefijo único para evitar choques de ids). */
export function loadFonts() {
  return {
    display: new Typeface('a', path.join(fontDir, 'Bricolage-Display.ttf')), // 800 condensada
    title: new Typeface('b', path.join(fontDir, 'Bricolage-Title.ttf')), // 700 semi-condensada
    text: new Typeface('c', path.join(fontDir, 'Bricolage-Text.ttf')), // 500
    bold: new Typeface('e', path.join(fontDir, 'Bricolage-TextBold.ttf')), // 700
    mono: new Typeface('f', path.join(fontDir, 'JetBrainsMono-Medium.ttf')),
    monoBold: new Typeface('g', path.join(fontDir, 'JetBrainsMono-ExtraBold.ttf')),
  };
}
