# Barkath Portfolio

A self-contained, responsive portfolio website for **Barkaththunisha J R** (Full Stack Developer), built with HTML, CSS, JavaScript, and a scroll-reactive Three.js 3D background. It uses [Vite](https://vitejs.dev/) for local development and production builds.

## Features

- **Light & Dark Themes:** Defaults to a light *Atelier Porcelain & Antique Bronze* palette with a persistent toggle to *Obsidian & Champagne Gold* dark mode.
- **Interactive 3D Background:** Fixed Three.js canvas with floating geometry, particles, lighting, scroll-driven camera movement, and pointer parallax (with a CSS fallback if WebGL or the CDN is unavailable).
- **Portfolio Sections:** Hero with typing effect and live IST clock, About, Skills, Experience/Education timeline, Projects (with category filters and detail modals), Certificates (with issuer filters and image lightbox), and Contact.
- **Browser-Local Inquiry Dashboard:** Contact form submissions are saved privately in browser `localStorage` with JSON export and clear controls.
- **Single-File Friendly:** `index.html` embeds the layout, styles, scripts, portrait, and document images inline, while `public/assets/` retains the original image assets.
- **Responsive & Accessible:** Works from 320px upward, supports reduced-motion preferences, keyboard focus states, Escape/backdrop modal closing, and semantic dialogs.

> **Note:** Google Fonts and Three.js (`r128`) are loaded from external CDNs at runtime. The site remains usable with fallback fonts and CSS orbs when offline.

## Project Structure

```text
barkathfolio/
├── index.html          # Self-contained portfolio page (HTML, CSS, JS, inline media)
├── package.json        # Vite scripts and dev dependency
├── package-lock.json
├── vite.config.js      # Vite dev/preview server configuration
├── app.config.ts       # App metadata (logo URL)
├── public/
│   ├── assets/         # Certificate, letter, and SVG mark assets
│   └── manus-routes.json
├── src/                # Standalone stylesheet and script sources
├── architecture.md     # Design and architecture notes
└── requirements.md     # Original portfolio requirements
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20+ (includes `npm`)

### Run Locally

```bash
# Install dependencies
npm install

# Start the development server (http://localhost:3000)
npm run dev

# Build for production (outputs to dist/)
npm run build

# Preview the production build (http://localhost:3000)
npm run preview
```

Since `index.html` is self-contained, you can also open it directly in a browser without a server.

## Deployment

You can deploy the built `dist/` folder (or `index.html` directly) to any static hosting service such as **GitHub Pages**, **Netlify**, or **Vercel**:

- **Build command:** `npm run build`
- **Publish / output directory:** `dist`

## Links

- **Repository:** https://github.com/Balachandransakthivel/Barkath-portfolio
- **GitHub:** https://github.com/Barkath0024
- **LinkedIn:** https://www.linkedin.com/in/barkath0024/
