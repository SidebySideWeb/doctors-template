---
name: Athenian Cardiology Identity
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
  h1:
    fontFamily: Source Serif 4
    fontSize: 44px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h1-mobile:
    fontFamily: Source Serif 4
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  h2:
    fontFamily: Source Serif 4
    fontSize: 30px
    fontWeight: '600'
    lineHeight: '1.3'
  h3:
    fontFamily: Source Serif 4
    fontSize: 21px
    fontWeight: '500'
    lineHeight: '1.4'
  body:
    fontFamily: Source Sans 3
    fontSize: 17px
    fontWeight: '400'
    lineHeight: '1.65'
  body-bold:
    fontFamily: Source Sans 3
    fontSize: 17px
    fontWeight: '600'
    lineHeight: '1.65'
  caption:
    fontFamily: Source Sans 3
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: 0.01em
  eyebrow:
    fontFamily: Source Sans 3
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  xxl: 80px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
---

## Brand & Style
This design system is tailored for a prestigious private cardiology practice in Athens, blending Mediterranean warmth with clinical precision. The personality is authoritative yet empathetic, targeting a demographic that values expertise, discretion, and a human touch. 

The aesthetic follows a **Modern Corporate** direction with **Academic/Editorial** influences. It utilizes a sophisticated "Warm-Clinical" palette that moves away from sterile blues toward deep slates and rich burgundies. The presence of serif display type conveys a sense of history and trust, while the clean sans-serif body text ensures modern accessibility. Decorative elements are restrained, using thin hairlines and subtle Greek-influenced geometry to maintain a premium feel.

## Colors
The palette is anchored by **Deep Teal-Slate (#1F4E5F)** for primary actions, representing stability and calm. **Deep Burgundy (#7B2D3B)** serves as a diagnostic accent color, reserved for links, eyebrows, and the symbolic ECG waveform.

**Warm Block (#E9E3DA)** is used for secondary background sections to soften the clinical edge of the UI and provide a tactile, parchment-like quality to information-heavy areas. The neutral scale is biased toward cool slates rather than pure greys to maintain harmony with the primary teal.

## Typography
The typography system uses a pairing of **Source Serif 4** (as a high-quality substitute for Alegreya for Greek legibility) and **Source Sans 3** (substituting for Commissioner). 

- **Display levels** (H1-H3) should be set with tighter letter-spacing to emphasize the serif's rhythmic qualities. 
- **Eyebrow text** should always appear in Deep Burgundy (#7B2D3B) with generous letter spacing to act as a clear section signifier.
- **Line height** is set to a comfortable 1.65 for body text to ensure maximum readability for older patients or those reviewing complex medical information.

## Layout & Spacing
The layout utilizes a **12-column fixed grid** for desktop (max-width 1200px) and a **4-column fluid grid** for mobile. 

The spacing rhythm is based on a **4px baseline**, with standard vertical gaps between content blocks set at `xl` (40px). Section containers should use `xxl` (80px) padding to create a sense of breathability and "private clinic" luxury. Content is centered on the page with wide margins to focus the eye on critical medical data or contact options.

## Elevation & Depth
Depth is handled through a **Low-Contrast Outline** technique combined with soft ambient lighting. 
- **Surfaces:** All white cards (#FFFFFF) must feature a 1px hairline border in a slightly darker tint of the background (roughly #E1E8EB).
- **Shadows:** Use a single, soft ambient shadow: `0 8px 24px rgba(22, 35, 46, 0.06)`. This provides a subtle lift without appearing "app-like" or overly digital.
- **Warm Blocks:** Elements placed on the Warm Block (#E9E3DA) should not have shadows; instead, use the hairline border to define their boundaries.

## Shapes
The shape language is disciplined and professional. A uniform **4px corner radius** (Soft) is applied to all buttons, input fields, and cards. This slight rounding removes the harshness of sharp corners while maintaining a formal, structured appearance suitable for a medical institution.

## Components

### Buttons
- **Primary:** Background #1F4E5F, Text #FFFFFF. 4px radius. Subtle hover state: darken background by 5%.
- **Secondary:** Transparent background, 1px border #1F4E5F, Text #1F4E5F.

### Cards
- Always #FFFFFF background. 
- Must include the 1px hairline border and 6% opacity shadow.
- Internal padding should be `lg` (24px).

### Input Fields
- Background #FFFFFF, 1px border #5A6B75 (Muted). 
- Active state: border changes to #1F4E5F (Action) with no outer glow.

### Decorative Rule
- A horizontal hairline in #E1E8EB.
- Interrupted in the center or at the start by a single, flattened ECG waveform in #7B2D3B. The waveform should be minimal—just a P-wave, QRS complex, and T-wave—rendered as a 1.5pt vector line.

### Lists
- Medical lists use a Deep Burgundy (#7B2D3B) square bullet (2px x 2px) to align with the clinical precision of the brand.