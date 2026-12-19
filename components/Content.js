import Link from 'next/link';
import Icon from './Icon';
import Reveal from './Reveal';
import SmartImage from './SmartImage';
import TiltCard from './TiltCard';

/** Two-column article: sticky table of contents on the left, content on the right. */
export function ArticleLayout({ toc = [], children, aside }) {
  return (
    <section className="section section--cream section--tight">
      <div className="container article-layout">
        <aside className="toc" aria-label="On this page">
          <div className="toc__card">
            <p className="toc__title">On this page</p>
            <ol>
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`}>{t.label}</a>
                </li>
              ))}
            </ol>
          </div>
          {aside}
        </aside>
        <div className="article">{children}</div>
      </div>
    </section>
  );
}

export function Block({ id, eyebrow, title, children, image, imageAlt, flip = false }) {
  return (
    <Reveal as="section" className={`block ${image ? 'block--media' : ''} ${flip ? 'block--flip' : ''}`}>
      <div id={id} className="anchor" />
      <div className="block__copy">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        {title && <h2 className="block__title">{title}</h2>}
        <div className="prose-rich">{children}</div>
      </div>
      {image && (
        <div className="block__media">
          <SmartImage src={image} alt={imageAlt || title} ratio="4 / 3" sizes="(max-width: 900px) 100vw, 420px" />
        </div>
      )}
    </Reveal>
  );
}

export function FactGrid({ items }) {
  return (
    <div className="facts">
      {items.map((f) => (
        <div className="fact" key={f.label}>
          <span className="fact__icon">
            <Icon name={f.icon || 'info'} size={22} />
          </span>
          <span className="fact__value">{f.value}</span>
          <span className="fact__label">{f.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map((t) => (
        <li key={t.title} className="timeline__item">
          <span className="timeline__when">{t.when}</span>
          <div className="timeline__body">
            <h3>{t.title}</h3>
            <p>{t.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function DataTable({ columns, rows, caption }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        {caption && <caption>{caption}</caption>}
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((cell, j) => (
                <td key={j} data-label={columns[j]}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Callout({ tone = 'saffron', icon = 'info', title, children }) {
  return (
    <div className={`callout callout--${tone}`}>
      <span className="callout__icon">
        <Icon name={icon} size={22} />
      </span>
      <div>
        {title && <strong className="callout__title">{title}</strong>}
        <div>{children}</div>
      </div>
    </div>
  );
}

export function TipList({ items, icon = 'check' }) {
  return (
    <ul className="tips">
      {items.map((t) => (
        <li key={typeof t === 'string' ? t : t.title}>
          <span className="tips__icon">
            <Icon name={icon} size={16} sw={2.2} />
          </span>
          {typeof t === 'string' ? (
            <span>{t}</span>
          ) : (
            <span>
              <strong>{t.title}</strong> {t.text}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function LinkCards({ items, cols = 3 }) {
  return (
    <div className={`grid grid--${cols}`}>
      {items.map((it, i) => (
        <Reveal key={it.href + it.title} delay={(i % 3) * 0.08}>
          <TiltCard className="tilt" max={6}>
            <Link href={it.href} className="link-card">
              {it.image && (
                <SmartImage src={it.image} alt={it.title} ratio="16 / 10" sizes="(max-width: 768px) 100vw, 380px" className="link-card__media" />
              )}
              <span className="link-card__body">
                {it.icon && (
                  <span className="link-card__icon">
                    <Icon name={it.icon} size={22} />
                  </span>
                )}
                {it.kicker && <span className="link-card__kicker">{it.kicker}</span>}
                <span className="link-card__title">{it.title}</span>
                {it.text && <span className="link-card__text">{it.text}</span>}
                <span className="link-card__more">{it.cta || 'Read more'} →</span>
              </span>
            </Link>
          </TiltCard>
        </Reveal>
      ))}
    </div>
  );
}

export function CtaBand({ eyebrow, title, text, actions = [], image = '/images/home/hero-ghat.jpg' }) {
  return (
    <section className="section section--white section--tight">
      <div className="container">
        <Reveal>
          <div className="cta-band">
            <SmartImage src={image} alt="" ratio="auto" className="cta-band__bg" sizes="100vw" />
            <div className="cta-band__content">
              {eyebrow && <p className="eyebrow eyebrow--light">{eyebrow}</p>}
              <h2 className="cta-band__title">{title}</h2>
              {text && <p>{text}</p>}
              <div className="btn-row">
                {actions.map((a, i) => (
                  <Link key={a.href} href={a.href} className={`btn ${i === 0 ? 'btn--gold' : 'btn--ghost'}`}>
                    {a.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function SectionShell({ id, tone = 'white', eyebrow, title, text, children, narrow = false }) {
  return (
    <section id={id} className={`section section--${tone}`}>
      <div className={`container ${narrow ? 'container--narrow' : ''}`}>
        {(eyebrow || title) && (
          <Reveal className="section-heading section-heading--center">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {title && <h2 className="h2">{title}</h2>}
            {text && <p className="lead">{text}</p>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

export function RelatedPages({ title = 'Continue planning', items }) {
  return (
    <SectionShell tone="peach" eyebrow="Keep exploring" title={title}>
      <LinkCards items={items} />
    </SectionShell>
  );
}
