# doctor-template

Reusable **static Astro** template for Greek medical practices. No CMS.

## Stack

- Astro 7 (static output)
- Tailwind CSS v4 (`@theme` in `src/styles/global.css`)
- Self-hosted Source Serif 4 + Source Sans 3 (Greek + Latin)
- Content collections for articles & services
- Practice-specific data in `src/config/practice.ts`

## Develop

```bash
npm install
npm run dev
```

```bash
npm run build
npm run lint:tokens   # fails if hex colours or Google Fonts sneak into src/
```

## Search engines

This template is for showcase only. Crawling is blocked via:

- `public/robots.txt` (`Disallow: /`)
- `<meta name="robots" content="noindex, nofollow, …">` on every page
- `X-Robots-Tag` response header in `vercel.json`
- Sitemap generation is disabled

Remove those layers before launching a real client site.

## Design source

Stitch HTML/PNG exports live in `stitch_athens_cardiology_patient_portal/`.  
Canonical tokens and build order: `CURSOR_BRIEF.md`.
