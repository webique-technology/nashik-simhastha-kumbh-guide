import PageHero from '@/components/PageHero';
import JsonLd from '@/components/JsonLd';
import { ArticleLayout, Block, Callout, FactGrid, RelatedPages, TipList } from '@/components/Content';
import { getSnanDates } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { kumbhEventSchema } from '@/lib/schema';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export const revalidate = 600;

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t('pages.amritSnan.metaTitle'),
    description: t('pages.amritSnan.metaDescription'),
    path: '/amrit-snan',
    locale,
  });
}

export default async function AmritSnanPage() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const p = dict.pages.amritSnan;
  const snan = await getSnanDates(locale);

  return (
    <>
      <JsonLd data={kumbhEventSchema(snan, locale)} />
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        intro={p.intro}
        image="/images/ghats/ramkund.jpg"
        imageAlt={p.imageAlt}
        crumbs={[
          { name: p.parentCrumb, path: '/about-kumbh' },
          { name: p.crumb, path: '/amrit-snan' },
        ]}
      />

      <ArticleLayout toc={p.toc}>
        <Block id="meaning" eyebrow={p.meaningEyebrow} title={p.meaningTitle} image="/images/pages/sadhus.jpg" imageAlt={p.meaningImageAlt}>
          {p.meaningBody.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </Block>

        <Block id="two-hearts" eyebrow={p.twoHeartsEyebrow} title={p.twoHeartsTitle}>
          <FactGrid items={p.facts} />
        </Block>

        <Block id="ritual" eyebrow={p.ritualEyebrow} title={p.ritualTitle} image="/images/ghats/goda-park-ghat.jpg" imageAlt={p.ritualImageAlt} flip>
          <TipList icon="om" items={p.ritualTips} />
        </Block>

        <Block id="safety" eyebrow={p.safetyEyebrow} title={p.safetyTitle}>
          <TipList items={p.safetyTips} />
          <Callout tone="red" icon="alert" title={p.safetyCalloutTitle}>
            {p.safetyCalloutBody}
          </Callout>
        </Block>
      </ArticleLayout>
      <RelatedPages items={p.related} />
    </>
  );
}
