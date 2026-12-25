import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import Icon from '@/components/Icon';
import { PartnerBanner, CategoryChips, ServiceCard, groupCopy } from '@/components/ServiceListing';
import { getCategories, getCategory, getListings } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { itemListSchema } from '@/lib/schema';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export const revalidate = 600;

export async function generateStaticParams() {
  const cats = await getCategories('en');
  return cats.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  const cat = await getCategory(category, locale);
  if (!cat) return { title: t('common.notFound'), robots: { index: false } };
  return buildMetadata({
    title: cat.seoTitle,
    description: cat.seoDescription,
    path: `/services/${cat.slug}`,
    image: cat.image && !cat.image.endsWith('.svg') ? cat.image : undefined,
    locale,
  });
}

export default async function CategoryPage({ params }) {
  const { category } = await params;
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  const cat = await getCategory(category, locale);
  if (!cat) notFound();
  const [listings, allCats] = await Promise.all([
    getListings(cat.slug, locale),
    getCategories(locale),
  ]);
  const siblings = allCats.filter((c) => c.group === cat.group);
  const copy = groupCopy(cat.group, locale);

  const rank = (l) => (l.featured ? 0 : l.verified ? 1 : 2);
  const sorted = [...listings].sort((a, b) => rank(a) - rank(b));

  return (
    <>
      <JsonLd
        data={itemListSchema(
          t('pages.category.schemaName', { name: cat.name }),
          listings.map((l) => ({ name: l.name, path: `/services/${l.category}/${l.slug}` }))
        )}
      />

      <PartnerBanner group={cat.group} image={cat.image} locale={locale} />

      <header className="listing-head">
        <div className="container">
          <Breadcrumbs
            items={[
              { name: copy.label, path: copy.allHref },
              { name: cat.name, path: `/services/${cat.slug}` },
            ]}
          />
          <h1 className="listing-head__title">{cat.name}</h1>
          <p className="listing-head__sub">
            {t(
              listings.length === 1 ? 'pages.category.subSingle' : 'pages.category.subPlural',
              { label: copy.label, count: listings.length }
            )}
          </p>
          <p className="listing-head__note">
            <Icon name="info" size={14} />
            {t('pages.category.disclaimer')}
          </p>
        </div>
      </header>

      <CategoryChips group={cat.group} categories={siblings} active={cat.slug} locale={locale} />

      <section className="listing-body">
        <div className="container">
          {sorted.length === 0 ? (
            <p className="muted-p">{t('pages.category.empty')}</p>
          ) : (
            <div className="svc-grid">
              {sorted.map((l) => (
                <ServiceCard
                  key={l.slug}
                  item={l}
                  category={cat}
                  unit={l.priceUnit || copy.unit}
                  locale={locale}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
