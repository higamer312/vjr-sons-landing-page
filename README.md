# VJR & Sons — Landing Page

Static, dependency-free landing page for VJR & Sons site services.
Open `index.html` directly, or serve the folder with any static host
(GitHub Pages, Netlify, Vercel, Cloudflare Pages).

## Structure
- `index.html` — page markup (hero, services, process, who we serve, about, quote form, footer)
- `css/styles.css` — all styles; colours and fonts are CSS variables at the top
- `js/main.js` — mobile menu, scroll reveals, quote form
- `assets/favicon.svg`

## Before launch: fill in real details
- **Phone, email, service area** — the `data-placeholder` items in the Quote section of `index.html`
- **Quote inbox** — `QUOTE_EMAIL` at the top of `js/main.js`. The form opens a pre-filled email;
  swap in a form backend (Formspree, Netlify Forms, etc.) if you want submissions without the user's mail app.
- **Copy** — check services and the About section against what the business actually offers
- **Photos** — the hero and "Who we serve" tiles use drawn placeholders; replace them with real job-site photos when available
