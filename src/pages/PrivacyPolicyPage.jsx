import PageHeader from '../components/PageHeader';
import { FIRM_INFO } from '../data/firmInfo';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const POLICY_SECTIONS = [
  {
    title: '1. Information We Collect',
    body: 'When you submit an enquiry, consultation request, or appointment form on this website, we collect only the contact details and brief description you voluntarily provide (such as your name, mobile number, email address, and preferred scheduling details).',
  },
  {
    title: '2. Purpose',
    body: 'Information collected is used solely to respond to your enquiry, coordinate appointment scheduling, and communicate office logistics.',
  },
  {
    title: '3. Confidentiality',
    body: 'JM LAW FIRM respects client and visitor confidentiality. However, please do not transmit confidential documents or sensitive personal records through public website forms before a formal advocate-client engagement is established.',
  },
  {
    title: '4. Information Sharing',
    body: 'We do not sell, rent, or trade your personal information to third parties. Information may be disclosed only where required by law or court order.',
  },
  {
    title: '5. Data Security',
    body: 'Reasonable administrative and technical safeguards are maintained to protect submitted contact details against unauthorized access or disclosure.',
  },
  {
    title: '6. Third-Party Services',
    body: 'This website may include third-party embeds such as map services or font providers, which operate under their respective privacy policies.',
  },
  {
    title: '7. Policy Updates',
    body: 'JM LAW FIRM may update this Privacy Policy periodically. Updated versions will be posted on this page with a revised effective date.',
  },
  {
    title: '8. Contact',
    body: `For questions regarding this Privacy Policy, please contact our office at ${FIRM_INFO.phoneDisplay} or ${FIRM_INFO.email}.`,
  },
];

export default function PrivacyPolicyPage() {
  useDocumentTitle(
    'Privacy Policy – JM LAW FIRM | Legal Services in Tamil Nadu',
    'Privacy Policy for JM LAW FIRM outlining information collection, confidentiality, and data protection practices.'
  );

  return (
    <>
      <PageHeader
        title="Privacy Policy"
        subtitle="Effective Date: 2026"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
      />

      <section className="py-section px-gutter-lg bg-light-surface">
        <div className="max-w-4xl mx-auto bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-xl flex flex-col gap-gutter-lg">
          {POLICY_SECTIONS.map((section) => (
            <div key={section.title} className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-sm text-deep-navy">{section.title}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">{section.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
