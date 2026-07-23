/**
 * Legacy URL map for migrations (also mirrored in vercel.json).
 * /nea/<slug>/ → /arthra/<slug>/
 * /proionta/<slug>/ → /ypiresies/<slug>/
 * /schetika-me-emas/ → /iatros
 */
export const legacyRedirects = [
  { from: '/nea/:slug', to: '/arthra/:slug' },
  { from: '/proionta/:slug', to: '/ypiresies/:slug' },
  { from: '/schetika-me-emas', to: '/iatros' },
] as const;
