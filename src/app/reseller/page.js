import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PackPicker, ProfitCalculator } from '@/components/ResellerTools';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { resellerFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Tivi Orbit Reseller Program: Credit Packs from $399';
const description =
  'Tivi Orbit reseller program: credit packs from $399, a personal panel and your own client prices, selling the best IPTV subscription with 50,000+ channels.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Open client lines', text: 'Add a client in a few clicks, set the length and screens, then hand over the login.' },
  { icon: 'clock', title: 'Renew in advance', text: 'Extend active lines before they end so clients never lose a channel.' },
  { icon: 'doc', title: 'All login types', text: 'Issue Xtream Codes, an M3U playlist or a MAG portal, whichever matches your client’s device.' },
  { icon: 'coins', title: 'Your balance, always visible', text: 'See your credits and the cost of a new line before you create it.' },
  { icon: 'gift', title: 'Short test lines', text: 'Let prospects try the service briefly before they pay, the way Tivi Orbit does for its own customers.' },
  { icon: 'chat', title: 'Backup from the team', text: 'Message the Tivi Orbit team on WhatsApp 24/7 about anything the panel does not explain.' },
];

const creditTable = [
  { months: 3, label: '3 months' },
  { months: 6, label: '6 months' },
  { months: 12, label: '12 months' },
];

const startSteps = [
  { title: 'Ask for a demo', text: 'See the panel at work and put your questions before spending anything.' },
  { title: 'Choose a credit pack', text: 'Select a pack below and send the request on WhatsApp.' },
  { title: 'Get your access', text: 'When your payment is confirmed, we send your reseller login.' },
  { title: 'Create your first line', text: 'Set up a client line, share the details and point your client to the free install guides.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Reseller program', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller program"
        title="Build your own IPTV business with Tivi Orbit"
        lead="Resellers get a personal panel and a credit balance. You open and renew client lines at prices you set, and your clients enjoy the same 50,000+ channels, 4K streams and [install guides](/installation/) as direct customers."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">See credit packs <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="From credits to client lines" id="how-title">
            {resellerConfig.creditMeaning}. A credit leaves your balance when a line is created or renewed, so you know your cost before every sale.
          </SectionHead>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Credits used per client line">
            <table className="compare-table">
              <caption>Credits used per client line</caption>
              <thead>
                <tr>
                  <th scope="col">Line length</th>
                  <th scope="col">1 screen</th>
                  <th scope="col">2 screens</th>
                  <th scope="col">3 screens</th>
                </tr>
              </thead>
              <tbody>
                {creditTable.map((r) => (
                  <tr key={r.months}>
                    <th scope="row">{r.label}</th>
                    {[1, 2, 3].map((n) => <td key={n}>{r.months * n} credits</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Credit packs" title="Choose a starting balance" id="packs-title">
            Bigger packs lower the price of each credit. Every pack is confirmed and paid in the WhatsApp chat.
          </SectionHead>
          <PackPicker />
        </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Profit calculator" title="Estimate your profit" id="calc-title">
            Enter how many one-screen clients you expect and the monthly price you plan to charge. The figures change as you type.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Your panel" title="Inside the reseller panel" id="panel-title" />
          <div className="grid grid--3">
            {panelFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div className="card card--hover">
                  <div className="icon-badge"><Icon name={f.icon} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="Four steps to your first client" id="start-title" />
          <ol className="mini-steps mini-steps--row">
            {startSteps.map((s, i) => (
              <li key={s.title}>
                <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 28 }}>
            Your clients can use the public <Link href="/installation/">install guides</Link> and the <Link href="/support/">support centre</Link> at no cost. Buying only for your own home? The <Link href="/pricing/">regular plans</Link> suit you better.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Reseller FAQ" title="Answers for resellers" id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Start your reseller account"
        text="Ask for a demo or buy your first credit pack on WhatsApp. We reply day and night."
        primary={{ href: '#packs', label: 'Choose a credit pack' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Chat with the reseller team"
      />
    </>
  );
}
