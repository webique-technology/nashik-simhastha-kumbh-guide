import PageHero from '@/components/PageHero';
import LeadForm from '@/components/LeadForm';
import Icon from '@/components/Icon';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Request Free QR Safety Bands for Nashik Kumbh Mela 2027',
  description:
    'Request free QR wristbands for every family member before you travel to Nashik Kumbh Mela 2027. Helps families stay connected and easily traceable in large crowds.',
  path: '/request-qr-band',
});

export default function QrBandPage() {
  return (
    <>
      <PageHero
        eyebrow="Pilgrim Safety Initiative"
        title="Get Free QR Safety Bands Before You Travel"
        intro="Request free QR wristbands for every member of your family, delivered to your home."
        image="/images/pages/kumbh-crowd.jpg"
        imageAlt="QR safety band request for pilgrims"
        crumbs={[{ name: 'Request a QR Band', path: '/request-qr-band' }]}
      />
      <section className="section section--cream">
        <div className="container layout-aside">
          <div>
            <h2 className="h3">Why use a QR band?</h2>
            <ul className="check-list check-list--big">
              {['Easy identification in large crowds', 'Keeps families connected and traceable', 'Emergency contact details one scan away', '100% free'].map((t) => (
                <li key={t}>
                  <Icon name="check" size={20} /> {t}
                </li>
              ))}
            </ul>
          </div>
          <aside className="aside-card">
            <h2 className="h3">Request your bands</h2>
            <LeadForm
              type="qr-band"
              subject="QR band request"
              submitLabel="Request QR Band"
              successText="Your QR band request has been received. We will contact you to confirm the delivery address."
              fields={[
                { name: 'name', label: 'Full name', required: true },
                { name: 'phone', label: 'Phone number', type: 'tel', required: true },
                { name: 'members', label: 'Family members travelling', type: 'select', options: ['1', '2', '3', '4', '5', '6', '7', '8+'], required: true },
                { name: 'city', label: 'City', required: true },
                { name: 'address', label: 'Delivery address', type: 'textarea', required: true },
              ]}
            />
          </aside>
        </div>
      </section>
    </>
  );
}
