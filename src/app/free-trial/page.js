import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Tivi Orbit Free Trial: Try 50,000+ Channels First';
const description =
  'Tivi Orbit offers a free trial of its best IPTV subscription: test 50,000+ channels, 200,000+ VOD titles and 4K on your own TV, with no card needed.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Fill in the short form', text: 'Add your device, your player app and the channels you want to test. It takes about a minute.' },
  { icon: 'whatsapp', title: 'Send it on WhatsApp', text: 'The form opens WhatsApp with your answers already typed. You only press send.' },
  { icon: 'play', title: 'Watch first, decide later', text: 'We send trial access and you judge the picture on your own TV and connection.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Free trial', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Free trial"
        title="Start your free Tivi Orbit trial"
        lead="The only test that matters is the one in your living room, on your TV, with your broadband and the channels you actually watch. Tivi Orbit gives a free trial on request, with no card and no commitment. Choose a [plan](/pricing/) afterwards only if you liked it."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="What happens during the free trial">
            <h2 className="heading-style trial-aside__title">What happens next</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> Prepare for the test with the <Link href="/blog/choose-iptv-plan/">plan guide</Link> and the <Link href="/installation/">install guide</Link> for your device.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">Trial details</span>
            <h2 id="tfaq-title">Free trial FAQ</h2>
            <p>Another question? <Link href="/contact/">Message the team</Link> whenever you like.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
