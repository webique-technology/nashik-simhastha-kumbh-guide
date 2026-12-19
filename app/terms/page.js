import LegalPage from '@/components/LegalPage';
import { buildMetadata } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = buildMetadata({
  title: 'Terms of Use',
  description: `Terms of use for ${SITE.name}.`,
  path: '/terms',
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      path="/terms"
      updated="November 2026"
      intro="Please read these terms before using the site."
      sections={[
        { heading: 'Independent information portal', body: [`${SITE.name} is an independent, privately run website. It is not an official website of, nor affiliated with, any government authority or the Kumbh Mela administration.`] },
        { heading: 'Accuracy of information', body: ['We work hard to keep dates, routes, rules and listings accurate, but details can change at short notice. Always confirm important information with official sources before you travel. We are not liable for losses arising from reliance on the content of this site.'] },
        { heading: 'Business listings', body: ['Listings are provided by businesses or compiled from public information. A listing is not an endorsement. Any booking or payment is a contract between you and the business. Please verify the provider before paying.'] },
        { heading: 'Acceptable use', body: ['Do not misuse the site, submit false information, attempt to disrupt the service, or copy content in bulk without permission.'] },
        { heading: 'Content and photos', body: ['Text on this site is ours unless stated. Some photographs are used under Creative Commons licences; see the Photo Credits page for authors and licences.'] },
        { heading: 'Changes', body: ['We may update these terms from time to time. Continued use of the site means you accept the current terms.'] },
      ]}
    />
  );
}
