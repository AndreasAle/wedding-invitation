/**
 * ─────────────────────────────────────────────────────────────
 *  CENTRAL WEDDING CONFIGURATION
 *  Edit everything about the invitation from this one file.
 * ─────────────────────────────────────────────────────────────
 */

export type Locale = 'en' | 'fr' | 'id'

export const weddingConfig = {
  /** Languages offered in the floating switcher (order matters). */
  locales: ['en', 'fr'] as Locale[],
  defaultLocale: 'en' as Locale,

  couple: {
    partnerA: 'Alex',
    partnerB: 'Diana',
  },

  /** ISO date-time of the ceremony — drives the countdown. */
  date: '2027-09-11T17:00:00',

  venue: {
    name: 'The Grand Ballroom at Rosewood Manor',
    address: '12 Rosewood Lane, Beverly Hills, CA 90210',
    mapsQuery: 'Rosewood Manor, 12 Rosewood Lane, Beverly Hills, CA 90210',
  },

  /** Wedding-day running order. */
  program: [
    { time: '4:00 PM', key: 'arrival' },
    { time: '5:00 PM', key: 'ceremony' },
    { time: '5:45 PM', key: 'cocktail' },
    { time: '7:00 PM', key: 'dinner' },
    { time: '9:00 PM', key: 'dance' },
    { time: '12:00 AM', key: 'farewell' },
  ],

  hotels: [
    { key: 'rosewood', url: 'https://www.google.com/search?q=Rosewood+Manor+Hotel' },
    { key: 'beverly', url: 'https://www.google.com/search?q=The+Beverly+Inn' },
  ],

  dressCode: {
    swatches: ['#D7502B', '#9CA37C', '#D9AE4E', '#D9AFA4'],
  },

  gifts: {
    accountLabel: 'Account',
    accountNumber: 'XX00 BANK 0000 0000 0000',
    registryUrl: 'https://www.zola.com',
  },

  gallery: [
    { src: 'img/pic1.jpg', key: 'g1' },
    { src: 'img/pic2.jpg', key: 'g2' },
    { src: 'img/pic3.jpg', key: 'g3' },
    { src: 'img/pic4.jpg', key: 'g4' },
  ],

  music: {
    /** Drop a licensed instrumental track at public/audio/ and point here. */
    src: 'audio/ambience.mp3',
    volume: 0.35,
  },

  rsvp: {
    /**
     * PRODUCTION: set this to your form endpoint (Formspree, Getform, your own
     * API...). While it is null the form runs in DEMO mode — nothing is sent or
     * stored anywhere, and the UI says so explicitly.
     */
    endpoint: null as string | null,
    deadline: '2027-07-01',
  },
} as const
