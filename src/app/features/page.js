import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Tivi Orbit Features: 4K, EPG Guide and 3 Login Types';
const description =
  'Tivi Orbit features at a glance: the best IPTV subscription with 50,000+ channels and 200,000+ VOD in 4K, an EPG, three login types and 24/7 WhatsApp help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV with a guide you can read',
    text: 'Channels are grouped by type and country, each with its logo and the programme on air. Jump between sport, news and entertainment with the remote and keep your favourites at the top.',
    points: ['50,000+ live channels', 'Now and next shown in the EPG', 'Favourites and recent channels in most apps'],
    image: '/images/player/to-09.webp',
    alt: 'Tivi Orbit player with UK news channels listed, each showing its current programme, and a live report on screen',
    w: 1600,
    h: 791,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD titles when live TV runs out',
    text: 'Films and series have their own sections, with posters and ratings. Episodes run in season order, and most players restart at the minute you left off.',
    points: ['Films and full series', 'Posters, ratings and plot summaries', 'Resume where you stopped in most apps'],
    image: '/images/player/to-04.webp',
    alt: 'Tivi Orbit film category showing rows of poster tiles with a score on each',
    w: 1600,
    h: 762,
  },
  {
    eyebrow: 'Live sport',
    title: 'Game day for every sport',
    text: 'Basketball, hockey, baseball, football and racing each have a group of their own, and many fixtures get a dedicated channel, so the one you want is easy to spot.',
    points: ['Sports networks and per-game channels', 'Start times listed in the guide', 'Up to 3 screens, so two people can follow different games'],
    image: '/images/player/to-05.webp',
    alt: 'Tivi Orbit player with a sport channel list on the left and a live baseball broadcast on the right',
    w: 1600,
    h: 785,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What a Tivi Orbit subscription includes"
        lead="Live TV, an on-demand library, a TV guide and a choice of logins come together in one subscription. This page explains what each part means in daily use, before you compare the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight features on every plan" id="all-features-title">
            None of these is reserved for a bigger [plan](/pricing/): length and screens do not change the list.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to sign in" id="login-title">
            We send whichever login suits your device. The [login types help article](/support/getting-started/#login-types) explains all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It brings in groups, the EPG and the VOD library together, which is why most modern players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>One web link that nearly every player understands, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Built for MAG set-top boxes and linked to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to type it in.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="See every feature on your own TV"
        text="Request a [free trial](/free-trial/) or go straight to the plans."
        primary={{ href: '/pricing/', label: 'See the plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
