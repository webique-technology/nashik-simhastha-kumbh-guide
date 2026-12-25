import PageHero from '@/components/PageHero';
import { CtaBand, LinkCards, SectionShell, TipList } from '@/components/Content';
import { getCategories } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export const revalidate = 600;

const SERVICE_SLUGS = [
  'pandit-in-nashik',
  'pandit-in-trimbakeshwar',
  'astrologer',
  'tour-and-travels',
  'car-rental',
  'bike-rental',
  'restaurant',
  'hospital',
];

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t('pages.localServices.metaTitle'),
    description: t('pages.localServices.metaDescription'),
    path: '/local-services',
    locale,
  });
}

export default async function LocalServicesPage() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const p = dict.pages.localServices;
  const all = await getCategories(locale);
  const cats = SERVICE_SLUGS.map((s) => all.find((c) => c.slug === s)).filter(Boolean);

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        intro={p.intro}
        image="/images/categories/pandit.jpg"
        imageAlt={p.imageAlt}
        crumbs={[
          { name: p.parentCrumb, path: '/attractions' },
          { name: p.crumb, path: '/local-services' },
        ]}
        meta={p.meta}
      />

      <SectionShell tone="cream" eyebrow={p.browseEyebrow} title={p.browseTitle}>
        <LinkCards
          cols={4}
          items={cats.map((c) => ({
            title: c.name,
            text: c.description,
            href: `/services/${c.slug}`,
            image: c.image,
            icon: c.icon,
            cta: p.viewListings,
          }))}
        />
      </SectionShell>

      <SectionShell tone="white" eyebrow={p.pujasEyebrow} title={p.pujasTitle} narrow>
        <TipList icon="om" items={p.pujas} />
      </SectionShell>

      <SectionShell tone="cream" eyebrow={p.tipsEyebrow} title={p.tipsTitle} narrow>
        <TipList items={p.tips} />
      </SectionShell>

      <CtaBand
        eyebrow={p.cta.eyebrow}
        title={p.cta.title}
        text={p.cta.text}
        image="/images/categories/tour.jpg"
        actions={p.cta.actions}
      />
    </>
  );
}
