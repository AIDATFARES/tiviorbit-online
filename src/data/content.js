/** Marketing content blocks. Every claim in this file must stay accurate for Tivi Orbit. */

export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & box sets' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'For kids' },
  { id: 'world', label: 'Global TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, league by league', text: 'Weekend fixtures, cup nights and international windows each sit on a labelled channel, and the guide shows the kick-off before you open it.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NHL, MLB and NFL games', text: 'Big sports networks plus a channel for each live game. On a night with six matches on, you still land on the right one fast.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing and fight nights', text: 'Grands Prix, boxing cards and MMA events are gathered in one place and ordered by date, so a big event does not get lost in the list.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A movie for any evening', text: 'New releases and old favourites share a 200,000+ title VOD library, and each film has a poster and a short plot summary to help you choose.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Box sets, one season at a time', text: 'Open a series, pick the season and press play. You can begin at episode one or carry on from where you stopped last night.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A 4K section of its own', text: 'Ultra HD channels and films are grouped, and Full HD versions sit close by for older TVs or a slower connection.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News whenever you want it', text: 'Domestic and international news channels stay live all day, from the first morning bulletin to late breaking coverage.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'National networks and city stations', text: 'Major networks come with their regional stations listed city by city, and every row shows what is airing now and what comes next.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, cooking and music', text: 'Nature, travel, food, reality and music channels fill the evenings when no match is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Cartoons and kids’ shows', text: 'Children’s programmes have their own groups, and most player apps let you lock the adult categories behind a PIN.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family films on demand', text: 'Animated features and all-ages titles are ready in the library for a wet Sunday afternoon on the sofa.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from home, wherever home is', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia suit households that watch TV in more than one language.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Pick 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Prefer to look first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'Compare plans' },
  { n: 2, title: 'Message us on WhatsApp', text: 'The button opens a chat with your choice already typed. Once payment is agreed, your [Xtream, M3U or MAG login](/support/getting-started/) arrives in the same thread.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install the app and watch', text: 'Follow the [guide for your device](/installation/), enter the login and the channel list loads. If you get stuck, the team answers on WhatsApp.', href: '/installation/', cta: 'Browse the guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: 'Films & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'to-01': [1600, 798], 'to-02': [1600, 796], 'to-03': [1600, 789], 'to-04': [1600, 762],
  'to-05': [1600, 785], 'to-06': [1600, 765], 'to-07': [1600, 753], 'to-08': [1600, 792],
  'to-09': [1600, 791], 'to-10': [1600, 720], 'to-11': [1600, 787], 'to-12': [1600, 787],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1600, 790];

export const screens = [
  { id: 'abc-new-york', cat: 'live', tag: 'US networks', image: S('to-01'), title: 'American network channels by city', text: 'A group of US network stations from different cities, with a live picture playing beside the list.' },
  { id: 'nbc-stations', cat: 'live', tag: 'US networks', image: S('to-02'), title: 'NBC stations across the country', text: 'Local NBC channels listed one by one, each showing today’s programme and its time slot.' },
  { id: 'uk-general', cat: 'live', tag: 'UK TV', image: S('to-03'), title: 'UK general channels with a live bulletin', text: 'A general-entertainment group in HD, with a news broadcast playing in the preview window.' },
  { id: 'spanish-films', cat: 'vod', tag: 'Films', image: S('to-04'), title: 'A shelf of recent Spanish-language films', text: 'Poster tiles with scores for new releases, next to long category lists for series, documentaries and more.' },
  { id: 'nl-sport', cat: 'sport', tag: 'Sport', image: S('to-05'), title: 'Dutch sport channels and a baseball feed', text: 'A sport group with the live window showing a major baseball broadcast.' },
  { id: 'hbo-originals', cat: 'live', tag: 'Premium', image: S('to-06'), title: 'A premium originals channel group', text: 'One entry per programme inside a drama group, with a scene running in the player.' },
  { id: 'spanish-lists', cat: 'live', tag: 'World TV', image: S('to-07'), title: 'Spanish and lifestyle channels', text: 'A long channel list in a Spanish group, with a food and travel programme on screen.' },
  { id: 'us-news-drama', cat: 'live', tag: 'Networks', image: S('to-08'), title: 'US news and network stations', text: 'News stations and network affiliates in a single group, with a TV drama playing live.' },
  { id: 'uk-news', cat: 'live', tag: 'News', image: S('to-09'), title: 'UK news channels with the schedule', text: 'A news group in which each channel lists the current show, plus a live report in the window.' },
  { id: 'spanish-national', cat: 'live', tag: 'World TV', image: S('to-10'), title: 'Spanish national channels', text: 'Public and private Spanish channels in HD, with a studio show on air.' },
  { id: 'kids-on-demand', cat: 'vod', tag: 'Kids', image: S('to-11'), title: 'Children’s films on demand', text: 'A kids’ category beside a cartoon playing in the on-demand player with its own controls.' },
  { id: 'nl-films', cat: 'vod', tag: 'Films', image: S('to-12'), title: 'A film library as a poster wall', text: 'Dutch-language film categories showing posters, years and ratings in a wide grid.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Up to 4K picture', text: 'Many channels and titles stream in 4K Ultra HD and the rest in Full HD. The result also depends on your TV and on [your home connection](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'Programme guide built in', text: 'The [EPG](/support/getting-started/#epg-guide) loads inside supported apps, so you can read the evening schedule instead of flicking through channels.' },
  { icon: 'devices', title: 'Works on what you have', text: 'Add a player app to a [device you already own](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or PC.' },
  { icon: 'doc', title: 'Xtream, M3U or MAG', text: 'Three login styles are available. The [login types article](/support/getting-started/#login-types) shows which suits which app.' },
  { icon: 'grid', title: 'Sensible groups', text: 'Sport, news, films, kids and world TV are sorted by type and country, so the [channel line-up](/channels/) is quick to move around.' },
  { icon: 'screens', title: '1, 2 or 3 screens', text: 'Install the app on as many devices as you like. The [screens in your plan](/pricing/) set how many can play at the same time.' },
  { icon: 'chat', title: 'A person on WhatsApp', text: 'Message the [support team](/support/) at any hour and get a reply about your own setup, not a copied template.' },
  { icon: 'gift', title: 'Free trial on request', text: 'Ask for a [free trial](/free-trial/) and judge the picture on your own TV and connection before paying.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Try before you pay', text: 'A [free trial](/free-trial/) lets you test Tivi Orbit on your own screen first.' },
  { icon: 'plans', title: 'Clear pricing', text: '[Each plan](/pricing/) shows its length, its screens and its monthly cost. No contract, no hidden extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Built for 3 regions', text: 'Made for viewers in the USA, Canada and Europe, with channels collected from around the world.' },
];
