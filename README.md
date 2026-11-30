# AMIT — Battleground Portfolio

A PUBG-inspired personal portfolio for Amit, built with React, Vite, Tailwind CSS, Three.js, and GSAP.

## Tech Stack

- React 19 + Vite
- Tailwind CSS
- Three.js / React Three Fiber
- Framer Motion + GSAP
- Lucide React icons

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Production Build

```bash
npm run build
npm run preview
```

The production output is written to `dist/`.

## Deployment

The project is ready for static hosting such as Netlify. Publish the `dist/` folder and keep the SPA fallback from `public/_redirects` so client-side routes resolve correctly.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |