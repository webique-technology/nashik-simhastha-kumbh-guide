import Link from 'next/link';
import Icon from './Icon';
import { BrandMark } from './Header';
import { FOOTER_LINKS, HELPLINES, SITE, SOCIALS } from '@/lib/site';
import { getAttractions, getGhats, getGroupsWithCategories } from '@/lib/api';

export default async function Footer() {
  const [groups, attractions, ghats] = await Promise.all([getGroupsWithCategories(), getAttractions(), getGhats()]);

  return (
    <footer className="site-footer">
      {/* helpline strip */}
      <div className="helpstrip">
        <div className="container helpstrip__inner">
          <span className="helpstrip__label">
            <Icon name="alert" size={18} /> Emergency helplines
          </span>
          {HELPLINES.slice(0, 5).map((h) => (
            <a key={h.number} href={`tel:${h.number}`} className="helpstrip__item">
              <strong>{h.number}</strong> {h.label}
            </a>
          ))}
          <Link href="/emergency" className="helpstrip__more">
            All numbers →
          </Link>
        </div>
      </div>

      <div className="container">
        {/* SEO directory: every service, attraction and ghat is one click from every page */}
        <div className="directory">
          {groups.map((g) => (
            <div className="directory__row" key={g.id}>
              <h3>{g.title}</h3>
              <p>
                {g.categories.map((c) => (
                  <Link key={c.slug} href={`/services/${c.slug}`}>
                    {c.name}
                  </Link>
                ))}
              </p>
            </div>
          ))}
          <div className="directory__row">
            <h3>
              <Link href="/attractions">Attractions of Nashik</Link>
            </h3>
            <p>
              {attractions.map((a) => (
                <Link key={a.slug} href={`/attractions/${a.slug}`}>
                  {a.name}
                </Link>
              ))}
            </p>
          </div>
          <div className="directory__row">
            <h3>
              <Link href="/ghats">Sacred Ghats</Link>
            </h3>
            <p>
              {ghats.map((g) => (
                <Link key={g.slug} href={`/ghats/${g.slug}`}>
                  {g.name}
                </Link>
              ))}
            </p>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-about">
            <Link href="/" className="footer-brand">
              <BrandMark size={52} />
              <span>
                Nashik Kumbh Mela Guide {SITE.year}
                <small>{SITE.tagline}</small>
              </span>
            </Link>
            <p>Your guide to a safer, smoother pilgrimage on the banks of the holy Godavari.</p>
            <ul className="footer-contact">
              <li>
                <Icon name="phone" size={16} /> <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a>
              </li>
              <li>
                <Icon name="mail" size={16} /> <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li>
                <Icon name="places" size={16} /> <span>{SITE.address}</span>
              </li>
            </ul>
          </div>
          <div>
            <h4>Quick Links</h4>
            {FOOTER_LINKS.quick.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </div>
          <div>
            <h4>Pilgrimage</h4>
            {FOOTER_LINKS.pilgrimage.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </div>
          <div>
            <h4>Stay Connected</h4>
            <p>Follow pilgrimage updates, important notices and devotional information.</p>
            <div className="footer-social">
              {SOCIALS.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
                  <Icon name={s.icon} size={18} />
                </a>
              ))}
            </div>
            <div className="footer-card">
              <h4>Need help planning?</h4>
              <p>Call or message us on WhatsApp and we will help you choose stays, pandits and transport.</p>
              <a className="btn btn--primary btn--small" href={`https://wa.me/${SITE.whatsapp}`} rel="noopener">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="disclaimer">
          <strong>Important Disclaimer.</strong> {SITE.name} is an independent, privately run information portal for
          pilgrims. It is not affiliated with, endorsed by, or an official website of any government authority or the
          Kumbh Mela administration. Dates, routes and rules can change; always confirm with official government sources
          before you travel.
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </span>
          <nav aria-label="Legal">
            {FOOTER_LINKS.legal.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
