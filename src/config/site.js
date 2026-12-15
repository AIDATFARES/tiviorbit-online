/**
 * Tivi Orbit — central business configuration.
 *
 * Every claim the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * instead of guessing. Only enter facts that are true for Tivi Orbit.
 */

export const site = {
  name: 'Tivi Orbit',
  shortName: 'Tivi Orbit',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['TiviOrbit', 'Tivi Orbit IPTV', 'TiviOrbit IPTV', 'TiviOrbit TV', 'Tivi Orbit TV', 'tiviorbit.online'],
  /** Date of the last meaningful content update — used as the sitemap lastmod. */
  contentUpdated: '2026-12-15',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.tiviorbit.online',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'An IPTV provider with 50,000+ live channels and 200,000+ VOD titles, in 4K, on every screen at home.',
  description:
    'Tivi Orbit is an IPTV provider for the USA, Canada and Europe with 50,000+ live channels, 200,000+ VOD movies and series, an EPG, 1 to 3 screens and 24/7 WhatsApp support.',
  ogImage: '/og/tiviorbit-share.png',
  themeColor: '#161618',

  contact: {
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hi Tivi Orbit, could you tell me which IPTV plan would suit my home?',
  header: 'Hello Tivi Orbit, I have one question before ordering.',
  support: 'Hello Tivi Orbit, please help me with my setup.',
  help: (topic) => `Hi Tivi Orbit, I read "${topic}" in the help articles but it did not solve my problem.`,
  installation: (device) => `Hi Tivi Orbit, could you walk me through installing on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hi Tivi Orbit, I want the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What is the next step?`,
  planPrice: (planLabel, devices, price) =>
    `Hi Tivi Orbit, I want the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What is the next step?`,
  channels: 'Hi Tivi Orbit, are the channels I watch part of your line-up?',
  category: (name) => `Hi Tivi Orbit, what does your ${name} section include?`,
  freeTrial: 'Hello Tivi Orbit, please set me up with a free trial.',
  reseller: (credits, price) =>
    credits
      ? `Hi Tivi Orbit, I would like the ${credits}-credit reseller pack (${price}).`
      : 'Hi Tivi Orbit, how does your reseller program work?',
  resellerDemo: 'Hi Tivi Orbit, can I see the reseller panel before buying credits?',
  footer: 'Hi Tivi Orbit, I would like to ask the team something.',
};
