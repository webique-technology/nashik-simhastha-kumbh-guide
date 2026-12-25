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
    title: t('pages.privacy.metaTitle'),
    description: t('pages.privacy.metaDescription', { siteName: site.name }),
    path: '/privacy',
    locale,
  });
}

export default function PrivacyPage() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const p = dict.pages.privacy;
  const site = getSite(locale);

  const sections = p.sections.map((s) => ({
    heading: s.heading,
    body: s.body.map((line) =>
      line
        .replace('{siteName}', site.name)
        .replace('{email}', site.email)
        .replace('{phone}', site.phone)
    ),
  }));

  return (
    <LegalPage
      title={p.title}
      path="/privacy"
      updated={p.updated}
      intro={p.intro}
      sections={sections}
    />
  );
}
