import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'law-office-plain-english',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@okaforlindqvist.example',
  referencePrefix: 'OL',
  sampleNotes: [
    'I will be coming with my sister. She has the parking app, I do not.',
    'I would be more comfortable speaking Spanish if somebody at the office does.',
    'I use a cane, so a chair near the door would be kind.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Nadia Haddad', email: 'nadia.haddad@example.com', phone: '(206) 555-0103' },
    { name: 'Walter Pruitt', email: 'walter.pruitt@example.com', phone: '(206) 555-0109' },
    { name: 'Ines Carvalho', email: 'ines.c@example.com', phone: '(206) 555-0116' },
    { name: 'Theo Nakamura', email: 'theo.nakamura@example.com', phone: '(206) 555-0121' },
    { name: 'Grace Adeyemi', email: 'grace.a@example.com', phone: '(206) 555-0128' },
    { name: 'Owen Strand', email: 'owen.strand@example.com', phone: '(206) 555-0134' },
    { name: 'Maribel Santos', email: 'maribel.santos@example.com', phone: '(206) 555-0152' },
    { name: 'Colin Reyes', email: 'colin.reyes@example.com', phone: '(206) 555-0157' },
    { name: 'Judith Lang', email: 'judith.lang@example.com', phone: '(206) 555-0166' },
    { name: 'Farid Rahimi', email: 'farid.rahimi@example.com', phone: '(206) 555-0179' },
  ],
};
