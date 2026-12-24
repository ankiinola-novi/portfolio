# Novisor — Portfolio

A single-page personal portfolio built with React and Vite. The visual language is a deep-space editorial system: a continuous animated starfield, Instrument Serif display type, JetBrains Mono instrument labels, and Inter Tight for reading.

## Sections

- **About** — a signal plate and a concise record.
- **Projects** — the CBZ Manga Editor as the featured project, with a data-driven orbit for future work.
- **Reports** — a standby downlink archive. It renders a designed empty state until real documents exist.
- **Experience** — a constellation you can navigate with arrows, dots, swipe, or the keyboard.
- **Skills** — a filterable, draggable sphere of tags.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## Content

All content lives in `src/data/`:

- `profile.js` — name, tagline, about record, navigation.
- `projects.js` — featured and future projects. Add real `repo`, `demo`, and `captures` values when they exist.
- `reports.js` — empty until real reports are added.
- `journey.js` — experience entries and their constellation formations.
- `skills.js` — categories and tags used by the sphere and filters.

Nothing is invented in the UI: missing repository links are omitted, and the reports archive stays in standby until documents are supplied.

Real documents belong in `public/reports/`. Screenshots belong in `public/shots/` (or any public path) and are referenced from `src/data/projects.js`.

## Structure

```text
src/
  components/   sky, cursor, preloader, navbar, rail, project feature/preview, porthole
  data/         profile, projects, reports, journey, skills
  hooks/        reduced-motion, reveal sweep
  sections/     hero, about, projects, reports, experience, skills, footer
  styles/       tokens/layout plus one stylesheet per section
```

## Notes

- The starfield is Canvas 2D with four depth layers, scroll and pointer parallax, twinkle, meteors, DPR handling, reduced-motion support, and cleanup on unmount.
- The custom reticle cursor only appears on fine pointers.
- `prefers-reduced-motion` removes the preloader, parallax, and long transitions.
