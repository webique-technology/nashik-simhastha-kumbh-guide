import Link from 'next/link';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="container center">
        <p className="eyebrow">404</p>
        <h1 className="page-hero__title">This page could not be found</h1>
        <p className="page-hero__intro">The page may have moved. Try our services or search.</p>
        <div className="btn-row">
          <Link href="/" className="btn btn--primary">Go Home</Link>
          <Link href="/services" className="btn btn--outline">Browse Services</Link>
        </div>
      </div>
    </section>
  );
}
