import Link from 'next/link';
import SmartImage from './SmartImage';
import TiltCard from './TiltCard';

export function formatDate(iso) {
  return new Date(`${iso}T00:00:00+05:30`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function PostCard({ post }) {
  return (
    <TiltCard className="tilt" max={5}>
      <Link href={`/blog/${post.slug}`} className="post-card">
        <SmartImage src={post.image} alt={post.title} ratio="16 / 10" sizes="(max-width: 768px) 100vw, 380px" />
        <span className="post-card__body">
          <span className="post-card__meta">
            <span>{post.category}</span>
            <span>·</span>
            <span>{formatDate(post.date)}</span>
            <span>·</span>
            <span>{post.readMins} min read</span>
          </span>
          <h3>{post.title}</h3>
          <p>{post.excerpt}</p>
          <span className="link-strong">Read article →</span>
        </span>
      </Link>
    </TiltCard>
  );
}
