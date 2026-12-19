import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import Icon from '@/components/Icon';
import LeadForm from '@/components/LeadForm';
import { PartnerBanner, CategoryChips, ServiceCard, groupCopy } from '@/components/ServiceListing';
import { getCategories, getCategory, getListings } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { itemListSchema } from '@/lib/schema';

export const revalidate = 600;

export async function generateStaticParams() {
  const cats = await getCategories();
  return cats.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }) {
  const cat = await getCategory(params.category);
  if (!cat) return { title: 'Not found', robots: { index: false } };
  return buildMetadata({ title: cat.seoTitle, description: cat.seoDescription, path: `/services/${cat.slug}` });
}

export default async function CategoryPage({ params }) {
  const cat = await getCategory(params.category);
  if (!cat) notFound();
  const [listings, allCats] = await Promise.all([getListings(cat.slug), getCategories()]);
  const siblings = allCats.filter((c) => c.group === cat.group);
  const copy = groupCopy(cat.group);

  // Featured first, then verified, then the rest (stable order otherwise).
  const rank = (l) => (l.featured ? 0 : l.verified ? 1 : 2);
  const sorted = [...listings].sort((a, b) => rank(a) - rank(b));

  return (
    <>
      <JsonLd
        data={itemListSchema(
          `${cat.name} for Nashik Kumbh Mela 2027`,
          listings.map((l) => ({ name: l.name, path: `/services/${l.category}/${l.slug}` }))
        )}
      />

      <PartnerBanner group={cat.group} image={cat.image} />

      <header className="listing-head">
        <div className="container">
          <Breadcrumbs
            items={[
              { name: copy.label, path: copy.allHref },
              { name: cat.name, path: `/services/${cat.slug}` },
            ]}
          />
          <h1 className="listing-head__title">{cat.name}</h1>
          <p className="listing-head__sub">
            Verified {copy.label.toLowerCase()} for Kumbh Mela 2027 · {listings.length}{' '}
            {listings.length === 1 ? 'listing' : 'listings'}
          </p>
          <p className="listing-head__note">
            <Icon name="info" size={14} />
            Listing details and prices are provided by the businesses and may change. Please confirm directly with the
            business before booking.
          </p>
        </div>
      </header>

      <CategoryChips group={cat.group} categories={siblings} active={cat.slug} />

      <section className="listing-body">
        <div className="container">
          {sorted.length === 0 ? (
            <p className="muted-p">No listings yet. Send an enquiry below and we will help you find one.</p>
          ) : (
            <div className="svc-grid">
              {sorted.map((l) => (
                <ServiceCard key={l.slug} item={l} category={cat} unit={l.priceUnit || copy.unit} />
              ))}
            </div>
          )}

          {/* <div className="listing-help" id="enquiry">
            <div className="listing-help__copy">
              <p className="eyebrow">Need help choosing?</p>
              <h2 className="h3">Tell us your dates</h2>
              <p>We will suggest the best {cat.name.toLowerCase()} options for your visit and share them on WhatsApp.</p>
            </div>
            <LeadForm
              type={`category-${cat.slug}`}
              subject={`${cat.name} enquiry`}
              fields={[
                { name: 'name', label: 'Your name', required: true },
                { name: 'phone', label: 'Phone number', type: 'tel', required: true },
                { name: 'message', label: 'Dates and requirements', type: 'textarea' },
              ]}
            />
          </div> */}
        </div>
      </section>
    </>
  );
}
