import LegalPage from '@/components/LegalPage';
import { buildMetadata } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = buildMetadata({
  title: 'Privacy Policy',
  description: `How ${SITE.name} collects, uses and protects your information.`,
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy"
      updated="November 2026"
      intro="How we collect, use and protect the information you share with us."
      sections={[
        { heading: 'Information we collect', body: ['When you submit a form (contact, enquiry, business listing or QR band request) we collect the details you enter, such as your name, phone number, email, address and family details.', 'We also collect basic, anonymous usage data (pages visited, device type) to improve the site.'] },
        { heading: 'How we use it', body: ['To respond to your enquiries, process QR band requests, connect you with the service providers you ask about, and improve our content.', 'We do not sell your personal information.'] },
        { heading: 'Sharing', body: ['We share enquiry details only with the specific business you contact, or with service partners needed to fulfil your request (for example, delivery of a QR band). We may disclose information where required by law.'] },
        { heading: 'Cookies', body: ['We use essential cookies and privacy-friendly analytics. You can block cookies in your browser settings; the site will still work.'] },
        { heading: 'Data retention and your rights', body: ['We keep form data only as long as needed for the purpose it was collected. You can ask us to access, correct or delete your information at any time.'] },
        { heading: 'Contact', body: [`For privacy questions, email ${SITE.email} or call ${SITE.phone}.`] },
      ]}
    />
  );
}
