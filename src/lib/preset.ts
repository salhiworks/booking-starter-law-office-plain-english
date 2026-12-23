import type { Preset } from '@profitstudio/booking-engine';

/**
 * This business's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows, and
 * the starter set the dashboard offers an owner who has no services yet. Prices are in cents.
 *
 * WHAT A BOOKING IS HERE: one consultation for one client with one lawyer
 */
export const sitePreset = {
  id: 'law-office',
  label: 'Law Office',
  terminology: { customer: 'client', customers: 'clients', booking: 'consultation', bookings: 'consultations' },
  previewBusiness: {
    name: 'Sample Business',
    currency: 'USD',
    locale: 'en-US',
    contact: { email: 'hello@example.com', phone: '(206) 555-0145', address: '100 Example Street' },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 1440,
    maxAdvanceDays: 60,
    autoConfirm: false,
    requirePhone: true,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  workingHours: [
    { weekday: 1, start: '09:00', end: '17:30' },
    { weekday: 2, start: '09:00', end: '17:30' },
    { weekday: 3, start: '09:00', end: '17:30' },
    { weekday: 4, start: '09:00', end: '17:30' },
    { weekday: 5, start: '09:00', end: '15:00' },
    { weekday: 6, start: '10:00', end: '13:00' },
  ],
  services: [
    {
      name: 'First Consultation',
      description: 'We listen, ask questions and tell you what we would do next. Good for: anything new, or not knowing where to start',
      durationMinutes: 30,
      bufferAfterMinutes: 15,
      priceCents: 9000,
      priceFrom: false,
    },
    {
      name: 'Contract Read-Through',
      description: 'We go through it with you, line by line, and mark what to ask about before you sign. Good for: a contract somebody has handed you',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 28000,
      priceFrom: false,
    },
    {
      name: 'Lease Review',
      description: 'Rent, repairs, the deposit and how each side gets out, clause by clause. Good for: tenants and landlords, home or shop',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 28000,
      priceFrom: false,
    },
    {
      name: 'Wills & Estates Meeting',
      description: 'Who gets what, who looks after it, and what has to be written down. Good for: a first will, or one from another life',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 24000,
      priceFrom: false,
    },
    {
      name: 'Business Set-up Meeting',
      description: 'What kind of company, who owns what, and what to agree while you still like each other. Good for: two or more people starting something',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 26000,
      priceFrom: false,
    },
    {
      name: 'Short Follow-up Call',
      description: 'One or two questions that came up afterwards. We ring you. Good for: people who have already sat down with us',
      durationMinutes: 20,
      bufferAfterMinutes: 10,
      priceCents: 6000,
      priceFrom: false,
    },
  ],
} satisfies Preset;
