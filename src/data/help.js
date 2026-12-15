/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'Tivi Orbit Help: First Order, Logins & the EPG',
    metaDescription: 'Tivi Orbit help for new viewers of the best IPTV subscription: how to order, which login you get (Xtream, M3U or MAG) and how the EPG works.',
    intro: 'Everything for your first day with Tivi Orbit, from choosing a plan to the first channel on screen.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How ordering works',
        body: [
          'Pick your screens and months on the [pricing page](/pricing/) or fill in the [order form](/order/). Both open WhatsApp with your choice already written, so all that is left is pressing send.',
          'Someone from the team replies in the chat, confirms the price and the payment method, then activates your line. The website itself never handles money.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U link or MAG portal',
        body: [
          'Your access arrives in one of three shapes. **Xtream Codes** means a server address plus a username and password. An **M3U link** is a playlist address that most players accept. A **MAG portal** is a web address you type into a MAG box.',
          'Xtream Codes is usually the smoothest, because the app pulls the channel groups, the TV guide and the VOD library in one go. An M3U link is a handy fallback for desktop players such as VLC.',
        ],
      },
      {
        slug: 'epg-guide',
        title: 'What the EPG guide does',
        body: [
          'EPG stands for electronic programme guide, the grid that shows what is on now and next for every channel. It comes with Tivi Orbit and appears in each app able to read guide data.',
          'The guide can need a few minutes to fill after the first sign-in. If it stays empty, use the refresh option in the player settings or read the [empty guide fix](/support/troubleshooting/#empty-guide).',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'Tivi Orbit plays inside third-party player apps. The right one depends on your device, so the team names one that currently runs well on your model.',
          'Install it by following the [guide for your device](/installation/). The player may live on several devices; your plan sets how many can stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Type the login exactly as it was sent. It is case-sensitive and a space at the end causes an error. The first sync downloads the channel list and the guide, which can take a minute or two.',
          'When it is done, star the channels you watch most so they sit at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and a few channels you want to test. It opens WhatsApp with your answers ready.',
          'The team replies with a trial login. It costs nothing, and you only pick a plan if you like what you see. Our [plan guide](/blog/choose-iptv-plan/) lists what to look at.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Tivi Orbit Fixes: Buffering, Login Errors & Guides',
    metaDescription: 'Tivi Orbit troubleshooting for 50,000+ channels: fixes for buffering, a rejected login, a blank guide, one dead channel or a crashing app, with 24/7 help.',
    intro: 'Quick answers to the problems people report most. If none of them works, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels freeze or buffer',
        body: [
          'Restart the device and the router, then swap Wi-Fi for a network cable. Pause large downloads, game updates and other streams in the house.',
          'Also check you are inside your plan’s screen count: a phone or second TV left playing still takes a slot. The [buffering guide](/blog/fix-iptv-buffering/) walks through every check.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app rejects the login',
        body: [
          'Type the details again by hand. Watch for capital letters, the digit 0 against the letter O, and a missing “http://” or port number in the server address.',
          'If the error remains, send the [team](/contact/) a photo of the screen. We can check your line and send the details again.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide is empty',
        body: [
          'Guide data often arrives a few minutes after the first sign-in. Open the player settings, find “Refresh EPG” or “Update guide” and run it once.',
          'Some apps load the guide only with an Xtream Codes login. If you use an M3U link, ask whether another login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Only one channel fails',
        body: [
          'Open two or three other channels. If they play, the fault is with that one channel, so send us its exact name and group.',
          'If nothing plays, restart the app and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free up some storage. On a Firestick, a full stick is the usual cause.',
          'If it still closes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'Tivi Orbit Billing: Renewals, Extra Screens, Refunds',
    metaDescription: 'Tivi Orbit billing help for the best IPTV subscription: how to renew, add a screen or request a refund within 5 days. No auto-renewal and no stored cards.',
    intro: 'Renewals, extra screens, refunds and how to keep your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'A plan never renews by itself, since this website stores no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding another screen',
        body: [
          'Need one more screen? Send your current plan to the [team](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Requesting a refund',
        body: [
          'If a technical fault stops playback and support cannot fix it within 5 days of purchase, you can ask for your money back. The conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is meant for your own household. Do not post it online or hand it around: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
