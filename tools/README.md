# Generador de assets del perfil de GitHub (MaxitoDev)

Genera todos los SVG vectoriales de `assets/` con la identidad visual oficial de [maxitodev.com](https://maxitodev.com) (**Obsidian Black `#07070A` + Crimson Red `#E11D2E`**), tipografía **Bricolage Grotesque** y **JetBrains Mono** convertida a trazos (`opentype.js`) e iconos oficiales (`simple-icons` + SVGs propios).

## Uso

```bash
cd tools
npm ci
npm run build
```

Para actualizar solo el calendario de contribuciones y la serpiente animada (lo mismo que ejecuta `.github/workflows/activity.yml` cada día):

```bash
cd tools
npm run activity
```

## Estructura

- `config.mjs` — Datos públicos, enlaces y roles dinámicos del Hero.
- `lib/theme.mjs` — Paleta oficial Obsidian & Crimson + carga de fuentes.
- `lib/icons.mjs` — Iconos Lucide, Simple Icons y logos oficiales personalizados (`assets/icons/`).
- `scenes/` — Generadores de cada bloque (`hero`, `stats`, `buttons`, `headers`, `terminal`, `projects`, `services`, `stack`, `activity`, `footer`).
