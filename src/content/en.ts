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
      { id: 'audiences', label: 'Solutions' },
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

  // Mirrors the client's Arabic copy — see ar.ts.
  about: {
    heading: 'Who we are',
    body: [
      'Mesyad is a Saudi team offering the real-estate market marketing solutions matched to the nature of the property and what the market needs.',
      'We work with developers, property owners, investors and brokers, across visual marketing, real-estate marketing and brokerage, and property management.',
      'We look at a property from an angle beyond simply listing it: how it is presented, who it reaches, and the most fitting route to take it to market.',
      'At Mesyad we believe successful property marketing begins with understanding the property, then choosing the approach that befits it and serves its opportunity.',
    ],
  },

  // Mirrors the client's Arabic copy — see ar.ts.
  vision: {
    heading: 'Our approach',
    body: [
      'At Mesyad we begin by understanding the property and the market around it, then identify the opportunity and the audience best worth targeting, and build a way of presenting it that brings out its value and serves its goals.',
      'From there we take it to the right buyers, investors and brokers through our channels and our network, measuring results continuously so we sharpen our method and reach the strongest marketing impact we can.',
    ],
  },

  // Mirrors the client's Arabic copy — see ar.ts. Keep the same order.
  services: {
    heading: 'Our services',
    lead: 'Three services — and every detail underneath them handled.',
    cards: [
      {
        title: 'Visual marketing:',
        tags: [
          'Property photography',
          'Content production',
          'Brochures & profiles',
          'Virtual tours',
        ],
        cta: 'Request this service',
      },
      {
        title: 'Property marketing:',
        tags: [
          'Project marketing',
          'Unit & asset marketing',
          'Marketing strategy',
          'Campaign management',
          'Investor & buyer reach',
          'Brokerage & promotion',
        ],
        cta: 'Request this service',
      },
      {
        title: 'Property management:',
        tags: [
          'Property administration',
          'Rent collection',
          'Tenant relations',
          'Preventive maintenance',
          'Periodic reporting',
          'Operational & regulatory follow-up',
        ],
        cta: 'Request this service',
      },
    ],
  },

  // Mirrors the client's Arabic copy — see ar.ts. Keep the same order.
  audiences: {
    heading: 'Solutions for your need',
    lead: 'We work with different parties across the real-estate sector, and offer each of them what fits their need.',
    items: [
      {
        title: 'Developers',
        body: 'Marketing projects and units, building their presence, content production and visual marketing.',
      },
      {
        title: 'Property owners',
        body: 'Property management, and marketing properties and units offered for sale or lease.',
      },
      {
        title: 'Investors',
        body: 'Reaching the right property opportunities, and connecting the investor to available offers.',
      },
      {
        title: 'Brokers',
        body: 'Collaborating on marketing properties and projects, and exchanging opportunities and deals.',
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
