# Eleanor Marsh — Executive Personal Website

A modern, professional personal website for an executive, built with
[Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).
White background, dark-navy design system, fully responsive, and ready to
deploy to Cloudflare Pages as a static site.

## Design system

- **Palette** — white paper background, deep navy (`#0A1930`–`#2F5590`)
  for type and structure, a muted gold (`#AD8A4E`) as a single accent.
- **Type** — Fraunces (serif display) for headlines, Inter for body copy,
  IBM Plex Mono for labels, eyebrows, and navigation — evoking a printed
  annual report.
- **Signature element** — the "ledger row": a thin-rule, numbered-by-date
  list pattern used for the track record, the article index, and article
  cross-links.

## Pages

- `/` — Home: hero, track record, philosophy statement, recent writing
- `/about` — Biography, operating principles, credentials
- `/articles` — Article index
- `/articles/[slug]` — Individual article pages (generated statically)
- `/contact` — Contact form + direct details
- `/404` — Not-found page

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:4321`.

## Build

```bash
npm run build
npm run preview
```

The static output is written to `dist/`.

## Content

- Personal details (name, title, bio, credentials) live in
  `src/pages/index.astro`, `src/pages/about.astro`, and
  `src/components/Footer.astro`. Update these with real information
  before publishing.
- Articles are defined in `src/data/articles.js`. Add a new object to the
  array to publish a new article — a page is generated automatically at
  `/articles/<slug>`.
- The contact form in `src/pages/contact.astro` posts to a placeholder
  Formspree endpoint. Replace the `action` URL with your own Formspree
  form ID (or any form backend / Cloudflare Pages Function) before going
  live.
- Update `site` in `astro.config.mjs` and the sitemap URL in
  `public/robots.txt` to your real domain.

## Deploying to Cloudflare Pages

### Option A — Git integration (recommended)

1. Push this project to a GitHub or GitLab repository.
2. In the Cloudflare dashboard, go to **Workers & Pages → Create →
   Pages → Connect to Git** and select the repository.
3. Use these build settings:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy. Every push to your default branch redeploys automatically.

### Option B — Wrangler CLI

```bash
npm install -g wrangler
npm run build
wrangler pages deploy dist --project-name=executive-site
```

A `wrangler.toml` is included with the project name and output directory
pre-configured.

## Accessibility & performance notes

- Semantic landmarks (`header`, `nav`, `main`, `footer`) throughout.
- Visible focus states on all interactive elements.
- `prefers-reduced-motion` respected (smooth-scroll disabled).
- No client-side JavaScript is required for core content; the only
  interactive elements are a native `<details>` mobile menu and the
  contact form.
