import type { Dict } from './types';

/*
 * PLACEHOLDER COPY — mirrors `ar.ts` key for key. This is an English rendering
 * of the Arabic intent, not a literal translation; keep it that way when the
 * real copy lands.
 */
export const en: Dict = {
  meta: {
    title: 'Mesyad Real Estate | Property expertise built on trust',
    description:
      'Mesyad Real Estate — property management, marketing and real-estate investment across Saudi Arabia. Your assets managed transparently, reported clearly.',
  },

  brand: {
    name: 'Mesyad Real Estate',
    sub: 'مسياد العقارية',
    tagline: 'Property expertise built on trust',
  },

  nav: {
    links: [
      { id: 'about', label: 'About' },
      { id: 'services', label: 'Services' },
      { id: 'why', label: 'Why Mesyad' },
    ],
    cta: 'Contact us',
    switchTo: 'ع',
    switchLabel: 'Switch to Arabic',
  },

  hero: {
    eyebrow: 'Property management, marketing & investment',
    title: 'Mesyad Real Estate',
    subtitle: 'Property expertise built on trust — and assets managed down to the detail.',
    cta: 'Contact us',
    scroll: 'See our services',
  },

  about: {
    heading: 'Who we are',
    body: [
      'Mesyad Real Estate is a Saudi firm specialising in property management, marketing and real-estate investment. We work with owners and investors to turn a dormant asset into a producing one — through organised management and reporting that needs no interpretation.',
      'We build the relationship on transparency before numbers: contracts written in plain language, documented expenses, rent collected on time, and replies that do not keep you waiting. That is why clients stay past the first contract.',
    ],
  },

  vision: {
    heading: 'Our vision',
    body: [
      'To be the first name a Saudi property owner thinks of when they want a partner who will run their assets to the same standard they would themselves — held to a tighter discipline.',
      'We invest in systems and in people because property management is a profession of details: one late contract or deferred repair costs more than it appears. Our work follows the direction of the Saudi market and Vision 2030’s push to raise the quality and reliability of the sector.',
    ],
  },

  services: {
    heading: 'Our services',
    lead: 'Two core services — and every detail underneath them handled.',
    cards: [
      {
        title: 'Property management & operating contracts:',
        tags: [
          'Property management',
          'Rent collection',
          'Lease contracts',
          'Preventive maintenance',
          'Tenant relations',
          'Monthly reporting',
          'Handover & exit',
          'Insurance',
          'Regulatory compliance',
        ],
        cta: 'Request this service',
      },
      {
        title: 'Marketing & real-estate investment:',
        tags: [
          'Sales & acquisition',
          'Property marketing',
          'Brokerage',
          'Advisory',
          'Feasibility studies',
          'Valuation',
          'Land & masterplans',
          'Project marketing',
          'Portfolio management',
        ],
        cta: 'Request this service',
      },
    ],
  },

  why: {
    heading: 'Why Mesyad',
    lead: 'Three things a client feels from the first month:',
    items: [
      {
        title: 'Full transparency',
        body: 'One monthly report showing income, expenses and the status of every unit. No vague line items, no year-end surprises.',
      },
      {
        title: 'Deadlines that hold',
        body: 'Rent collected on schedule, maintenance closed within an agreed window, and renewals put in front of you well before a contract expires.',
      },
      {
        title: 'Local market depth',
        body: 'Pricing built on neighbourhood data rather than guesswork — which lifts occupancy and shortens vacancy.',
      },
    ],
  },

  contact: {
    heading: 'Contact us',
    lead: 'Leave your number and we will call you within one business day to talk through your property and the options open to you.',
    nameLabel: 'Name',
    namePlaceholder: 'Full name',
    phoneLabel: 'Mobile number',
    phonePlaceholder: '05X XXX XXXX',
    messageLabel: 'How can we help?',
    messagePlaceholder: 'Property type, location, and the service you need',
    submit: 'Send request',
    sending: 'Sending…',
    success: 'We have your request. We will be in touch shortly.',
    error: 'That did not send. Try again, or reach us on WhatsApp.',
    orReach: 'Or reach us directly',
    whatsapp: 'WhatsApp',
    call: 'Call',
    email: 'Email',
  },

  footer: {
    tagline: 'Property expertise built on trust',
    rights: 'All rights reserved',
    nav: 'Links',
    follow: 'Follow',
  },
};
