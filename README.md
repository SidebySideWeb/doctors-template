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

## Design source

Stitch HTML/PNG exports live in `stitch_athens_cardiology_patient_portal/`.  
Canonical tokens and build order: `CURSOR_BRIEF.md`.
