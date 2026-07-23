# IMPLEMENTATION BRIEF — `doctor-template`

**Repo:** `C:\Users\dgero\Documents\ai-projects-new\doctor-template`
**Design source:** `/design/stitch/` (8 screens, `code.html` + `screen.png` each)

Paste this whole file into Cursor as the task brief, or save it at the repo root and
reference it with `@IMPLEMENTATION_BRIEF.md`.

---

# 🔒 LOCKED — READ FIRST, NEVER DEVIATE

**Two fonts. One palette. No exceptions anywhere in this repo.**

| | |
|---|---|
| **Display font** | `Source Serif 4 Variable` — h1, h2, h3, pull-quotes, stat figures. Nothing else. |
| **Body font** | `Source Sans 3 Variable` — every other character on the site. |
| **Palette** | The 9 tokens in `@theme` below. Nothing else. |

These two faces are one superfamily — same designer, harmonised metrics, and a Greek
alphabet that was drawn deliberately rather than interpolated from Latin. Using them
together is a single type system, not two fonts fighting.

Both are verified to carry a `greek` subset and both are variable (one file per family).

**If a design file, a screenshot, or your own judgement suggests any other font or any
other colour: it is wrong. Use these.** The Stitch export contains five font families
and three palettes — that is drift, not intent.

## The complete theme — copy this verbatim into `src/styles/global.css`

```css
@import "tailwindcss";

@theme {
  /* ---- COLOUR: these nine are the entire palette ---- */
  --color-page:      #F4F6F7;  /* page background — cool pale grey, not white  */
  --color-surface:   #FFFFFF;  /* cards, sticky sidebar, form panels           */
  --color-warm:      #E9E3DA;  /* full-bleed "quiet zone" section blocks       */
  --color-ink:       #16232E;  /* ALL text and headings                        */
  --color-muted:     #5A6B75;  /* captions, metadata, helper text              */
  --color-line:      #D6DDE1;  /* every border and rule in the project         */
  --color-action:    #1F4E5F;  /* primary buttons, mobile call bar             */
  --color-accent:    #7B2D3B;  /* links, ECG rule, eyebrows — NEVER large fills */
  --color-error:     #BA1A1A;  /* form validation text ONLY                    */

  /* hovers are derived, not new colours */
  --color-action-hover: #163D4B;
  --color-accent-hover: #632330;

  /* ---- TYPE: these two families are the entire type system ---- */
  --font-display: "Source Serif 4 Variable", Georgia, serif;
  --font-body:    "Source Sans 3 Variable", system-ui, sans-serif;

  --text-h1:      2.75rem;  --text-h1--line-height: 1.2;
  --text-h2:      1.875rem; --text-h2--line-height: 1.3;
  --text-h3:      1.3125rem;--text-h3--line-height: 1.4;
  --text-lead:    1.1875rem;--text-lead--line-height: 1.7;
  --text-base:    1.0625rem;--text-base--line-height: 1.65;
  --text-small:   0.9375rem;--text-small--line-height: 1.6;
  --text-caption: 0.875rem; --text-caption--line-height: 1.5;
  --text-eyebrow: 0.75rem;  --text-eyebrow--line-height: 1;

  --radius-DEFAULT: 4px;
  --shadow-ambient: 0 8px 24px rgb(22 35 46 / 0.06);
}

@layer base {
  html { font-family: var(--font-body); color: var(--color-ink);
         background: var(--color-page); }
  h1, h2, h3 { font-family: var(--font-display); }
}
```

Install exactly these two packages and nothing else font-related:

```bash
npm i @fontsource-variable/source-serif-4 @fontsource-variable/source-sans-3
```

```ts
// src/layouts/Base.astro — the only place fonts are imported
import '@fontsource-variable/source-serif-4/greek.css';
import '@fontsource-variable/source-serif-4/latin.css';
import '@fontsource-variable/source-sans-3/greek.css';
import '@fontsource-variable/source-sans-3/latin.css';
```

## Contrast is already verified — do not "improve" these values

Every pair passes WCAG AA for normal text. Measured, not estimated:

| Pair | Ratio | | Pair | Ratio |
|---|---|---|---|---|
| ink on page | 14.7 | | accent on page | 8.5 |
| ink on white | 16.0 | | accent on white | 9.2 |
| ink on warm | 12.5 | | accent on warm | 7.2 |
| muted on page | 5.1 | | white on action | 9.1 |
| muted on white | 5.5 | | white on footer | 16.0 |

## How to enforce it

1. **No hex codes outside `global.css`.** Every colour is `text-ink`, `bg-warm`,
   `border-line`, `text-accent`. If a component needs a colour that isn't a token, the
   answer is one of the nine — not a new value.
2. **No `<link>` to fonts.googleapis.com** anywhere. Fonts are self-hosted, imported once.
3. Add this to `package.json` and run it before every commit:

```json
"scripts": {
  "lint:tokens": "! grep -rEn \"#[0-9a-fA-F]{6}\" src --include=*.astro --include=*.ts && ! grep -rn \"fonts.googleapis\" src && echo \"tokens ok\""
}
```

If that script fails, a stray colour or font got in. Fix it rather than muting the check.

---

## 0. What this project is

A **reusable Astro template for Greek medical practices**, whose first instance is a
cardiology practice in Peristeri, Athens. Every practice-specific value — name, address,
phones, hours, services, articles — lives in data files. Swapping practices must never
require touching a component.

Build order: template architecture first, then seed it with the cardiology content.

---

## 1. ⚠️ CORRECTIONS TO THE STITCH EXPORT — apply before writing any component

The Stitch screens were generated independently and drifted. **Do not treat any single
`code.html` as the source of truth.** Use the PNGs for layout intent and this document
for every token. Specifically:

### 1.1 Public Sans must not be used — it has no Greek glyphs

Five screens (`article`, `contact`, `articles list`, `aitima rantebou`, `o iatros cv`)
load Public Sans as the body font. Google Fonts ships it in `latin`, `latin-ext`,
`menu`, and `vietnamese` only. **There is no `greek` subset.**

Every Greek character on those screens would silently fall back to a system sans. It
would look *almost* right in review and be wrong on every device — different metrics,
different colour, broken vertical rhythm. Delete every reference to Public Sans.

Verified Greek coverage for the families in the export: Source Serif 4 ✓, Source Sans 3 ✓,
Alegreya ✓, Commissioner ✓, Literata ✓, Inter ✓, **Public Sans ✗**.

**Rule for this repo: any font added later must be verified for a `greek` subset before
use.** Check `https://raw.githubusercontent.com/google/fonts/main/ofl/<family>/METADATA.pb`
for `subsets: "greek"`.

### 1.2 Three different palettes are present — use only §2

- `homepage/` and `homepage movile/` still carry Stitch's **default Material purple**
  (`#6750a4`, `#4f378a`, `#fdf7ff`, `#cfbcff`) in their Tailwind config. Boilerplate that
  was never replaced. Ignore entirely.
- `article/`, `articles list/`, `aitima rantebou/`, `o iatros cv/` use a blue-grey set
  (`#f7f9ff`, `#101d28`, `#003747`).
- `contact/` and `ipiresies/` use the intended palette (`#1f4e5f`, `#7b2d3b`, `#5a6b75`).

Both `DESIGN.md` files also contradict themselves: the prose describes teal-slate and
burgundy, the YAML front-matter lists `primary: #003747` and `secondary: #984351`.
**§2 below is canonical. Nothing else.**

### 1.3 Strip these from every screen

| Remove | Why | Replace with |
|---|---|---|
| `<script src="cdn.tailwindcss.com">` | Dev-only CDN build | Tailwind v4 via Vite plugin |
| Material Symbols Outlined font | ~100KB render-blocking for ~12 icons, and Material icons contradict the design direction | Inline SVG components |
| `gap-unit*4` | Not valid Tailwind — Stitch invented it | Real spacing scale |
| Duplicate `<link>` tags | Stitch emitted the icon font twice | — |
| Hardcoded hex in `class`/`style` | Unmaintainable | Theme tokens only |

### 1.4 Undefined utility classes

The markup uses `text-h1`, `font-h1`, `py-section-gap`, `max-w-container-max`,
`bg-warm-block`, `bg-footer-dark`. These are custom theme keys with no definitions in the
export — Tailwind silently drops them, which is why some PNGs and their HTML disagree.
Define every one in `@theme` (§3) or replace with standard utilities. **After the build,
grep the compiled CSS for each custom class name to confirm it emitted a rule.**

### 1.5 Screens Stitch did not produce — you are building these too

`/ypiresies/[slug]` (service detail), `/iatreio` (practice photos), `/privacy`,
`/thank-you`, `404`. Derive their layout from the closest existing screen.

---

## 2. Design tokens

**See the 🔒 LOCKED block at the top of this file.** That `@theme` is the complete and
only source of truth for colour and type. This section covers only what it doesn't.

Burgundy (`--color-accent`) is for semantic emphasis — links, eyebrows, the ECG rule, a
3px left border on callouts. **Never a large fill.** No bright red anywhere: this is
cardiology, and alarm-red reads as an emergency. Even the emergency banner uses burgundy.

Uppercase is permitted **only** for eyebrows. Never uppercase a heading, and never
`text-transform: uppercase` on Greek — it strips accents (see §7).

```
RESPONSIVE TYPE   h1 44 → 32 on mobile · h2 30 → 26 · everything else holds
                  body never below 17px — the audience is 45–75 with presbyopia
                  article measure max 68 characters

LAYOUT   max width 1120px · 12 col · 24px gutter · sidebar 320px
         page margin 16px mobile / 40px desktop
         section spacing 80px desktop / 56px mobile
         radius 4px everywhere — no pills, no fully-rounded cards
         borders 1px --color-line; one ambient shadow only, --shadow-ambient
```

**Signature element — the ECG rule.** Section dividers are not `<hr>`. A single inline SVG
component: 1.5px stroke in `--color-accent`, flat for most of its width, with one
anatomically plausible P-QRS-T complex at roughly the left third. Build it once as
`<EcgRule />` with a `width` prop and use it everywhere. It is the only decorative device
in the project — nothing else gets ornament.

---

## 3. Stack

- **Astro**, latest stable — run `npm view astro version` first; do not assume. If v6, note
  the `@astrojs/vercel` v10 adapter API change.
- **Tailwind CSS v4** via `@tailwindcss/vite`. Config is CSS-first in `@theme` — there is
  **no `tailwind.config.js`** in v4. Do not create one.
- **`@fontsource-variable/source-serif-4`** and **`@fontsource-variable/source-sans-3`**,
  self-hosted, `greek` + `latin` subsets only. Never link Google Fonts at runtime.
- **`@astrojs/sitemap`**, **`astro:assets`** for images.
- **No UI framework.** The booking form is the only stateful thing here; write it as a
  vanilla TS island. Adding React for one form is not worth the bundle.
- `output: 'static'`. Add `@astrojs/vercel` only when the form endpoint lands.
- TypeScript strict.

---

## 4. Architecture — the part that makes it a template

Everything practice-specific goes in `src/config/practice.ts`, typed and validated with
Zod. **No component may hardcode a name, phone, address, or hour.**

```ts
// src/config/practice.ts
export const practice = {
  doctor: {
    fullName: 'Αστρινός Ι. Βουμβουράκης',
    shortName: 'Βουμβουράκης',
    credentials: 'Καρδιολόγος, MD, PhD',
    hospitalRole: 'Αναπληρωτής Διευθυντής, Β΄ Καρδιολογική Κλινική, Νοσοκομείο ΕΡΡΙΚΟΣ ΝΤΥΝΑΝ',
    specialty: 'Cardiology',        // schema.org MedicalSpecialty
    photo: '~/assets/doctor.jpg',
  },
  contact: {
    phones: [
      { label: 'Ιατρείο', number: '2105770050', primary: true },
      { label: 'Κινητό',  number: '6973243950', primary: false },
    ],
    email: 'info@example.gr',        // TODO: replace the hotmail address at launch
    address: {
      street: 'Αγίου Ελευθερίου 16 & Ράλλη',
      area: 'Νέα Ζωή, Περιστέρι',
      postalCode: '12137',
      landmark: 'πλησίον πρώην ΙΚΑ Νέας Ζωής',
      geo: { lat: 38.0193683, lng: 23.6760438 },
    },
  },
  // ⚠ The live site contradicts itself on hours. CONFIRM WITH CLIENT BEFORE LAUNCH.
  hours: [
    { days: [1,2,3,4,5], open: '09:00', close: '13:00', byAppointment: false },
    { days: [1,3,4],     open: '16:30', close: '21:30', byAppointment: true  },
  ],
  insurance: { eopyy: true, note: 'Πιστοποιημένος ΕΟΠΥΥ — ηλεκτρονική συνταγογράφηση' },
  emergency: { text: 'Αν έχετε έντονο πόνο στο στήθος, δύσπνοια ή λιποθυμία, μην περιμένετε ραντεβού.', numbers: ['166', '112'] },
} as const;
```

Content collections in `src/content/`:

- **`articles`** — Markdown. Frontmatter: `title`, `slug`, `category` (enum: `paragontes-kindynou` | `symptomata` | `pathiseis` | `therapeies`), `excerpt`, `publishedAt`, `updatedAt`, `readingMinutes`, `relatedService?`, `sources?[]`, `redFlags?[]`.
- **`services`** — Markdown. Frontmatter: `title`, `slug`, `shortDescription`, `duration`, `preparation`, `resultTiming`, `eopyyCovered`, `order`, `icon`.

Route `/ypiresies/[slug]` and `/arthra/[slug]` from the collections. Nothing hardcoded.

**Seed with placeholder content, not the client's.** Ship the repo with a fictional
practice (`Καρδιολογικό Ιατρείο Παπαδόπουλου, Χαλάνδρι`, invented dates, lorem articles).
The real cardiology content goes in a separate branch or a private `content/` overlay —
his CV and articles are his, and this repo is going to be shown to other doctors.

---

## 5. File structure

```
src/
  components/
    EcgRule.astro           ← the signature divider
    Header.astro            Footer.astro
    MobileCallBar.astro     ← fixed bottom bar, mobile only
    PracticalCard.astro     ← sticky 320px sidebar
    HoursTable.astro        ← highlights today's row from practice.hours
    ServiceCard.astro       ArticleRow.astro
    AuthorCard.astro        ← byline block, used on every article
    EmergencyBanner.astro
    Callout.astro           ← warm-block and bordered variants
    icons/                  ← inline SVG, abstract diagnostic marks only
  layouts/
    Base.astro  Page.astro  Article.astro
  content/  config/  pages/  styles/global.css
```

`pages/`: `index`, `iatros`, `iatreio`, `epikoinonia`, `rantevou`, `privacy`, `404`,
`ypiresies/index` + `[slug]`, `arthra/index` + `[slug]`.

---

## 6. Build order and acceptance criteria

Work in this sequence. Do not start a step before the previous one passes.

**Step 1 — Foundation.** Astro + Tailwind v4 + fonts + `@theme` tokens + `EcgRule`,
`Header`, `Footer`, `MobileCallBar`, `PracticalCard`.
*Passes when:* a test page renders Greek in both custom fonts (confirm in DevTools →
Network that the `greek` subset files are actually requested), every §2 token resolves,
and `EcgRule` renders identically at 3 widths.

**Step 2 — Home** (`homepage/screen.png` + `homepage movile/screen.png`).
Hero 7/5 asymmetric · four service cards · doctor section on the warm block with the
dated timeline · hours + map · greyscale trust logos · footer.
*Passes when:* hours highlight the correct day from `practice.hours`, and the mobile call
bar overlays all content without covering the footer's last row.

**Step 3 — Services** hub + detail template (`ipiresies/`).
Detail page needs the "Με μια ματιά" stat strip, the operator-credential block with the
3px burgundy left border, and the sticky sidebar.

**Step 4 — Articles** index + detail (`articles list/`, `article/`).
Typographic list, no image placeholders — these articles have no images and never will.
Detail page: `AuthorCard` directly under the h1, 68ch measure, "Με μια ματιά" summary,
red-flag box on symptom articles, sources block, disclaimer, CTA band, related articles.
*Passes when:* an article at 390px width holds the measure without horizontal scroll and
the sticky ToC appears only where there are ≥3 h2s.

**Step 5 — Doctor** (`o iatros cv/`). Dated lists, the ΑΤΤΙΚΟΝ training pull-out card.

**Step 6 — Contact + booking** (`contact/`, `aitima rantebou/`).
Emergency banner first, above the h1, never dismissible. Three steps. Preferred-slot
selection capped at three with ordinal badges. Success state that does **not** imply a
confirmed booking — no confirmation number, no `.ics`, no "your appointment is set".
*Passes when:* the whole flow is keyboard-navigable, each step announces itself to a
screen reader, and no field accepts or stores health data.

**Step 7 — SEO, schema, polish.** Then `/iatreio`, `/privacy`, `404`.

---

## 7. Greek-language specifics

- `<html lang="el">` everywhere.
- Greek runs ~15–20% longer than English. Test every button, nav item and card title with
  the real strings — «Κλείστε ραντεβού» and «Υπερηχοκαρδιογράφημα (triplex καρδιάς)» are
  the ones that break layouts.
- **Never `text-transform: uppercase` on Greek body text.** It strips accents, which is
  typographically wrong and hurts screen readers. Eyebrows are set in uppercase source
  text without accents instead.
- Greek quotation marks are «…», not "…".
- Slugs stay in Latin transliteration (`/arthra/oidimata-kato-akron`), matching the
  existing URL pattern so redirects are 1:1.
- `hyphens: auto` with `lang="el"` for the article body measure.

---

## 8. SEO and structured data

- JSON-LD `Physician` + `MedicalClinic` on the home page: `openingHoursSpecification`
  generated from `practice.hours`, `geo`, `telephone`, `medicalSpecialty`.
- `Person` on `/iatros` with `alumniOf`, `award`, `worksFor` — **this replaces the
  downloadable `.ppt` CV**, which Google cannot read at all. Do not link a PowerPoint
  from a public medical site.
- `MedicalWebPage` + `author` on every article, pointing at the same `Person` entity.
  Medical content without a credentialed author gets demoted under Google's health
  content quality standards; the `AuthorCard` and this markup are the same argument told
  twice, to humans and to crawlers.
- Unique `<title>` and meta description per page from frontmatter. Canonicals. Sitemap.
- Preserve the old URL structure with 301s: `/nea/<slug>/` → `/arthra/<slug>/`,
  `/proionta/<slug>/` → `/ypiresies/<slug>/`, `/schetika-me-emas/` → `/iatros`.
  Build this map as a data file — losing 18 articles' existing rankings is the one
  irreversible mistake available in this migration.

---

## 9. Accessibility — non-negotiable for this audience

Primary users are 45–75 with presbyopia. Some are frightened.

- WCAG AA contrast minimum; verify `--muted` `#5A6B75` on `--page` `#F4F6F7` and fix if
  it fails at 14px.
- Visible focus ring on everything: 2px `--action`, 2px offset. Never `outline: none`.
- Tap targets ≥ 44×44px. Phone numbers are `<a href="tel:">` at ≥17px.
- Labels always visible above inputs — **never placeholder-only**.
- `prefers-reduced-motion`: the ECG draw-on animation, if you add one, is disabled.
- Zoom to 200% without horizontal scroll.

---

## 10. Performance and privacy budget

- Lighthouse ≥ 95 on all four, mobile, throttled.
- Zero render-blocking third-party requests. No font CDN, no icon font, no Tailwind CDN.
- **Maps do not load until consent.** Ship a static map image with a click-to-load
  overlay. Most Greek medical sites embed Google Maps and Analytics with no consent layer
  at all — not doing that is a selling point, and it keeps the site defensible under GDPR.
- The booking form must **not** collect health data. The comment field carries explicit
  instructions not to describe symptoms, and that instruction is visible, not a tooltip.
- No analytics in this build. If added later, self-hosted and cookieless.

---

## 11. Do not

- Do not copy `code.html` files wholesale — they are three palettes, five fonts, and
  invalid classes in a trench coat. Rebuild from the PNGs and this brief.
- Do not use `localStorage` or `sessionStorage`.
- Do not add a chat widget, a cookie banner mockup, a FAB, or a newsletter modal.
- Do not use stock photography of doctors, stethoscope imagery, or heart icons.
- Do not build a live-availability booking calendar. Request-only, confirmed by phone.
  A patient who books a slot and finds a locked door is worse off than one who never
  found the site.
- Do not commit the client's real content, CV, or photographs to this template repo.
