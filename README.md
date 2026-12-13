# Vishnu P. — Developer Portfolio

A premium, responsive single-page portfolio for **Vishnu P.**, a Python Backend
Developer specializing in Django, Django REST Framework, REST APIs, and AI
integration.

## Tech Stack

- **React** + **Vite** (JavaScript)
- **Custom CSS** with CSS variables for theming
- **Lucide React** for icons
- **Framer Motion** for subtle animations

## Features

- Swiss-editorial homepage with an asymmetric hero and a backend "API response"
  motif.
- Bento-style projects grid featuring four Django / DRF projects with verified
  feature lists and direct GitHub links.
- Dark and light themes with individually designed colour palettes, OS
  preference detection on first visit, and `localStorage` persistence.
- Fully responsive across desktop, laptop, tablet, and mobile.
- Respects `prefers-reduced-motion`; includes semantic HTML, focus styles, and
  SEO/Open Graph metadata.

## Getting Started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build to /dist
npm run preview  # preview the production build
```

## Project Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   └── images/              # project cover images (served at /images/*)
├── src/
│   ├── components/         # Navbar, Hero, About, Skills, Projects, etc.
│   ├── data/projects.js    # project information (single source of truth)
│   ├── hooks/useTheme.js   # theme state + persistence
│   ├── styles/             # themes, global, animations, sections
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

## Deployment

The build output in `dist/` can be deployed to Vercel, Netlify, or any static
host.
