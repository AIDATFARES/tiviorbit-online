export const faqCategories = [
  {
    id: 'basics',
    title: 'About Tivi Orbit',
    items: [
      { q: 'What is Tivi Orbit?', a: 'Tivi Orbit is an IPTV service. Television arrives over your internet line instead of a dish or a cable box, and plays in a small player app on a Smart TV, streaming stick, phone or computer. One login opens 50,000+ live channels and 200,000+ VOD movies and series, and each device has its own [install guide](/installation/).' },
      { q: 'Is it Tivi Orbit, TiviOrbit or Tivi Orbit IPTV?', a: 'All three get typed. We write it Tivi Orbit, and anyone searching for TiviOrbit, Tivi Orbit IPTV or TiviOrbit TV ends up on this same website.' },
      { q: 'What does a plan include?', a: 'Every plan opens the full line-up: 50,000+ live channels, 200,000+ VOD titles, 4K and Full HD streams and an EPG guide. The only differences between plans are the length and the number of screens that can play together. The [channels page](/channels/) shows how it is organised.' },
      { q: 'Do I need a satellite dish, an aerial or a set-top box?', a: 'No. An internet connection, a [supported device](/devices/), a player app and the login we send you are all it takes.' },
      { q: 'Can I try it before I pay?', a: 'Yes. Send the [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture on your own TV and connection.' },
      { q: 'Which countries is it for?', a: 'Tivi Orbit is made for homes in the USA, Canada and Europe, although the channel list is gathered from around the world. Living elsewhere? [Ask first](/contact/) and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'What plan lengths are there?', a: 'You can take 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) lists every price and the monthly cost.' },
      { q: 'What counts as a screen?', a: 'A screen is a device that is streaming at that moment. The app can be installed on as many devices as you like; your plan decides how many play at once.' },
      { q: 'Is a 2-screen plan cheaper than buying two plans?', a: 'It is. Two screens cost 10% less than two single-screen plans of the same length.' },
      { q: 'Can I add a screen or extend my plan later?', a: 'Normally yes. [Write to us](/contact/) with your current plan and the team explains how to add a screen or lengthen the term.' },
      { q: 'Will my plan renew automatically?', a: 'No. This website keeps no card details and charges nothing by itself. You renew when you choose to, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can I use?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) has the full list.' },
      { q: 'Which player app should I choose?', a: 'It depends on your hardware. When you order, the team suggests a player that currently runs well on your model, and the [login types article](/support/getting-started/#login-types) explains what each type of app expects.' },
      { q: 'Can I watch while travelling?', a: 'Yes. Your login works on any internet connection, at home or abroad, as long as you stay within the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and signing in',
    items: [
      { q: 'How will I receive my login?', a: 'After the order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address inside your WhatsApp chat.' },
      { q: 'Is the installation difficult?', a: 'No. You install a player, type in the login and wait for the first load. Each [install guide](/installation/) takes only a few minutes, and the team can walk you through it live.' },
      { q: 'Does it include a TV guide?', a: 'Yes. The EPG is part of the service and shows in apps that support it, with what is on now and next. The [EPG help article](/support/getting-started/#epg-guide) explains how to turn it on.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and activates your line in WhatsApp. This website never takes money itself.' },
      { q: 'What if it does not work with my setup?', a: 'If a technical fault stops you watching and the team cannot fix it within 5 days of purchase, you can request a refund. The [refund policy](/refund-policy/) sets out the details.' },
    ],
  },
  {
    id: 'help',
    title: 'When something goes wrong',
    items: [
      { q: 'How fast must my internet be?', a: 'Plan on about 10 Mbps for each Full HD stream and 25 Mbps or more for each 4K stream. A network cable is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) goes through each check step by step.' },
      { q: 'A channel will not play. What should I do?', a: 'Try two other channels to see whether it is your connection, restart the app, then [send us the channel name](/contact/). More fixes are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'Any time of day or night. WhatsApp messages about setup, playback and your account are answered 24/7.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. You give no card details and pay nothing. Your test access comes through WhatsApp.' },
  { q: 'What should I look at during the trial?', a: 'Open a few live channels, read the TV guide and judge the picture on your own device and connection. Put the channels you care about in the form, and see our [guide to choosing a plan](/blog/choose-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial is over?', a: 'You are not charged. If you liked it, choose a [plan](/pricing/) and the team activates it.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Choose “MAG portal” in the form and send the MAC address printed under the box once the team replies.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'A credit pays for one month on one client connection. A 12-month single-screen line takes 12 credits, and a 3-month two-screen line takes 6.' },
  { q: 'Who decides what my clients pay?', a: 'You do. Charge whatever your market accepts, and use the [profit calculator](/reseller/#calculator) for a quick margin estimate.' },
  { q: 'How do I get the panel?', a: 'Choose a credit pack and send the request on WhatsApp. Once payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel first?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who supports my customers?', a: 'You are their first contact. Tivi Orbit supports you, the reseller, on WhatsApp around the clock, and your clients can follow the public [install guides](/installation/).' },
];
