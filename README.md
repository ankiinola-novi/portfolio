# Hasnain Ali — Interactive Portfolio

A single-page developer portfolio built with React, Vite, Framer Motion, Lucide, and Tailwind CSS.

The interface is intentionally dark, editorial, and motion-led. Project previews are original HTML/CSS/SVG illustrations; they are not application screenshots.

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

## Personal details to add

Real contact details and links are intentionally not invented. Add them in `src/data/profile.js`:

```js
email: null,
github: null,
linkedin: null,
location: null,
```

The contact form is frontend-only. It does not claim to send a message. If an email address is added, submitting the form opens a prepared `mailto:` draft in the visitor's email client.

Project repository and demo links are also left empty in `src/data/projects.js` until real URLs exist.

## Structure

```text
src/
  components/   navigation, carousel, modal, project artwork, skills, terminal
  data/         profile, projects, skills, journey and academic information
  hooks/        active-section tracking
  sections/     hero, about, projects, skills, linux, journey, education, philosophy, contact
  styles/       design tokens, layout, and section styles
```
