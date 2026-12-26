# Ismail Ait taleb — Portfolio

**Live site:** https://ismail-portfolio-dun.vercel.app

Personal portfolio of **Ismail Ait taleb** ([@ISMAILAITTALEB](https://github.com/ISMAILAITTALEB)),
Full Stack Developer and 2nd-year OFPPT Développement digital student at
ISGI Casablanca, built with **React + Vite** and deployed on **Vercel**.
No UI libraries — plain CSS, navy/blue design, scroll animations with
IntersectionObserver.

## What's on the page

- **Hero** — name, role, internship badge (6-week PFE, Casablanca, from
  18 January 2027), GitHub / LinkedIn / contact CTAs and animated stats.
- **About** — background, education, languages, focus areas.
- **Skills** — Frontend (React, JavaScript), Backend (Laravel, Node.js,
  Python), Database (MySQL, PostgreSQL, MongoDB), Tools (Git, Docker,
  Vercel, Railway).
- **Projects** — filterable grid (All / Full Stack / Frontend /
  Backend & API / Python / Real-Time). Every project has a live demo and
  a public GitHub repo:

  | Project | Stack | Live demo |
  | --- | --- | --- |
  | Multi-CRM Dashboard | React, Express, PostgreSQL | https://multi-crm-dashboard.vercel.app |
  | ShopHub E-Commerce | React, Laravel, MySQL | https://ismailaittaleb.github.io/shophub-react-laravel-mysql/ |
  | Bookora Booking | React, Laravel, MySQL | https://ismailaittaleb.github.io/bookora-booking-system/ |
  | FlowBoard Real-Time | React, Node.js, WebSockets | https://ismailaittaleb.github.io/flowboard-realtime/ |
  | DevTasks REST API | Node.js, Express, MySQL, JWT | https://ismailaittaleb.github.io/devtasks-rest-api/ |
  | Nova AI Chatbot | Python, FastAPI, TF-IDF | https://ismailaittaleb.github.io/python-ai-chatbot/ |
  | SkyCast Weather | React, Open-Meteo API | https://ismailaittaleb.github.io/skycast-weather-app/ |
  | Rental Car Dashboard | Vanilla JavaScript | https://ismailaittaleb.github.io/rental-car-dashboard/ |
  | MySQL School Management | MySQL, Python, JavaScript | https://ismailaittaleb.github.io/mysql-school-management/ |
  | Python To-Do List | Python, Tkinter, JavaScript | https://ismailaittaleb.github.io/python-todo-list/ |
  | Calculator | HTML, CSS, JavaScript | https://ismailaittaleb.github.io/calculator/ |

- **Contact** — email, LinkedIn, GitHub, Casablanca.

## Run locally

```bash
npm install
npm run dev
```

```bash
npm run build    # production build into dist/
npm run preview  # serve the production build
npm run lint     # oxlint
```

## Environment variables

All optional; defaults point at the deployed CRM. `VITE_CRM_URL` overrides
the Multi-CRM live demo URL (default
`https://multi-crm-dashboard.vercel.app`). Vite inlines `VITE_*` variables
at build time, so changing one requires a rebuild/redeploy.

## Deploy

Vercel-ready via `vercel.json` (Vite framework, `npm run build`, `dist`
output, SPA rewrite). Import the repo on Vercel and deploy; pushes to the
production branch redeploy automatically.

## Structure

```text
index.html       # title, meta, Google Fonts
src/main.jsx     # React entry
src/App.jsx      # all sections, projects data, filters, animations
src/config.js    # outbound links (VITE_* with deployed defaults)
src/index.css    # navy/blue design system, responsive
```
