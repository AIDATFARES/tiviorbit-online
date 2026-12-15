import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterMarquee from '@/components/PosterMarquee';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'Tivi Orbit: IPTV Provider with 50,000+ Channels in 4K';
const description =
  'Tivi Orbit is an IPTV provider for sport and film nights: 50,000+ live channels and 200,000+ VOD titles in 4K. Want the best IPTV subscription? Try it free.';

export const metadata = buildMetadata({ title, description, path: '/', absoluteTitle: true });

export default function HomePage() {
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: lifestyle photo on the right, copy on the left */}
      <section className="lu-hero" aria-labelledby="hero-title">
        <Image
          src="/images/hero-friends-popcorn.webp"
          alt="Two friends sharing a bowl of popcorn on the sofa under warm lamps while they watch TV, an evening with a Tivi Orbit IPTV subscription"
          fill
          sizes="100vw"
          priority
          unoptimized
          className="lu-hero__img"
        />
        <div className="lu-hero__shade" aria-hidden="true" />
        <div className="container lu-hero__inner">
          <div className="lu-hero__copy">
            <h1 id="hero-title">
              Live sport, new releases and box sets, all on one Tivi Orbit login
            </h1>
            <p className="lead">
              Tivi Orbit is an IPTV provider with <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD movies and series, streamed in up to 4K to the <Link href="/devices/">TV, stick or phone you already own</Link>. Every device has its own <Link href="/installation/">setup guide</Link>, and a free trial lets you see the picture before you pay.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                See the plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Try it free
                </WhatsAppButton>
              )}
            </div>
            <ul className="lu-hero__facts">
              <li><Icon name="spark" /> 4K and Full HD streams</li>
              <li><Icon name="screens" /> 1 to 3 screens</li>
              {homeFrom && <li><Icon name="plans" /> Plans from {homeFrom} a month</li>}
            </ul>
          </div>
        </div>
      </section>

      {/* Facts strip (the only section between hero and plans) */}
      <section className="specs" aria-label="Tivi Orbit at a glance">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Plans: three separate cards */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Plans & prices" title="Three Tivi Orbit plans, one simple choice" id="plans-title">
            Every plan unlocks the full [channel line-up](/channels/), the VOD library, 4K and Full HD, the EPG guide and [24/7 support](/support/). Take 3, 6 or 12 months; the longer you go, the less you pay per month.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Film and series posters */}
      <section className="section section--alt" aria-labelledby="vod-title">
        <div className="container">
          <SectionHead eyebrow="On demand" title="200,000+ films and series for after the final whistle" id="vod-title">
            New releases, long-running shows and family favourites fill the VOD library, each with a poster, a rating and a short summary. Browse by genre or search by title.
          </SectionHead>
          <PosterMarquee />
        </div>
      </section>

      {/* Player screenshot showcase */}
      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Inside the player" title="See the Tivi Orbit line-up in a real app" id="gallery-title">
            Real captures from a player app: network stations, news groups, sport lists, film shelves and drama groups. All of it comes with one [Tivi Orbit plan](/pricing/), and the [channels page](/channels/) explains how it is sorted.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Imagine this on your own TV</p>
              <p>Look at the <Link href="/pricing/">plans</Link>, check your <Link href="/devices/">device</Link> or ask whether a channel you follow is in the line-up.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">Choose a plan <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Check a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section section--alt" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="From order to first channel in three steps" id="how-title">
            No installer visit, no dish on the wall and no box to rent. A [compatible device](/devices/) and your home internet are all you need.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Content sections */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What is on" title="Live TV and VOD, sorted so you find things fast" id="cats-title">
            Sport, films, news, family and world TV each get their own corner, so tonight’s match or the next episode is only a couple of clicks away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Runs on the screens you already have" id="devices-title">
            Tivi Orbit plays on a [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers, each with its own step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">All supported devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Install guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Sell Tivi Orbit to your own customers</h2>
              <p className="lead">
                Buy credits in bulk, open client lines in your own panel and set your own prices. One credit covers one month of one connection, and packs start at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Explore the reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">See the panel first</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>A personal panel</strong> for creating, renewing and tracking client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> of {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A profit calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A WhatsApp line</strong> that goes directly to the Tivi Orbit team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Short answers before you subscribe" id="faq-title">
              The questions we hear most. The [full FAQ](/faq/) and the [support centre](/support/) go deeper.
            </SectionHead>
            <div className="faq-foot">
              <p>Something else to ask?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Message the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two long reads before you buy" id="blog-title">
            Practical, detailed articles by the Tivi Orbit team. Find both on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Make the next match night a good one"
        text="Choose a plan now, or [request a free trial](/free-trial/) and check the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'Choose a plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a free trial"
      />
    </>
  );
}
