/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no staff or room choice, no classes).
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'the spa',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'the spa',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'us',
  /** Finishes "Times shown in Pacific Time, …". */
  zone: 'the time in Los Angeles',
  /** One booking, singular and plural, and with its article. */
  booking: 'visit',
  bookings: 'visits',
  aBooking: 'a visit',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Ritual', title: 'Choose your ritual' },
    time: { label: 'Day and time', title: 'When would you like to lie down?' },
    details: { label: 'Your name', title: 'Who are we expecting?' },
  },

  /** The booking summary. */
  lengthLabel: 'Length',
  priceLabel: 'Price',
  /** Said under a price that is not free. */
  payNote: 'Paid at the spa, not online.',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting price, agreed with you before the water runs',
  freeNote: 'No charge',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers). */
  nameHint: 'We say it once at the door, then we stop talking.',
  phoneHint: 'Only used if we need to reach you about this visit.',
  notesLabel: 'Anything we should know?',
  notesHint: 'Braids, extensions, or that you would rather not have your eyes covered. Please leave out health and card details.',

  /** Buttons. */
  confirmButton: 'Confirm my visit',
  requestButton: 'Send my request',
  againButton: 'Book another visit',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while we look at the day',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the owner',
} as const;

/**
 * What to know or bring, shown once the booking is made — by the service's name. Practical only: never a
 * promised result. Return '' for nothing.
 */
export function afterBooking(serviceName: string, pending: boolean): string {
  if (pending) return 'Until it’s confirmed, this is a request, not a confirmed time.';
  if (/pair/i.test(serviceName)) return 'Come together, five minutes early. One of you lies back first, the other has tea. Come with your hair as it is.';
  if (/dry/i.test(serviceName)) return 'Come five minutes early, through the blue curtain. Take out hairpins and earrings before you lie down.';
  return 'Come five minutes early, through the blue curtain, with your hair as it is. Take out hairpins and earrings before you lie down.';
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. An owner who renames services sees them move; anything unmatched is listed last.
 * One group (or an empty list) shows no group titles.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [];
export const OTHER_GROUP = 'More';

/** How the booking sheet is laid out from 900 px: a side panel, the whole screen, a centred card, or split with a brand pane. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'split',
  picker: 'ledger',
};
