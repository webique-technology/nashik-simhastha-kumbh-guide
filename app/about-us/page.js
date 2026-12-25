import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Icon from '@/components/Icon';
import { Block, CtaBand, SectionShell } from '@/components/Content';
import { buildMetadata } from '@/lib/seo';
import { getSite } from '@/lib/site';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t('pages.aboutUs.metaTitle'),
    description: t('pages.aboutUs.metaDescription'),
    path: '/about-us',
    locale,
  });
}

export default function AboutUsPage() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const p = dict.pages.aboutUs;
  const site = getSite(locale);

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        intro={p.intro}
        image="/images/ghats/ramkund.jpg"
        imageAlt={p.imageAlt}
        crumbs={[{ name: p.crumb, path: '/about-us' }]}
      />
      <section className="section section--cream section--tight">
        <div className="container container--narrow">
          <Block title={p.storyTitle} eyebrow={p.storyEyebrow}>
            {p.storyBody.map((para, i) => (
              <p key={i}>{para.replace('{siteName}', site.name)}</p>
            ))}
          </Block>
        </div>
      </section>
      <SectionShell tone="white" eyebrow={p.valuesEyebrow} title={p.valuesTitle}>
        <div className="grid grid--4">
          {p.values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.06}>
              <article className="mode">
                <span className="mode__icon">
                  <Icon name={v.icon} size={28} />
                </span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </SectionShell>
      <CtaBand
        eyebrow={p.cta.eyebrow}
        title={p.cta.title}
        text={p.cta.text}
        actions={p.cta.actions}
      />
    </>
  );
}
