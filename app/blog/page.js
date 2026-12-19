import PageHero from '@/components/PageHero';
import PostCard from '@/components/PostCard';
import Reveal from '@/components/Reveal';
import { SectionShell } from '@/components/Content';
import posts from '@/data/blog.json';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Nashik Kumbh Mela Blog: Guides, Tips and Pilgrim Stories',
  description: 'Guides, packing lists, darshan tips and planning advice for the Nashik Simhastha Kumbh Mela 2027.',
  path: '/blog',
});

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero
        eyebrow="Plan Your Visit · Blog"
        title="Kumbh Mela Blog"
        intro="Practical guides, packing lists and darshan tips from our local team in Nashik."
        image="/images/ghats/goda-park-ghat.jpg"
        imageAlt="Godavari riverfront in Nashik"
        crumbs={[{ name: 'Blog', path: '/blog' }]}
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
