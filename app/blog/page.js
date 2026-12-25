import PageHero from '@/components/PageHero';
import PostCard from '@/components/PostCard';
import Reveal from '@/components/Reveal';
import { SectionShell } from '@/components/Content';
import { getPosts } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export const revalidate = 600;

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t('pages.blog.metaTitle'),
    description: t('pages.blog.metaDescription'),
    path: '/blog',
    locale,
  });
}

export default async function BlogPage() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  const posts = await getPosts(locale);
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero
        eyebrow={t('pages.blog.eyebrow')}
        title={t('pages.blog.title')}
        intro={t('pages.blog.intro')}
        image="/images/ghats/goda-park-ghat.jpg"
        imageAlt={t('pages.blog.imageAlt')}
        crumbs={[{ name: t('pages.blog.crumb'), path: '/blog' }]}
      />
      <SectionShell tone="cream">
        <div className="grid grid--3">
          {sorted.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.08}>
              <PostCard post={p} />
            </Reveal>
          ))}
        </div>
      </SectionShell>
    </>
  );
}
