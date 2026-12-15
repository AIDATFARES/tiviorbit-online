import { devices } from './devices';

/**
 * Install guides, one per supported device.
 * The steps stay app-neutral: the Tivi Orbit team tells each customer which login
 * type applies (Xtream Codes, M3U playlist or MAG portal) and which player
 * currently runs best on their hardware.
 */

const loginStep = {
  title: 'Enter your Tivi Orbit login',
  body: 'Use the [login type](/support/getting-started/#login-types) from your WhatsApp chat: Xtream Codes (server address, username and password) or an M3U link. Type each value by hand. Logins are case-sensitive, and one extra space after the password is the most common reason for a “login failed” message.',
};

const firstLoadStep = {
  title: 'Let the first load finish, then add favourites',
  body: 'The first time you sign in, the app downloads the channel list and the TV guide, which may take a minute or two. After that, open a group, start a channel and star the ones you expect to watch most.',
};

const sharedRequirements = [
  'An active Tivi Orbit plan or free trial, with the login sent to you on WhatsApp',
  'A steady internet connection (on a TV, a network cable is better than Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The app says my login is wrong',
    a: 'Type the details instead of pasting them. Look for capital letters, a zero entered as the letter O, and a server address that starts with “http://” and includes its port. Still stuck? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or stutter',
    a: 'Restart the device and the router, use a cable if you can and pause big downloads on the same network. Check that you are inside the screen count of [your plan](/pricing/). The [buffering guide](/blog/fix-iptv-buffering/) covers every step.',
  },
  {
    q: 'The TV guide is blank',
    a: 'Guide data can take a few minutes to arrive after the first sign-in. If it stays empty, look for “Refresh EPG” or “Update guide” in the app settings, or read the [troubleshooting page](/support/troubleshooting/#empty-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick can turn almost any TV with an HDMI port into a Tivi Orbit screen. You download one player from the Amazon Appstore, enter your [login](/support/getting-started/#login-types) once, and the channel list is there each time the TV switches on.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV signed in to an Amazon account'],
    steps: [
      { title: 'Choose Find, then Search', body: 'On the Fire TV home screen, move to Find and select Search. You can also hold the microphone button on the remote and say the name of the player.' },
      { title: 'Download the player', body: 'Open the app page, press Get or Download and wait until the button changes to Open. Unsure which player to pick? [Ask us](/contact/) before you install anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or closes by itself', a: 'Open Settings → Applications → Manage Installed Applications, select the player, then Clear cache and Force stop. Restart the stick under Settings → My Fire TV → Restart. A nearly full stick is the usual cause, so delete apps you never use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield install players directly from Google Play. Once you sign in, Tivi Orbit feels like a built-in TV app, and the same login also runs on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Open Google Play', body: 'On Google TV, go to the Apps tab and choose Search for apps. On older Android TV models, start the Google Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player our team recommended (see [getting started](/support/getting-started/#choosing-a-player)), press Install and then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app freezes on its first screen', a: 'Go to Settings → Apps, choose the player and clear its cache and data. Restart through Settings → System → Restart, then sign in once more.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs use Tizen and their store carries several IPTV players. Some let you type the Tivi Orbit login on the TV; others show a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow nearly the same path.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Go to Apps in Smart Hub', body: 'Press Home on the remote, open Apps and use the magnifier to look for the player our team recommended.' },
      { title: 'Install and open', body: 'Select Install, then Open. If the app shows a device ID or MAC address rather than a login form, write it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, visit the player’s website on a phone or computer, enter the code and add your Tivi Orbit M3U link or Xtream details. Other apps take the login directly on the TV. You can also send the code to the [Tivi Orbit team](/contact/) and we will go through it together.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'I cannot find the player in the store', a: 'Store catalogues differ by country and model year. Ask us for another app that runs on your set, or use a [Firestick](/installation/firestick/) in an HDMI port as a quick workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs run webOS and get apps from the LG Content Store. Install a player there and Tivi Orbit plays on the TV without an extra box. The steps are close to those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which some models call Apps.' },
      { title: 'Install the player', body: 'Search for the player we named, choose Install and launch it from the home bar once it is ready.' },
      { title: 'Register the TV or sign in', body: 'If the app displays a MAC address or device key, register it on the player’s website together with your Tivi Orbit playlist. Otherwise type the login straight into the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Fast sport looks jerky', a: 'Switch off TruMotion (motion smoothing) in the picture settings and use a network cable if possible. The [buffering guide](/blog/fix-iptv-buffering/) explains why a wired link is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, Tivi Orbit plays inside an App Store player controlled with the Siri Remote, a neat living-room setup. Other devices are covered in the [install hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current tvOS version'],
    steps: [
      { title: 'Open the App Store', body: 'Start the App Store from the home screen and choose Search.' },
      { title: 'Download the player', body: 'Find the player we suggested, select Get and open it when the download is done.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not launch after a tvOS update', a: 'Hold the TV button and choose Restart, or go to Settings → System → Restart. If that does not help, delete and reinstall the app, and [tell us](/contact/) if it repeats.' },
    ],
  },
  mag: {
    intro:
      'A MAG box needs no app. It loads Tivi Orbit from a portal that identifies the box by its MAC address. We link the box to your plan and send a [portal address](/support/getting-started/#login-types) to type into the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the label under the box (it normally starts with 00:1A:79)'],
    steps: [
      { title: 'Send the MAC address', body: 'Message the MAC address from the label to Tivi Orbit [on WhatsApp](/contact/). We attach it to your plan and reply with your portal URL.' },
      { title: 'Go to the portal settings', body: 'On the box, open Settings → System settings → Servers → Portals.' },
      { title: 'Enter the portal', body: 'Name Portal 1 “Tivi Orbit”, type the portal URL exactly as we sent it and press OK to save.' },
      { title: 'Restart the box', body: 'Choose Restart portal, or unplug the box for ten seconds. The Tivi Orbit channel list loads while it starts.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” appears at start-up', a: 'Compare the MAC address you sent with the label character by character, check the portal URL for typos and restart. The [login types article](/support/getting-started/#login-types) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, Tivi Orbit travels with you on iPhone and iPad, from the kitchen to the garden to a hotel abroad. At home it works well alongside [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS version'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we named and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Centre and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Go to Settings → Mobile Data (Cellular) and allow the player to use data. Live TV uses a lot of it, and the [buffering guide](/blog/fix-iptv-buffering/) has tips for using less.' },
    ],
  },
  android: {
    intro: 'Google Play has plenty of IPTV players for Android phones and tablets, so Tivi Orbit can go wherever you have a [steady connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Install a player', body: 'Open Google Play, search for the player we named and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel is playing to send it to the TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen turns off', a: 'Under Settings → Apps → your player → Battery, allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC you can use a dedicated IPTV player from the Microsoft Store or load the playlist into a media player such as VLC. The [Mac guide](/installation/mac/) follows almost the same steps.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Pick a player', body: 'Install the IPTV player we named from the Microsoft Store, or download VLC from the official VLC website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, choose Media → Open Network Stream, paste your [M3U link](/support/getting-started/#login-types) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to see the whole playlist. A proper IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC only plays one channel', a: 'Open View → Playlist (Ctrl + L) to list all channels and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac you can watch Tivi Orbit in a native Mac App Store player or open the playlist in VLC, as you would on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS version'],
    steps: [
      { title: 'Pick a player', body: 'Install the player we named from the Mac App Store, or download VLC from the official VLC website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your Tivi Orbit login. In VLC, choose File → Open Network, paste your [M3U link](/support/getting-started/#login-types) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window → Playlist to see every channel. Proper IPTV players also add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS will not open the app', a: 'Apps from outside the App Store may need approval under System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you are unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player is best for ${d.short}?`,
          a: 'Apps change often, so the [Tivi Orbit team](/contact/) recommends one that works well on your exact model today. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Does my plan cover ${d.short} as well as my other devices?`,
          a: 'Yes. Put the player on every device you own. How many can stream together depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
