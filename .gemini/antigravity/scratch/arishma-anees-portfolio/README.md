# Arishma Anees — Personal Developer Portfolio

A modern, interactive, responsive personal developer portfolio built with **React**, **Vite**, **Three.js**, and **Framer Motion**.

## Features
- **Interactive 3D Hero Visual**: Custom Three.js geometric composition with orbital satellites, particle field, mouse parallax, and dynamic theme-aware lighting.
- **Dark & Light Themes**: Full dark (`#0B1020` / `#42D9FF` / `#A78BFA`) and light (`#F7F9FF` / `#4263EB` / `#A78BFA`) mode support persisted in `localStorage`.
- **Sections**: Hero, About Me (with animated stats), Education Timeline, Projects Bento Showcase (with custom UI mockups & 3D card tilt), Filterable Tech Stack, Specialities, Learning Journey, Contact Form (with validation & `mailto:` integration), and Multi-column Footer.
- **Accessibility & Performance**: Semantic HTML, skip-to-content link, keyboard focus styles, and `prefers-reduced-motion` support.

## Configuration

### 1. Replace the Resume PDF Placeholder
A placeholder PDF is included at:
`public/assets/resume/arishma-anees-resume.pdf`

Replace that file with your actual resume PDF (keeping the same filename), or update `SITE_CONFIG.resumePath` in `src/data/portfolioData.js`.

### 2. Configure Project Links
Open `src/data/portfolioData.js` and update `liveUrl` and `codeUrl` for each project in `PROJECTS_DATA`. When `liveUrl` is `null`, the UI displays a **Coming Soon** indicator.

## Development
```bash
npm install
npm run dev
npm run build
```
