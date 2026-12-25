import LegalPage from '@/components/LegalPage';
import { buildMetadata } from '@/lib/seo';
import { getSite } from '@/lib/site';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  const site = getSite(locale);
  return buildMetadata({
    title: t('pages.terms.metaTitle'),
    description: t('pages.terms.metaDescription', { siteName: site.name }),
    path: '/terms',
    locale,
  });
}

export default function TermsPage() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const p = dict.pages.terms;
  const site = getSite(locale);

  const sections = p.sections.map((s) => ({
    heading: s.heading,
    body: s.body.map((line) => line.replace('{siteName}', site.name)),
  }));

  return (
    <LegalPage
      title={p.title}
      path="/terms"
      updated={p.updated}
      intro={p.intro}
      sections={sections}
    />
  );
}
