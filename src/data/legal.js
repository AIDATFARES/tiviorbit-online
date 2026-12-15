import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that reflect how this website really works (no
 * customer accounts, no tracking cookies, no payments on the site; forms only
 * prepare a WhatsApp message). Bracketed placeholders mark details the
 * operator still has to supply. Have them reviewed, ideally by a lawyer;
 * while `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-15';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“Tivi Orbit”, “we”, “us”)` : 'Tivi Orbit (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'Tivi Orbit Terms of Service: Orders, Screens, Fair Use',
    metaDescription: 'Tivi Orbit terms of service for its IPTV subscription: how orders are confirmed, the screens each plan allows, household use, refunds, availability and support.',
    description: 'The rules that apply when you browse this website or hold a Tivi Orbit subscription.',
    sections: [
      { h: '1. Who these terms cover', p: [`These terms apply to every visitor of ${domain} and to each subscription supplied by ${operator}. By placing an order you agree to them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the service is', p: ['Tivi Orbit gives you access to an internet television service. After your order is confirmed we send a login, which you enter into a compatible player app made by someone else. We do not make, sell or control those apps.', 'The channel and VOD line-up changes over time. If one channel matters to you, ask [the team](/contact/) before you pay, or request a [free trial](/free-trial/).'] },
      { h: '3. Orders and payment', p: ['You order by messaging us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. The website itself accepts no payments.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'When you order, the team lists the payment options in the chat.'] },
      { h: '4. Screens and household use', p: ['Every plan allows a fixed number of screens to play at once. You can install the player on additional devices, but only that many may stream together.', 'The login is for your own household. Sharing it outside your home, reselling it or posting it online is not allowed, and such lines can be suspended. Resale is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['You agree not to use the service for unlawful purposes, not to disrupt it, not to record or redistribute streams and not to bypass its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests follow our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service running well, but results also depend on your internet line, your device and third-party apps that we do not control. We cannot promise uninterrupted service.'] },
      { h: '8. Copyright', p: ['We respect the rights of content owners. Our [DMCA & Copyright Policy](/dmca/) explains how to report a concern.'] },
      { h: '9. Liability', p: ['As far as the law allows, Tivi Orbit is not responsible for indirect or consequential loss caused by using the service. Nothing here removes the statutory rights you have as a consumer.'] },
      { h: '10. Changes to these terms', p: ['We may update these terms from time to time. The date at the top of the page shows the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`For questions about these terms, reach us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'Tivi Orbit Privacy Policy: No Accounts, No Trackers',
    metaDescription: 'Tivi Orbit privacy policy: no customer accounts or tracking cookies, forms that only open WhatsApp, the small amount of subscription data kept and your rights.',
    description: 'What this website and the Tivi Orbit team collect, why, and what you can do about it.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy explains how ${operator} handles personal data when you visit ${domain} or contact us. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website collects', p: ['The website has no customer accounts and does not store what you type into forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms work inside your browser and open WhatsApp with a drafted message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data, such as IP address, browser type and the pages requested, in order to deliver the site securely.'] },
      { h: '3. Cookies and local storage', p: ['We set no advertising or analytics cookies. The site keeps one session flag in your browser so the WhatsApp tip stays closed once you dismiss it. If that changes, we will update this policy and ask for consent where the law requires it.'] },
      { h: '4. WhatsApp chats', p: ['When you write to us on WhatsApp, we can see your number, profile name and messages. We use them to answer you, process your order and provide support. WhatsApp is operated by WhatsApp LLC / Meta, and its own privacy policy covers how messages are handled.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan with its start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. How long we keep data', p: ['Subscription and support records are kept for as long as they are needed to provide the service and meet legal obligations, and are then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. We share it only with providers that help run the service, or when the law requires it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you additional rights.`] },
      { h: '9. Changes', p: ['We may revise this policy. The “last updated” date above shows the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'Tivi Orbit Refund Policy: 5 Days to Report a Fault',
    metaDescription: 'Tivi Orbit refund policy: tell us about a technical fault within 5 days of purchase and, if support cannot fix it, request a refund. Full conditions and steps.',
    description: 'When a Tivi Orbit subscription can be refunded and how to ask.',
    sections: [
      { h: '1. Check first, buy second', p: ['Read the [install guide](/installation/) for your device and ask the team about compatibility or specific channels before you pay. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If we cannot repair it in that time, you may ask for a refund.` : 'The team confirms the refund period in writing when you order.', 'To request a refund, write to us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot resolve. They normally do not apply if the cause is an internet line below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try to fix it', p: ['Most problems, such as [login errors](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/fix-iptv-buffering/), are solved quickly. Please give the team a chance before a refund is processed.'] },
      { h: '5. How refunds are paid', p: ['Approved refunds go back through the original payment method where possible. The time it takes depends on that method.'] },
      { h: '6. Your statutory rights', p: ['Nothing in this policy limits the rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'Tivi Orbit DMCA & Copyright Policy: How to Report',
    metaDescription: 'Tivi Orbit DMCA and copyright policy: how rights holders send a notice, what it must contain, how counter-notices work and how repeat infringement is handled.',
    description: 'How rights holders can raise a copyright concern with Tivi Orbit, and how counter-notices are handled.',
    sections: [
      { h: '1. Our approach', p: ['Tivi Orbit respects the rights of content owners and expects its customers to do the same. We review every copyright notice and act on valid ones, which may mean removing or disabling access to the material concerned.'] },
      { h: '2. How to send a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should contain:`], list: ['The physical or electronic signature of the rights holder, or of a person authorised to act for them', 'A description of the copyrighted work you believe has been infringed', 'The material or channel in question, described clearly enough for us to find it', 'Your full name, postal address, phone number and email address', 'A statement that you believe in good faith that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you are authorised to act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you think material was removed by mistake, you can send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringement', p: ['We may suspend or end the subscription of anyone who infringes copyright more than once.'] },
      { h: '5. Trademarks', p: ['Names of devices, apps and channels on this website belong to their owners and appear only to describe [compatibility](/devices/). Their use does not imply endorsement.'] },
    ],
  },
};
