import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'head-spa-still-water',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@mizunoma.example',
  referencePrefix: 'MZ',
  sampleNotes: [
    'Rather not talk, please.',
    'First time. I will come straight from work.',
    'Long braids, I called about them on Tuesday.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Dana Whitlock', email: 'dana.whitlock@example.com', phone: '(213) 555-0112' },
    { name: 'Marcus Oyelaran', email: 'marcus.oyelaran@example.com', phone: '(323) 555-0128' },
    { name: 'Hana Fujimoto', email: 'hana.fujimoto@example.com', phone: '(213) 555-0133' },
    { name: 'Luis Arroyo', email: 'luis.arroyo@example.com', phone: '(310) 555-0156' },
    { name: 'Priya Venkat', email: 'priya.venkat@example.com', phone: '(213) 555-0171' },
    { name: 'Tess Lindqvist', email: 'tess.lindqvist@example.com', phone: '(818) 555-0104' },
    { name: 'Andre Baptiste', email: 'andre.baptiste@example.com', phone: '(323) 555-0189' },
    { name: 'Noor Haddad', email: 'noor.haddad@example.com', phone: '(213) 555-0162' },
    { name: 'Kelly Tran', email: 'kelly.tran@example.com', phone: '(626) 555-0117' },
    { name: 'Owen Mercer', email: 'owen.mercer@example.com', phone: '(310) 555-0195' },
  ],
};
