import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Tivi Orbit About Us: The Team Behind the Service';
const description =
  'Tivi Orbit is an IPTV provider with 50,000+ live channels and 200,000+ VOD titles in 4K. See who we serve and how to reach the team on WhatsApp 24/7.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path, absoluteTitle: true });

const values = [
  { icon: 'doc', title: 'Nothing hidden', text: 'Prices, install guides and [policies](/terms-of-service/) are all public, so you choose with the full picture.' },
  { icon: 'devices', title: 'Your own hardware', text: 'Tivi Orbit plays on [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [install guide](/installation/) covers a single device, so you read only the steps that apply to you.' },
  { icon: 'chat', title: 'Real people replying', text: 'Your message goes to a team member who looks at your actual setup. Start on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="The people behind Tivi Orbit"
        lead="Tivi Orbit is a [4K IPTV provider](/features/) for viewers who want live TV, sport and films when it suits them, without a cable contract, a dish or any technical background."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/player/to-11.webp" alt="A player app showing kids’ film categories and a cartoon playing, as seen with a Tivi Orbit IPTV subscription" width={1600} height={787} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
          <div className="prose">
            <h2>What we do</h2>
            <p>
              Live channels and an on-demand library reach you through your home internet, in up to 4K. Install a player on a <Link href="/devices/">device you already own</Link>, enter the login we send, and the whole line-up appears, grouped by type and country.
            </p>
            <h2>Why the name Tivi Orbit</h2>
            <p>
              An orbit is what a household looks like on a Friday night: the match in the lounge, a series on a tablet, the news on a phone, all circling the same subscription. Tivi Orbit is built for that, with <Link href="/pricing/">plans you can read at a glance</Link>, a <Link href="/free-trial/">free trial</Link> before you commit and support that never assumes you know what an M3U link is. We write the name as Tivi Orbit, and many people type it as TiviOrbit, Tivi Orbit IPTV or TiviOrbit TV. All of those lead here.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Tivi Orbit in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Our principles" title="What we stand for" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Aimed at the USA, Canada and Europe</h2>
          <p>
            Tivi Orbit is designed for viewers in the USA, Canada and Europe. The line-up holds national and regional channels from those places along with packages from the rest of the world. After something specific? Read the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>Tools for resellers</h2>
          <p>
            Independent sellers can offer Tivi Orbit to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel, credit packs and prices of their own choosing.
          </p>
          <h2>Rights holders are heard</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and we act on every valid notice from a rights holder.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">View the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Want to talk before you buy?" text="Message us on WhatsApp first. You may also find your answer in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
