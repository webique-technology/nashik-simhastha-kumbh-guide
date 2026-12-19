import PageHero from '@/components/PageHero';
import LeadForm from '@/components/LeadForm';
import Icon from '@/components/Icon';
import { buildMetadata } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = buildMetadata({
  title: 'Contact Us and List Your Business',
  description:
    'Contact Nashik Kumbh Mela Guide for trip help, or list your hotel, restaurant, pandit or travel service in our Kumbh Mela 2027 directory.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact Us and List Your Business"
        intro="Planning a trip, or want your service listed? Send us a message."
        image="/images/ghats/goda-park-ghat.jpg"
        imageAlt="Service and contact information for Nashik Kumbh Mela visitors"
        crumbs={[{ name: 'Contact', path: '/contact' }]}
      />

      <section className="section section--cream contact-section">
        <div className="container contact-grid">
          {/* Left Column: Direct Channels */}
          <div className="contact-channels">
            <span className="contact-badge">Direct Channels</span>
            <h2 className="contact-heading">Reach us directly</h2>
            <p className="contact-subtitle">
              Our local team in Nashik assists pilgrims with accommodation
              inquiries, travel guidance, and business listings.
            </p>

            <ul className="contact-card-list">
              <li>
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, '')}`}
                  className="contact-channel-card"
                >
                  <span className="contact-channel-icon" aria-hidden="true">
                    <Icon name="phone" size={20} />
                  </span>
                  <span className="contact-channel-body">
                    <span className="contact-channel-label">Phone</span>
                    <span className="contact-channel-value contact-channel-value--mono">
                      {SITE.phone}
                    </span>
                  </span>
                  <span className="contact-channel-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="contact-channel-card"
                >
                  <span className="contact-channel-icon" aria-hidden="true">
                    <Icon name="mail" size={20} />
                  </span>
                  <span className="contact-channel-body">
                    <span className="contact-channel-label">Email</span>
                    <span className="contact-channel-value">{SITE.email}</span>
                  </span>
                  <span className="contact-channel-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={`https://wa.me/${SITE.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel-card"
                >
                  <span className="contact-channel-icon" aria-hidden="true">
                    <Icon name="message" size={20} />
                  </span>
                  <span className="contact-channel-body">
                    <span className="contact-channel-label">WhatsApp</span>
                    <span className="contact-channel-value">
                      Chat on WhatsApp
                    </span>
                  </span>
                  <span className="contact-channel-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            </ul>

            <div className="contact-desk-card">
              <div className="contact-desk-header">
                <span className="contact-desk-icon" aria-hidden="true">
                  <Icon name="map-pin" size={18} />
                </span>
                <h3 className="contact-desk-title">Nashik Pilgrim Desk</h3>
              </div>
              <p className="contact-desk-text">
                Panchavati &amp; Ramkund Zone, Nashik, Maharashtra 422003 · Open
                daily 7:00 AM – 10:00 PM IST
              </p>
              <a
                className="contact-desk-btn"
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="headset" size={16} />
                Message us
              </a>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <aside className="contact-form-card">
            <span className="contact-badge">Inquiry Form</span>
            <h2 className="contact-heading">Send a message</h2>
            <p className="contact-subtitle contact-subtitle--form">
              Fill out the form below and our team will respond within 24 hours.
            </p>

            <div className="contact-form-wrapper">
              <LeadForm
                type="contact"
                subject="Contact / list business"
                submitLabel="Send Message"
                fields={[
                  {
                    name: 'name',
                    label: 'Your name',
                    placeholder: 'e.g. Aarav Deshmukh',
                    required: true,
                  },
                  {
                    name: 'email',
                    label: 'Email address',
                    type: 'email',
                    placeholder: 'you@example.com',
                    required: true,
                  },
                  {
                    name: 'phone',
                    label: 'Phone number',
                    type: 'tel',
                    placeholder: '+91 98765 43210',
                    required: true,
                  },
                  {
                    name: 'subject',
                    label: 'Subject',
                    placeholder:
                      'e.g. Tent accommodation near Tapovan or QR Band inquiry',
                    required: true,
                  },
                  {
                    name: 'message',
                    label: 'Message',
                    type: 'textarea',
                    placeholder:
                      'Share your travel dates, group size, or how we can help...',
                    required: true,
                  },
                ]}
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}