---
name: Clinical Excellence & Greek Tradition
colors:
  surface: '#f7f9ff'
  surface-dim: '#cedceb'
  surface-bright: '#f7f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#ecf4ff'
  surface-container: '#e2efff'
  surface-container-high: '#dceaf9'
  surface-container-highest: '#d6e4f3'
  on-surface: '#101d28'
  on-surface-variant: '#41484b'
  inverse-surface: '#25323d'
  inverse-on-surface: '#e7f2ff'
  outline: '#71787c'
  outline-variant: '#c1c7cc'
  surface-tint: '#376476'
  primary: '#003747'
  on-primary: '#ffffff'
  primary-container: '#1f4e5f'
  on-primary-container: '#92bed2'
  inverse-primary: '#a0cde1'
  secondary: '#984351'
  on-secondary: '#ffffff'
  secondary-container: '#fe95a3'
  on-secondary-container: '#782b39'
  tertiary: '#34322c'
  on-tertiary: '#ffffff'
  tertiary-container: '#4b4842'
  on-tertiary-container: '#bcb7ae'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#bce9fe'
  primary-fixed-dim: '#a0cde1'
  on-primary-fixed: '#001f29'
  on-primary-fixed-variant: '#1d4c5d'
  secondary-fixed: '#ffd9dc'
  secondary-fixed-dim: '#ffb2ba'
  on-secondary-fixed: '#400011'
  on-secondary-fixed-variant: '#7a2c3a'
  tertiary-fixed: '#e8e2d9'
  tertiary-fixed-dim: '#cbc6bd'
  on-tertiary-fixed: '#1d1b16'
  on-tertiary-fixed-variant: '#494640'
  background: '#f7f9ff'
  on-background: '#101d28'
  surface-variant: '#d6e4f3'
typography:
  headline-lg:
    fontFamily: Source Serif 4
    fontSize: 44px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Source Serif 4
    fontSize: 30px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Source Serif 4
    fontSize: 21px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Public Sans
    fontSize: 17px
    fontWeight: '400'
    lineHeight: '1.65'
  body-md:
    fontFamily: Public Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: '1.6'
  caption:
    fontFamily: Public Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  eyebrow:
    fontFamily: Public Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.12em
  headline-lg-mobile:
    fontFamily: Source Serif 4
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  max_width: 1120px
  columns: '12'
  gutter: 24px
  sidebar_width: 320px
  margin_mobile: 16px
  margin_desktop: 40px
---

## Brand & Style

The design system is built on a foundation of "Athenian Stoicism"—a philosophy of calm, factual precision, and professional restraint. Targeted at a discerning local patient base in Athens, the visual language avoids the clichéd tropes of modern healthcare (no stethoscopes or stock photography) in favor of an editorial, authoritative aesthetic that mirrors the gravity of cardiological health.

The style is **Modern Corporate** with a heavy focus on high-quality typography and architectural spacing. It prioritizes the Greek language, ensuring that the script feels native and respected rather than an afterthought. The interface evokes trust through order, clarity, and a specific "Signature Element": a minimalist ECG waveform used as a structural divider.

## Colors

The palette is anchored by **Deep Slate** for maximum legibility and a sense of permanence. The **Teal-Slate** (Action) is reserved for interactive elements and critical contact information, providing a calm but distinct signal for user movement. 

**Burgundy** (Accent) is used sparingly for semantic emphasis—links, specific ECG rules, and small eyebrows—to provide a sophisticated warmth without the alarmism associated with bright red. The **Warm Block** (#E9E3DA) creates "quiet zones" within the layout, used for non-urgent background information or secondary patient instructions.

## Typography

The system utilizes **Source Serif 4** for headlines to convey an authoritative, literary tone that performs exceptionally well with Greek glyphs. **Public Sans** provides a clean, institutional contrast for body text, ensuring high legibility for medical instructions and clinical data.

A strict hierarchy is maintained:
- **Headlines:** Always in Source Serif 4, using Deep Slate.
- **Body:** 17px base size to accommodate elderly patients and technical terminology comfortably.
- **Eyebrows:** Used above H2 or H3 titles in Burgundy to categorize content (e.g., "DIAGNOSTICS" or "PATIENT CARE").

## Layout & Spacing

The layout follows a **Fixed Grid** model with a maximum content width of 1120px. On desktop, the primary content occupies a fluid 12-column span, while a **320px sticky sidebar** is reserved for critical clinical information: operating hours, emergency contact, and location.

**Responsive Behavior:**
- **Desktop:** Sidebar is anchored to the right, allowing the main medical narrative to flow on the left.
- **Tablet:** The sidebar moves to a full-width block above the footer.
- **Mobile:** A fixed bottom action bar is introduced, containing only "Call Clinic" and "Location" buttons for immediate access.
- **Whitespace:** High margins (40px+) are used between sections to allow for "visual breathing room," reducing the cognitive load on patients.

## Elevation & Depth

This design system avoids high-contrast shadows. Depth is achieved through **low-contrast outlines** and tonal layering. 

- **Surfaces:** White containers are placed on the Cool Pale Grey background.
- **Borders:** A 1px hairline border in #5A6B75 (at 20% opacity) defines the edges of cards and the sidebar.
- **Shadows:** A single "Ambient" shadow level is used for interactive cards: `0 8px 24px rgba(22, 35, 46, 0.06)`.
- **Z-Index:** The sticky sidebar and the mobile bottom bar are the only elements with elevated z-index, using a backdrop blur of 10px if they overlap content.

## Shapes

The design uses a **Soft (4px)** corner radius across all UI elements, including buttons, cards, and input fields. This subtle rounding softens the clinical tone without appearing "bubbly" or informal. Large containers (like the Warm Block sections) should remain sharp-edged at the top and bottom to maintain the architectural feel of the grid.

## Components

### Buttons & Actions
- **Primary Action:** Solid #1F4E5F (Teal-Slate) with white Public Sans text. No icons unless for "Call" (phone icon).
- **Secondary Action:** Ghost style with 1px Burgundy border and Burgundy text.
- **Phone Bar (Mobile):** A full-width #1F4E5F bar anchored to the bottom.

### The ECG Rule (Signature Component)
Horizontal rules should not be plain lines. The ECG Rule is a 1.5px stroke in #7B2D3B. It remains flat for the majority of the width, with a single, medically accurate P-QRS-T complex rendered near the left third. This is used to separate major sections or as a decorative "eyebrow" underline.

### Cards & Inputs
- **Cards:** White background, 1px hairline border, 4px radius. Used for "Specializations" or "Doctor Profile."
- **Inputs:** Underlined style rather than boxed, using Deep Slate for the label and a subtle grey for the line, reflecting a "form-based" traditional medical record aesthetic.

### Prohibited Elements
- No floating action buttons (FABs).
- No saturated red heart icons.
- No illustrational/cartoonish graphics.
- All imagery must be abstract architectural shots of the clinic or high-resolution clinical equipment; avoid generic stock doctor-patient handshakes.