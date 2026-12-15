import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Tivi Orbit Devices: Firestick, Samsung, LG, Apple TV';
const description =
  'Tivi Orbit, a best IPTV subscription pick, plays on Firestick, Samsung and LG TVs, Android TV, Apple TV, MAG, phones and PCs, with 50,000+ channels in 4K.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Compatible devices"
        title="Which devices play Tivi Orbit?"
        lead="Tivi Orbit runs inside player apps, so nearly any recent TV, stick, set-top box, phone, tablet or computer can play it. Find yours below, see which store it uses and open its [install guide](/installation/). One plan covers all your devices; the screen count only limits how many stream together."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Don’t see your device? If it can run a player that supports Xtream Codes or M3U, it should work. <Link href="/contact/">Ask the team</Link> before you order, or read about the{' '}
            <Link href="/support/getting-started/#login-types">IPTV login types</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        title="Not sure which device to use?"
        text="Tell the [Tivi Orbit team](/contact/) what is connected to your TV and we will suggest the smoothest option. The [login types article](/support/getting-started/#login-types) compares them too."
        primary={{ href: '/installation/', label: 'Open the install guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
