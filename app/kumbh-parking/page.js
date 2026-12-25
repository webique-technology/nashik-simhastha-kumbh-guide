import PageHero from '@/components/PageHero';
import { ArticleLayout, Block, Callout, DataTable, FactGrid, RelatedPages, TipList } from '@/components/Content';
import { buildMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t('pages.parking.metaTitle'),
    description: t('pages.parking.metaDescription'),
    path: '/kumbh-parking',
    locale,
  });
}

export default function ParkingPage() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const p = dict.pages.parking;

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        intro={p.intro}
        image="/images/pages/parking.jpg"
        imageAlt={p.imageAlt}
        crumbs={[
          { name: p.parentCrumb, path: '/quick-guide' },
          { name: p.crumb, path: '/kumbh-parking' },
        ]}
        meta={p.meta}
      />
      <ArticleLayout toc={p.toc}>
        <Block id="how" eyebrow={p.howEyebrow} title={p.howTitle}>
          {p.howBody.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <FactGrid items={p.facts} />
          <Callout title={p.howCalloutTitle}>{p.howCalloutBody}</Callout>
        </Block>

        <Block id="corridors" eyebrow={p.corridorsEyebrow} title={p.corridorsTitle}>
          <DataTable columns={p.tableColumns} rows={p.tableRows} />
        </Block>

        <Block id="trimbak" eyebrow={p.trimbakEyebrow} title={p.trimbakTitle}>
          {p.trimbakBody.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </Block>

        <Block id="rules" eyebrow={p.rulesEyebrow} title={p.rulesTitle}>
          <TipList items={p.rulesTips} />
          <Callout tone="red" icon="alert" title={p.rulesCalloutTitle}>
            {p.rulesCalloutBody}
          </Callout>
        </Block>

        <Block id="two-wheelers" eyebrow={p.twoWheelersEyebrow} title={p.twoWheelersTitle}>
          {p.twoWheelersBody.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </Block>
      </ArticleLayout>
      <RelatedPages items={p.related} />
    </>
  );
}
