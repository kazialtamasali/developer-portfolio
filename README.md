# Kazi Altamas Ali – Developer Portfolio

A minimal dark personal developer portfolio built with React, Vite, Tailwind CSS, and Motion to present my background, technical skills, projects, and contact links.

**Live Portfolio:** https://kazialtamasali.vercel.app/

## Project Overview

This portfolio uses a clean **Minimal Dark** aesthetic (`#090909` background, `#141414` card surfaces, `#C5F467` lime green accent, `#FFFFFF` / `#A1A1AA` typography, and `#262626` borders) with centralized content management in `src/data/portfolio.js`.

## Technologies Used

- **React 19** (`react`, `react-dom`) — Component-based UI architecture
- **Vite** (`vite`, `@vitejs/plugin-react`) — Fast development server and production bundler
- **Tailwind CSS v4** (`tailwindcss`, `@tailwindcss/vite`) — Utility-first styling and `@theme` design tokens
- **Motion** (`motion/react`) — Lightweight entrance, scroll-reveal, and micro-interaction animations with `prefers-reduced-motion` support
- **Lucide React** (`lucide-react`) — Clean stroke-based UI icons
- **Vercel** — Production hosting at [https://kazialtamasali.vercel.app/](https://kazialtamasali.vercel.app/)

## Features

- **Responsive Sticky Navbar** — Smooth section scrolling, active-section scroll-spy, and an animated mobile hamburger drawer
- **Hero Section** — Introduction, tagline, resume download button, and external GitHub & LinkedIn links
- **About Section** — Personal introduction, Education overview, and Achievements
- **Skills Section** — Categorized technical skills (Programming Languages, Machine Learning, Backend & Databases, Frontend, Styling, Core Computer Science, Tools)
- **Projects Showcase** — Project cards with status badges (`Completed` / `In Progress`), technology tags, and GitHub / Live Demo links
- **Contact & Footer** — Direct `mailto:` link, one-click email copy with confirmation state, social links, and smooth back-to-top navigation

## Run Locally

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)

### Setup & Commands

1. Navigate to the project folder:
   ```bash
   cd portfolio-stage1/portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```
   *(On Windows PowerShell if `npm.ps1` script execution is restricted, use `npm.cmd run dev`.)*

4. Open the local URL shown in the terminal (usually `http://localhost:5173/`).

### Build for Production

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment

Deployed on **Vercel** (`Vite` preset, build command `npm run build`, output directory `dist`) from the `main` branch at:

https://kazialtamasali.vercel.app/

## Customization

- Update personal details, links, skills, and projects in `src/data/portfolio.js`.
- Add your resume PDF at `public/resume.pdf` to enable the **Download Resume** button.
