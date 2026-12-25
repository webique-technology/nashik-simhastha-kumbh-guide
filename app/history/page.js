import PageHero from '@/components/PageHero';
import { ArticleLayout, Block, Callout, FactGrid, RelatedPages, Timeline } from '@/components/Content';
import { buildMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t('pages.history.metaTitle'),
    description: t('pages.history.metaDescription'),
    path: '/history',
    locale,
  });
}

export default function HistoryPage() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const p = dict.pages.history;

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        intro={p.intro}
        image="/images/pages/kumbh-crowd.jpg"
        imageAlt={p.imageAlt}
        crumbs={[
          { name: p.parentCrumb, path: '/about-kumbh' },
          { name: p.crumb, path: '/history' },
        ]}
        meta={p.meta}
      />
      <ArticleLayout toc={p.toc}>
        <Block id="origin" eyebrow={p.originEyebrow} title={p.originTitle} image="/images/pages/sadhus.jpg" imageAlt={p.originImageAlt}>
          {p.originBody.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </Block>

        <Block id="four-sites" eyebrow={p.fourSitesEyebrow} title={p.fourSitesTitle}>
          <p>{p.fourSitesIntro}</p>
          <FactGrid items={p.fourSites} />
        </Block>

        <Block id="nashik" eyebrow={p.nashikEyebrow} title={p.nashikTitle} image="/images/ghats/ramkund.jpg" imageAlt={p.nashikImageAlt} flip>
          {p.nashikBody.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <Callout title={p.nashikCalloutTitle}>{p.nashikCalloutBody}</Callout>
        </Block>

        <Block id="records" eyebrow={p.recordsEyebrow} title={p.recordsTitle}>
          {p.recordsBody.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </Block>

        <Block id="timeline" eyebrow={p.timelineEyebrow} title={p.timelineTitle}>
          <Timeline items={p.timeline} />
        </Block>

        <Block id="modern" eyebrow={p.modernEyebrow} title={p.modernTitle}>
          {p.modernBody.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </Block>
      </ArticleLayout>
      <RelatedPages items={p.related} />
    </>
  );
}
