import Link from "next/link";
import Icon from "./Icon";
import { BrandMark } from "./Header";
import { getFooterLinks, getHelplines, getSite, SOCIALS } from "@/lib/site";
import { getAttractions, getGhats, getGroupsWithCategories } from "@/lib/api";
import { getServerLocale } from "@/lib/i18n-server";
import { createTranslator, getDictionary } from "@/lib/dictionary";

export default async function Footer() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const t = createTranslator(dict);
  const site = getSite(locale);
  const footerLinks = getFooterLinks(locale);
  const helplines = getHelplines(locale);

  const [groups, attractions, ghats] = await Promise.all([
    getGroupsWithCategories(locale),
    getAttractions(locale),
    getGhats(locale),
  ]);

  return (
    <footer className="site-footer">
      {/* helpline strip */}
      <div className="helpstrip">
        <div className="container helpstrip__inner">
          <span className="helpstrip__label">
            <Icon name="alert" size={18} /> {t("footer.emergencyHelplines")}
          </span>
          {helplines.slice(0, 5).map((h) => (
            <a
              key={h.number}
              href={`tel:${h.number}`}
              className="helpstrip__item"
            >
              <strong>{h.number}</strong> {h.label}
            </a>
          ))}
          <Link href="/emergency" className="helpstrip__more">
            {t("footer.allNumbers")}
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
              <Link href="/attractions">{t("footer.attractionsHeading")}</Link>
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
              <Link href="/ghats">{t("footer.ghatsHeading")}</Link>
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
                {t("footer.brandTitle", { year: site.year })}
                <small>{site.tagline}</small>
              </span>
            </Link>
            <p>{t("footer.aboutText")}</p>
            <ul className="footer-contact">
              <li>
                <Icon name="phone" size={16} />{" "}
                <a href={`tel:${site.phone.replace(/\s/g, "")}`}>
                  {site.phone}
                </a>
              </li>
              <li>
                <Icon name="mail" size={16} />{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <Icon name="places" size={16} /> <span>{site.address}</span>
              </li>
            </ul>
          </div>
          <div>
            <h4>{t("footer.quickLinks")}</h4>
            {footerLinks.quick.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </div>
          <div>
            <h4>{t("footer.pilgrimage")}</h4>
            {footerLinks.pilgrimage.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </div>
          <div>
            <h4>{t("footer.stayConnected")}</h4>
            <p>{t("footer.stayConnectedText")}</p>
            <div className="footer-social">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                >
                  <Icon name={s.icon} size={18} />
                </a>
              ))}
            </div>
            <div className="footer-card">
              <h4>{t("footer.needHelp")}</h4>
              <p>{t("footer.needHelpText")}</p>
              <a
                className="btn btn--primary btn--small"
                href={`https://wa.me/${site.whatsapp}`}
                rel="noopener"
              >
                {t("footer.chatWhatsapp")}
              </a>
            </div>
          </div>
        </div>

        <div className="disclaimer">
          <strong>{t("footer.disclaimerTitle")}</strong>{" "}
          {t("footer.disclaimerBody", { siteName: site.name })}
        </div>
        <div className="footer-bottom">
          <span>
            {t("footer.copyright", {
              year: new Date().getFullYear(),
              siteName: site.name,
            })}
          </span>
          <nav aria-label={t("footer.legalAria")}>
            {footerLinks.legal.map((l) => (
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
