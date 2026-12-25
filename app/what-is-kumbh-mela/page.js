import PageHero from '@/components/PageHero';
import { ArticleLayout, Block, Callout, FactGrid, RelatedPages, TipList } from '@/components/Content';
import { buildMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t('pages.whatIsKumbh.metaTitle'),
    description: t('pages.whatIsKumbh.metaDescription'),
    path: '/what-is-kumbh-mela',
    locale,
  });
}

export default function WhatIsKumbhPage() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const p = dict.pages.whatIsKumbh;

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        intro={p.intro}
        image="/images/pages/sadhus.jpg"
        imageAlt={p.imageAlt}
        crumbs={[
          { name: p.parentCrumb, path: '/about-kumbh' },
          { name: p.crumb, path: '/what-is-kumbh-mela' },
        ]}
        meta={p.meta}
      />
      <ArticleLayout toc={p.toc}>
        <Block id="meaning" eyebrow={p.meaningEyebrow} title={p.meaningTitle}>
          {p.meaningBody.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </Block>

        <Block id="types" eyebrow={p.typesEyebrow} title={p.typesTitle}>
          <FactGrid items={p.types} />
          <p style={{ marginTop: 18 }}>{p.typesOutro}</p>
        </Block>

        <Block id="rituals" eyebrow={p.ritualsEyebrow} title={p.ritualsTitle} image="/images/ghats/ramkund.jpg" imageAlt={p.ritualsImageAlt}>
          <TipList icon="om" items={p.rituals} />
        </Block>

        <Block id="who" eyebrow={p.whoEyebrow} title={p.whoTitle}>
          {p.whoBody.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </Block>

        <Block id="nashik-2027" eyebrow={p.nashikEyebrow} title={p.nashikTitle}>
          <FactGrid items={p.nashikFacts} />
          <Callout title={p.calloutTitle}>{p.calloutBody}</Callout>
        </Block>
      </ArticleLayout>
      <RelatedPages items={p.related} />
    </>
  );
}
