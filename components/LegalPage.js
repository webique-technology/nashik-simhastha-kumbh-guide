import PageHero from './PageHero';

/** Simple long-form page for legal text. `sections` = [{ heading, body: [paragraphs] }] */
export default function LegalPage({ title, intro, path, updated, sections }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} intro={intro} crumbs={[{ name: title, path }]} meta={[`Last updated: ${updated}`]} />
      <section className="section section--cream section--tight">
        <div className="container container--narrow">
          <article className="post-body prose-rich">
            {sections.map((s) => (
              <div key={s.heading}>
                <h2>{s.heading}</h2>
                {s.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
