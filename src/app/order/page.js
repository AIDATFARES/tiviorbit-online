import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Tivi Orbit Order: Choose Your Plan, Confirm on WhatsApp';
const description =
  'Tivi Orbit order form: choose 3, 6 or 12 months of the best IPTV subscription, 1 to 3 screens and your device, then confirm on WhatsApp. 50,000+ channels in 4K.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Order your Tivi Orbit plan"
        lead="Choose the length, the screens and your device, and the form writes the WhatsApp message for you. A team member then confirms the total, the payment method and when your line starts, all inside the chat. Want to compare first? See [all prices](/pricing/) or the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
