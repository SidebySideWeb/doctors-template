import { z } from 'zod';

const phoneSchema = z.object({
  label: z.string(),
  number: z.string().regex(/^\d+$/),
  primary: z.boolean(),
});

const hoursSchema = z.object({
  days: z.array(z.number().int().min(0).max(6)).min(1),
  open: z.string(),
  close: z.string(),
  byAppointment: z.boolean(),
});

const timelineItemSchema = z.object({
  period: z.string(),
  title: z.string(),
  detail: z.string().optional(),
});

const practiceSchema = z.object({
  practiceName: z.string(),
  siteName: z.string(),
  brandMark: z.string(),
  doctor: z.object({
    fullName: z.string(),
    shortName: z.string(),
    credentials: z.string(),
    hospitalRole: z.string(),
    specialty: z.string(),
    bio: z.string(),
    bioLong: z.string(),
    quickFacts: z.array(z.string()),
    trainingPullout: z.string(),
    education: z.array(timelineItemSchema),
    career: z.array(timelineItemSchema),
    scientific: z.array(z.string()),
  }),
  home: z.object({
    eyebrow: z.string(),
    headline: z.string(),
    lead: z.string(),
    trustPoints: z.array(z.string()),
  }),
  contact: z.object({
    phones: z.array(phoneSchema).min(1),
    email: z.string().email(),
    address: z.object({
      street: z.string(),
      area: z.string(),
      postalCode: z.string(),
      landmark: z.string().optional(),
      geo: z.object({
        lat: z.number(),
        lng: z.number(),
      }),
    }),
  }),
  hours: z.array(hoursSchema).min(1),
  insurance: z.object({
    eopyy: z.boolean(),
    note: z.string(),
  }),
  emergency: z.object({
    text: z.string(),
    numbers: z.array(z.string()).min(1),
  }),
  affiliations: z.array(z.string()),
  nav: z.array(
    z.object({
      label: z.string(),
      href: z.string(),
    }),
  ),
  footerBlurb: z.string(),
});

/** Fictional seed practice — swap this object for a real client. */
const raw = {
  practiceName: 'Καρδιολογικό Ιατρείο Παπαδόπουλου',
  siteName: 'Παπαδόπουλος Καρδιολόγος',
  brandMark: 'ΠΑΠΑΔΟΠΟΥΛΟΣ',
  doctor: {
    fullName: 'Νικόλαος Γ. Παπαδόπουλος',
    shortName: 'Παπαδόπουλος',
    credentials: 'Καρδιολόγος, MD, PhD',
    hospitalRole: 'Επιμελητής, Καρδιολογική Κλινική, Γενικό Νοσοκομείο Αθηνών',
    specialty: 'Cardiology',
    bio: 'Ο κ. Παπαδόπουλος εξειδικεύεται στην κλινική καρδιολογία και την υπερηχοκαρδιογραφία. Παρέχει εξατομικευμένη φροντίδα με επίκεντρο τον ασθενή.',
    bioLong:
      'Ο Νικόλαος Παπαδόπουλος είναι καρδιολόγος με έμφαση στην κλινική καρδιολογία και τη διαγνωστική υπερηχοκαρδιογραφία. Στο ιατρείο του στο Χαλάνδρι συνδυάζει κλινική εκτίμηση και απεικονιστικό έλεγχο στην ίδια επίσκεψη, με στόχο σαφή διάγνωση και κατανοητή ενημέρωση του ασθενούς.',
    quickFacts: [
      'Ιατρείο από το 2016',
      'Εξειδίκευση υπερήχων',
      'Διδακτορικό: ΕΚΠΑ',
    ],
    trainingPullout:
      'Εκπαίδευση στην υπερηχοκαρδιογραφία σε πανεπιστημιακό τμήμα — έμφαση σε triplex καρδιάς και κλινική συσχέτιση ευρημάτων.',
    education: [
      {
        period: '2004 – 2010',
        title: 'Πτυχίο Ιατρικής',
        detail: 'Εθνικό και Καποδιστριακό Πανεπιστήμιο Αθηνών',
      },
      {
        period: '2011 – 2016',
        title: 'Ειδικότητα Καρδιολογίας',
        detail: 'Πανεπιστημιακή Κλινική',
      },
      {
        period: '2017',
        title: 'Διδακτορικό',
        detail: 'ΕΚΠΑ — Άριστα',
      },
    ],
    career: [
      {
        period: '2020 – Σήμερα',
        title: 'Επιμελητής Καρδιολογικής Κλινικής',
        detail: 'Γενικό Νοσοκομείο Αθηνών',
      },
      {
        period: '2016 – Σήμερα',
        title: 'Ιδιωτικό ιατρείο',
        detail: 'Χαλάνδρι',
      },
      {
        period: '2016 – 2020',
        title: 'Επιστημονικός συνεργάτης',
        detail: 'Καρδιολογικό τμήμα',
      },
    ],
    scientific: [
      'Συμμετοχή σε συνέδρια Ελληνικής Καρδιολογικής Εταιρείας',
      'Δημοσιεύσεις σε θέματα υπερηχοκαρδιογραφίας και πρόληψης',
      'Εκπαιδευτικές ομιλίες για ασθενείς και ιατρούς πρωτοβάθμιας φροντίδας',
    ],
  },
  home: {
    eyebrow: 'ΚΑΡΔΙΟΛΟΓΙΚΟ ΙΑΤΡΕΙΟ · ΧΑΛΑΝΔΡΙ',
    headline: 'Καρδιολογικός έλεγχος με διάγνωση την ίδια επίσκεψη',
    lead: 'Ηλεκτροκαρδιογράφημα, triplex καρδιάς και Holter ρυθμού στον ίδιο χώρο. Πιστοποιημένο ιατρείο ΕΟΠΥΥ.',
    trustPoints: [
      'Επιμελητής σε νοσοκομειακή καρδιολογική κλινική',
      'Διδάκτωρ Ιατρικής ΕΚΠΑ',
      'Εκπαίδευση στην υπερηχοκαρδιογραφία',
    ],
  },
  contact: {
    phones: [
      { label: 'Ιατρείο', number: '2106812345', primary: true },
      { label: 'Κινητό', number: '6971234567', primary: false },
    ],
    email: 'info@example.gr',
    address: {
      street: 'Λεωφόρος Πεντέλης 42',
      area: 'Χαλάνδρι',
      postalCode: '15234',
      landmark: 'πλησίον μετρό Δουκίσσης Πλακεντίας',
      geo: { lat: 38.0215, lng: 23.7982 },
    },
  },
  hours: [
    { days: [1, 2, 3, 4, 5], open: '09:00', close: '13:00', byAppointment: false },
    { days: [1, 3, 4], open: '16:30', close: '21:00', byAppointment: true },
  ],
  insurance: {
    eopyy: true,
    note: 'Πιστοποιημένος ΕΟΠΥΥ — ηλεκτρονική συνταγογράφηση',
  },
  emergency: {
    text: 'Αν έχετε έντονο πόνο στο στήθος, δύσπνοια ή λιποθυμία, μην περιμένετε ραντεβού.',
    numbers: ['166', '112'],
  },
  affiliations: ['ΕΟΠΥΥ', 'ΕΚΕ', 'ESC', 'HCS'],
  nav: [
    { label: 'Ο Ιατρός', href: '/iatros' },
    { label: 'Υπηρεσίες', href: '/ypiresies' },
    { label: 'Άρθρα', href: '/arthra' },
    { label: 'Το Ιατρείο', href: '/iatreio' },
    { label: 'Επικοινωνία', href: '/epikoinonia' },
  ],
  footerBlurb:
    'Σύγχρονη καρδιολογία με επίκεντρο τον άνθρωπο. Πλήρης διαγνωστικός έλεγχος και παρακολούθηση σε ένα φιλικό περιβάλλον.',
} as const;

export const practice = practiceSchema.parse(raw);

export type Practice = z.infer<typeof practiceSchema>;

const DAY_LABELS_EL = [
  'Κυριακή',
  'Δευτέρα',
  'Τρίτη',
  'Τετάρτη',
  'Πέμπτη',
  'Παρασκευή',
  'Σάββατο',
] as const;

export function dayLabel(day: number): string {
  return DAY_LABELS_EL[day] ?? '';
}

export function formatPhone(number: string): string {
  if (number.length === 10 && number.startsWith('2')) {
    return `${number.slice(0, 3)} ${number.slice(3)}`;
  }
  if (number.length === 10 && number.startsWith('69')) {
    return `${number.slice(0, 3)} ${number.slice(3)}`;
  }
  return number;
}

export function telHref(number: string): string {
  return `tel:+30${number}`;
}

export function primaryPhone() {
  return practice.contact.phones.find((p) => p.primary) ?? practice.contact.phones[0];
}

export function hoursForDay(day: number): { open: string; close: string; byAppointment: boolean }[] {
  return practice.hours
    .filter((h) => h.days.includes(day))
    .map(({ open, close, byAppointment }) => ({ open, close, byAppointment }));
}

export function formatHoursSlots(
  slots: { open: string; close: string; byAppointment: boolean }[],
): string {
  if (!slots.length) return 'Κλειστά';
  return slots.map((s) => `${s.open} – ${s.close}`).join(', ');
}

export function mapsSearchUrl(): string {
  const { street, area, postalCode, geo } = practice.contact.address;
  const q = encodeURIComponent(`${street}, ${postalCode} ${area}`);
  return `https://www.google.com/maps/search/?api=1&query=${geo.lat},${geo.lng}&query_place_id=&q=${q}`;
}

export function fullAddress(): string {
  const a = practice.contact.address;
  return `${a.street}, ${a.postalCode} ${a.area}`;
}

export const ARTICLE_CATEGORIES = {
  'paragontes-kindynou': 'Παράγοντες κινδύνου',
  symptomata: 'Συμπτώματα',
  pathiseis: 'Παθήσεις',
  therapeies: 'Θεραπείες',
} as const;

export type ArticleCategory = keyof typeof ARTICLE_CATEGORIES;
