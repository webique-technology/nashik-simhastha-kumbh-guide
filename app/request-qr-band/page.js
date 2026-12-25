import PageHero from '@/components/PageHero';
import LeadForm from '@/components/LeadForm';
import Icon from '@/components/Icon';
import { buildMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t('pages.qrBand.metaTitle'),
    description: t('pages.qrBand.metaDescription'),
    path: '/request-qr-band',
    locale,
  });
}

export default function QrBandPage() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const p = dict.pages.qrBand;
  const f = dict.forms;

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        intro={p.intro}
        image="/images/pages/kumbh-crowd.jpg"
        imageAlt={p.imageAlt}
        crumbs={[{ name: p.crumb, path: '/request-qr-band' }]}
      />
      <section className="section section--cream">
        <div className="container layout-aside">
          <div>
            <h2 className="h3">{p.whyTitle}</h2>
            <ul className="check-list check-list--big">
              {p.reasons.map((reason) => (
                <li key={reason}>
                  <Icon name="check" size={20} /> {reason}
                </li>
              ))}
            </ul>
          </div>
          <aside className="aside-card">
            <h2 className="h3">{p.formTitle}</h2>
            <LeadForm
              type="qr-band"
              subject="QR band request"
              submitLabel={p.submitLabel}
              successText={p.successText}
              fields={[
                { name: 'name', label: f.fullName, required: true },
                { name: 'phone', label: f.phone, type: 'tel', required: true },
                { name: 'members', label: f.familyMembers, type: 'select', options: ['1', '2', '3', '4', '5', '6', '7', '8+'], required: true },
                { name: 'city', label: f.city, required: true },
                { name: 'address', label: f.deliveryAddress, type: 'textarea', required: true },
              ]}
            />
          </aside>
        </div>
      </section>
    </>
  );
}
