import Link from 'next/link';
import PageHero from '@/components/PageHero';
import JsonLd from '@/components/JsonLd';
import Icon from '@/components/Icon';
import TiltCard from '@/components/TiltCard';
import { getGroupsWithCategories } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { itemListSchema } from '@/lib/schema';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export const revalidate = 600;

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t('pages.services.metaTitle'),
    description: t('pages.services.metaDescription'),
    path: '/services',
    locale,
  });
}

export default async function ServicesPage() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  const groups = await getGroupsWithCategories(locale);
  const all = groups.flatMap((g) => g.categories);

  return (
    <>
      <JsonLd
        data={itemListSchema(
          t('pages.services.schemaName'),
          all.map((c) => ({ name: c.name, path: `/services/${c.slug}` }))
        )}
      />
      <PageHero
        eyebrow={t('pages.services.eyebrow')}
        title={t('pages.services.title')}
        intro={t('pages.services.intro')}
        image="/images/categories/hotel.jpg"
        imageAlt={t('pages.services.imageAlt')}
        crumbs={[{ name: t('pages.services.crumb'), path: '/services' }]}
      />
      <section className="section section--white">
        <div className="container groups">
          {groups.map((g) => (
            <section
              key={g.id}
              className="group"
              style={{
                '--g-bg': g.theme.bg,
                '--g-border': g.theme.border,
                '--g-ink': g.theme.ink,
                '--g-solid': g.theme.solid,
                '--g-tile': g.theme.tile,
              }}
            >
              <header className="group__head">
                <span className="group__num">{g.num}</span>
                <div className="group__titles">
                  <h2>{g.title}</h2>
                  <p>{g.desc}</p>
                </div>
                <span className="group__count">
                  {t('pages.services.count', { count: g.categories.length })}
                </span>
              </header>
              <div className="group__items">
                {g.categories.map((c) => (
                  <TiltCard key={c.slug} className="tilt" max={6}>
                    <Link href={`/services/${c.slug}`} className="svc">
                      <span className="svc__icon"><Icon name={c.icon} size={28} /></span>
                      <span className="svc__text">
                        <span className="svc__name">{c.name}</span>
                        <span className="svc__note">{c.description}</span>
                        <span className="svc__more">{t('home.categories.browse')}</span>
                      </span>
                    </Link>
                  </TiltCard>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
