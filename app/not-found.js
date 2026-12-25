import Link from 'next/link';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export async function generateMetadata() {
  const t = createTranslator(getDictionary(getServerLocale()));
  return { title: t('notFound.metaTitle'), robots: { index: false } };
}

export default function NotFound() {
  const t = createTranslator(getDictionary(getServerLocale()));
  return (
    <section className="page-hero">
      <div className="container center">
        <p className="eyebrow">404</p>
        <h1 className="page-hero__title">{t('notFound.title')}</h1>
        <p className="page-hero__intro">{t('notFound.intro')}</p>
        <div className="btn-row">
          <Link href="/" className="btn btn--primary">{t('notFound.goHome')}</Link>
          <Link href="/services" className="btn btn--outline">{t('notFound.browseServices')}</Link>
        </div>
      </div>
    </section>
  );
}
