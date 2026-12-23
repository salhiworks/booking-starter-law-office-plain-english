/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no staff or room choice, no classes).
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'the office',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'the office',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'the office',
  /** Finishes "Times shown in Pacific Time, …". */
  zone: 'the office’s local time',
  /** One booking, singular and plural, and with its article. */
  booking: 'consultation',
  bookings: 'consultations',
  aBooking: 'a consultation',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Consultation', title: 'Choose a consultation' },
    time: { label: 'Day and hour', title: 'Choose a day and an hour' },
    details: { label: 'Your details', title: 'Your details' },
  },

  /** The booking summary. */
  lengthLabel: 'Length',
  priceLabel: 'Fee',
  /** Said under a price that is not free. */
  payNote: 'Paid to the office, not online',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting fee, agreed with you before anything begins',
  freeNote: 'No charge',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers). */
  nameHint: '',
  phoneHint: 'For the follow-up call, or if the time has to change.',
  notesLabel: 'Anything practical',
  notesHint: 'The way in, parking, the language you’d like to speak. Please leave out what it’s about: tell us that in the room.',

  /** Buttons. */
  confirmButton: 'Confirm my consultation',
  requestButton: 'Send my request',
  againButton: 'Book another consultation',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while we check the calendar and that we don’t act for the other side',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the office',
} as const;

/**
 * What to know or bring, shown once the booking is made — by the service's name. Practical only: never a
 * promised result. Return '' for nothing.
 */
export function afterBooking(serviceName: string, pending: boolean): string {
  const bring = /follow.?up|call/i.test(serviceName) ? 'We’ll ring the number you gave us.' : 'Bring the document, any letters about it, photo ID and your questions.';
  const status = pending ? 'Until it’s confirmed, this is a request, not a fixed time. ' : '';
  return `${status}${bring} Booking a meeting doesn’t make us your lawyers yet: that takes an agreement signed by both of us.`;
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. An owner who renames services sees them move; anything unmatched is listed last.
 * One group (or an empty list) shows no group titles.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [
  { id: 'new', label: 'If we haven’t met', test: /first|intro/i },
  { id: 'read', label: 'If there’s something to read', test: /contract|lease|agreement|review|read/i },
  { id: 'set-up', label: 'If there’s something to set up', test: /will|estate|trust|business|company|set.?up/i },
  { id: 'again', label: 'If we’ve already met', test: /follow.?up|call back/i },
];
export const OTHER_GROUP = 'Anything else';

/** How the booking sheet is laid out from 900 px: a side panel, the whole screen, a centred card, or split with a brand pane. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'card',
  picker: 'ledger',
};
