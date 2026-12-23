import type { Preset } from '@profitstudio/booking-engine';

/**
 * This business's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows, and
 * the starter set the dashboard offers an owner who has no services yet. Prices are in cents.
 *
 * WHAT A BOOKING IS HERE: one ritual for one guest at one basin. The Quiet Pair is still one booking: two people,
 * one after the other, in the same two hours.
 */
export const sitePreset = {
  id: 'head-spa',
  label: 'Japanese Head Spa',
  terminology: { customer: 'guest', customers: 'guests', booking: 'visit', bookings: 'visits' },
  previewBusiness: {
    name: 'Sample Business',
    currency: 'USD',
    locale: 'en-US',
    contact: { email: 'hello@example.com', phone: '(213) 555-0184', address: '100 Example Street' },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 180,
    maxAdvanceDays: 60,
    autoConfirm: true,
    requirePhone: false,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  // Closed on Mondays.
  workingHours: [
    { weekday: 2, start: '11:00', end: '20:00' },
    { weekday: 3, start: '11:00', end: '20:00' },
    { weekday: 4, start: '11:00', end: '20:00' },
    { weekday: 5, start: '11:00', end: '20:00' },
    { weekday: 6, start: '10:00', end: '20:00' },
    { weekday: 7, start: '10:00', end: '18:00' },
  ],
  services: [
    {
      name: 'The Short Water',
      description: 'One long wash, and quiet. The comb, the water, a dry cloth. Good for: a lunch break, or a first try',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 9500,
      priceFrom: false,
    },
    {
      name: 'The Still Hour',
      description: 'The hour on this page: comb, water, temples, tea. Good for: anyone who has not sat still this month',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 13500,
      priceFrom: false,
    },
    {
      name: 'The Long Evening',
      description: 'The same hour, slower, with the neck and shoulders and a second time under the water. Good for: the end of a long week',
      durationMinutes: 90,
      bufferAfterMinutes: 30,
      priceCents: 19500,
      priceFrom: false,
    },
    {
      name: 'Scalp Check & Cleanse',
      description: 'We look under the lamp, tell you in plain words what we see, then wash to suit it. Good for: hair that feels heavy again by evening',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 9000,
      priceFrom: false,
    },
    {
      name: 'Dry Hands & Head Massage',
      description: 'No water at all. Hands, head and neck, and your hair stays as it was. Good for: going back to work afterwards',
      durationMinutes: 30,
      bufferAfterMinutes: 15,
      priceCents: 6500,
      priceFrom: false,
    },
    {
      name: 'The Quiet Pair',
      description: 'Two people, one after the other. One lies back while the other has tea. Good for: two friends who can sit in silence',
      durationMinutes: 120,
      bufferAfterMinutes: 30,
      priceCents: 26000,
      priceFrom: false,
    },
  ],
} satisfies Preset;
