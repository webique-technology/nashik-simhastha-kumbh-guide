import PageHero from '@/components/PageHero';
import LeadForm from '@/components/LeadForm';
import Icon from '@/components/Icon';
import { buildMetadata } from '@/lib/seo';
import { getSite } from '@/lib/site';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t('pages.contact.metaTitle'),
    description: t('pages.contact.metaDescription'),
    path: '/contact',
    locale,
  });
}

export default function ContactPage() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const p = dict.pages.contact;
  const f = dict.forms;
  const site = getSite(locale);

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        intro={p.intro}
        image="/images/ghats/goda-park-ghat.jpg"
        imageAlt={p.imageAlt}
        crumbs={[{ name: p.crumb, path: '/contact' }]}
      />

      <section className="section section--cream contact-section">
        <div className="container contact-grid">
          <div className="contact-channels">
            <span className="contact-badge">{p.directBadge}</span>
            <h2 className="contact-heading">{p.directHeading}</h2>
            <p className="contact-subtitle">{p.directSubtitle}</p>

            <ul className="contact-card-list">
              <li>
                <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="contact-channel-card">
                  <span className="contact-channel-icon" aria-hidden="true">
                    <Icon name="phone" size={20} />
                  </span>
                  <span className="contact-channel-body">
                    <span className="contact-channel-label">{p.phoneLabel}</span>
                    <span className="contact-channel-value contact-channel-value--mono">{site.phone}</span>
                  </span>
                  <span className="contact-channel-arrow" aria-hidden="true">→</span>
                </a>
              </li>

              <li>
                <a href={`mailto:${site.email}`} className="contact-channel-card">
                  <span className="contact-channel-icon" aria-hidden="true">
                    <Icon name="mail" size={20} />
                  </span>
                  <span className="contact-channel-body">
                    <span className="contact-channel-label">{p.emailLabel}</span>
                    <span className="contact-channel-value">{site.email}</span>
                  </span>
                  <span className="contact-channel-arrow" aria-hidden="true">→</span>
                </a>
              </li>

              <li>
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="contact-channel-card">
                  <span className="contact-channel-icon" aria-hidden="true">
                    <Icon name="message" size={20} />
                  </span>
                  <span className="contact-channel-body">
                    <span className="contact-channel-label">{p.whatsappLabel}</span>
                    <span className="contact-channel-value">{p.whatsappValue}</span>
                  </span>
                  <span className="contact-channel-arrow" aria-hidden="true">→</span>
                </a>
              </li>
            </ul>

            <div className="contact-desk-card">
              <div className="contact-desk-header">
                <span className="contact-desk-icon" aria-hidden="true">
                  <Icon name="map-pin" size={18} />
                </span>
                <h3 className="contact-desk-title">{p.deskTitle}</h3>
              </div>
              <p className="contact-desk-text">{p.deskText}</p>
              <a className="contact-desk-btn" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
                <Icon name="headset" size={16} />
                {p.deskBtn}
              </a>
            </div>
          </div>

          <aside className="contact-form-card">
            <span className="contact-badge">{p.formBadge}</span>
            <h2 className="contact-heading">{p.formHeading}</h2>
            <p className="contact-subtitle contact-subtitle--form">{p.formSubtitle}</p>

            <div className="contact-form-wrapper">
              <LeadForm
                type="contact"
                subject="Contact / list business"
                submitLabel={p.submitLabel}
                fields={[
                  { name: 'name', label: f.yourName, placeholder: f.namePlaceholder, required: true },
                  { name: 'email', label: f.emailAddress, type: 'email', placeholder: f.emailPlaceholder, required: true },
                  { name: 'phone', label: f.phone, type: 'tel', placeholder: f.phonePlaceholder, required: true },
                  { name: 'subject', label: f.subject, placeholder: f.subjectPlaceholder, required: true },
                  { name: 'message', label: f.message, type: 'textarea', placeholder: f.messagePlaceholder, required: true },
                ]}
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
