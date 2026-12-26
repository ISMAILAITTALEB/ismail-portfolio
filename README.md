# Ismail Ait taleb — Portfolio

**Live site:** https://ismail-portfolio-dun.vercel.app
· **Main project:** https://multi-crm-dashboard.vercel.app

Personal portfolio site for **Ismail Ait taleb** ([@ISMAILAITTALEB](https://github.com/ISMAILAITTALEB)),
built with **React + Vite** and deployed on **Vercel**.

It presents:

- A hero and short about section.
- The featured project, the **Multi-CRM Dashboard** — a full-stack CRM with a
  React frontend (Vercel), an Express API (Railway) and a PostgreSQL database —
  including its feature list and architecture.
- Other public projects from GitHub: `sortie-scolaire`, `calculator`, `react`,
  `react-2-` and `testgithub`.
- Skills and contact/GitHub links.

No testimonials, metrics or placeholder text — everything on the page links to
real, public code.

## Run locally

Requirements: Node.js 18+ (developed with Node 24) and npm.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (by default <http://localhost:5173>).

Other scripts:

```bash
npm run build    # production build into dist/
npm run preview  # serve the production build locally
npm run lint     # oxlint
```

## Environment variables

All variables are optional. Copy `.env.example` to `.env` for local use, or set
the same variables in Vercel. Vite inlines `VITE_*` variables **at build
time**, so after changing one you must rebuild locally or redeploy on Vercel.

| Variable | Purpose | Default if unset |
| --- | --- | --- |
| `VITE_CRM_URL` | Live URL of the deployed Multi-CRM Dashboard. When set, a “Open the live dashboard” button appears. When unset, no live button is shown and the GitHub link is primary — nothing breaks. | *(unset — no live button)* |
| `VITE_CRM_GITHUB_URL` | GitHub repository of the Multi-CRM Dashboard. | `https://github.com/ISMAILAITTALEB/multi-crm-dashboard` |
| `VITE_PORTFOLIO_GITHUB_URL` | GitHub repository of this portfolio. | `https://github.com/ISMAILAITTALEB/ismail-portfolio` |

Example, once the CRM is deployed:

```bash
# .env  (never commit this file — it is gitignored)
VITE_CRM_URL=https://multi-crm-dashboard.vercel.app
```

## Deploy to Vercel

This repository is Vercel-ready: `vercel.json` already sets the Vite
framework, `npm run build` as the build command, `dist` as the output
directory, and a rewrite so any path serves `index.html`.

1. Push this project to GitHub (e.g. as `ISMAILAITTALEB/ismail-portfolio`).
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and
   import that repository. The build settings are detected from `vercel.json`;
   no changes are needed.
3. (Optional) In **Project Settings → Environment Variables**, add
   `VITE_CRM_URL` once the Multi-CRM Dashboard is live, plus the two GitHub
   URL variables if you ever rename those repositories.
4. Click **Deploy**. Later pushes to the production branch redeploy
   automatically; remember that changing an environment variable requires a
   redeploy to take effect.

Alternatively, from this directory with the Vercel CLI:

```bash
npm i -g vercel
vercel        # preview deployment
vercel --prod # production deployment
```

## Project structure

```text
.
├── index.html          # page title, meta description, root element
├── vercel.json         # Vercel build settings + SPA rewrite
├── .env.example        # documented environment variables
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx        # React entry point
    ├── App.jsx         # all page sections and content
    ├── config.js       # outbound links, read from VITE_* env vars
    └── index.css       # styling (responsive, accessible focus states)
```

## Notes

- `node_modules/`, `dist/` and `.env*` (except `.env.example`) are gitignored.
- The page is a single-page site with semantic landmarks, a skip link,
  visible keyboard focus, and a layout that adapts from mobile to desktop.
