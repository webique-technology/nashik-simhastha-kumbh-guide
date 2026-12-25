import PageHero from '@/components/PageHero';
import { CtaBand, LinkCards, SectionShell, TipList } from '@/components/Content';
import { buildMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t('pages.entertainment.metaTitle'),
    description: t('pages.entertainment.metaDescription'),
    path: '/entertainment',
    locale,
  });
}

export default function EntertainmentPage() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const p = dict.pages.entertainment;

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        intro={p.intro}
        image="/images/attractions/sula-vineyards.jpg"
        imageAlt={p.imageAlt}
        crumbs={[
          { name: p.parentCrumb, path: '/attractions' },
          { name: p.crumb, path: '/entertainment' },
        ]}
        meta={p.meta}
      />
      <SectionShell tone="cream" eyebrow={p.ideasEyebrow} title={p.ideasTitle}>
        <LinkCards items={p.ideas} />
      </SectionShell>
      <SectionShell tone="white" eyebrow={p.tipsEyebrow} title={p.tipsTitle} narrow>
        <TipList items={p.tips} />
      </SectionShell>
      <CtaBand
        eyebrow={p.cta.eyebrow}
        title={p.cta.title}
        text={p.cta.text}
        image="/images/attractions/anjaneri.jpg"
        actions={p.cta.actions}
      />
    </>
  );
}
