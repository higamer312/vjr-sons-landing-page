# VJR & Sons Site Services: landing page

Static, dependency-free site for VJR Sons Site Services, LLC.
Live on GitHub Pages: https://higamer312.github.io/vjr-sons-landing-page/

The original design is preserved on the `v1-original` branch.

## Structure
- `index.html`: page markup (hero site plan, facts strip, services, recent work, process, reviews, about, quote form)
- `css/styles.css`: all styles; colors and font are CSS variables at the top
- `js/main.js`: business details config, mobile menu, quote form
- `assets/favicon.svg`

## Filling in real details
Everything below is hidden on the live site until it's filled in, so nothing fake ever shows.

- **Phone, email, license, insurance, service area**: edit the `SITE` block at the top of `js/main.js`.
  The email is also where quote requests go; until it's set, the form tells visitors requests aren't set up yet.
- **Recent work**: put job photos in `assets/projects/` and add a `<figure class="project">` per job inside
  `.project-grid` in `index.html` (an example is in the comment there). The section appears once it has one.
- **Reviews**: add a `<blockquote class="review">` per review inside `.review-grid`. Real reviews only, with the
  client's permission. The section appears once it has one.
- **Form backend**: the form opens a pre-filled email. Swap in Formspree, Netlify Forms or similar to receive
  requests without the visitor's mail app.
