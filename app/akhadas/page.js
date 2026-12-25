import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { ArticleLayout, Block, Callout, FactGrid, RelatedPages, TipList } from '@/components/Content';
import { buildMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t('pages.akhadas.metaTitle'),
    description: t('pages.akhadas.metaDescription'),
    path: '/akhadas',
    locale,
  });
}

export default function AkhadasPage() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const p = dict.pages.akhadas;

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
          { name: p.crumb, path: '/akhadas' },
        ]}
        meta={p.meta}
      />
      <ArticleLayout toc={p.toc}>
        <Block id="what" eyebrow={p.whatEyebrow} title={p.whatTitle}>
          {p.whatBody.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <FactGrid items={p.facts} />
        </Block>

        <section className="block">
          <div id="list" className="anchor" />
          <p className="eyebrow">{p.listEyebrow}</p>
          <h2 className="block__title">{p.listTitle}</h2>
          <div className="grid grid--3" style={{ marginTop: 10 }}>
            {p.akhadas.map((a, i) => (
              <Reveal key={a.name} delay={(i % 3) * 0.06}>
                <article className="akhada" style={{ '--a-color': a.color }}>
                  <span className="akhada__sect">{a.sect}</span>
                  <h3>{a.name}</h3>
                  <p>{a.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <Block id="structure" eyebrow={p.structureEyebrow} title={p.structureTitle} image="/images/pages/kumbh-crowd.jpg" imageAlt={p.structureImageAlt}>
          {p.structureBody.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </Block>

        <Block id="naga" eyebrow={p.nagaEyebrow} title={p.nagaTitle}>
          {p.nagaBody.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </Block>

        <Block id="nashik" eyebrow={p.nashikEyebrow} title={p.nashikTitle}>
          {p.nashikBody.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <Callout title={p.nashikCalloutTitle}>{p.nashikCalloutBody}</Callout>
        </Block>

        <Block id="etiquette" eyebrow={p.etiquetteEyebrow} title={p.etiquetteTitle}>
          <TipList items={p.etiquetteTips} />
        </Block>
      </ArticleLayout>
      <RelatedPages items={p.related} />
    </>
  );
}
