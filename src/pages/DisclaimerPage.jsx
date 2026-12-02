import PageHeader from '../components/PageHeader';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function DisclaimerPage() {
  useDocumentTitle(
    'Disclaimer & Terms – JM LAW FIRM | Legal Services in Tamil Nadu',
    'Legal disclaimer and terms of use for JM LAW FIRM issued in compliance with Rule 36 of the Bar Council of India Rules.'
  );

  return (
    <>
      <PageHeader
        title="Disclaimer & Terms"
        subtitle="Issued in compliance with Rule 36 of the Bar Council of India Rules."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Disclaimer' }]}
      />

      <section className="py-section px-gutter-lg bg-light-surface">
        <div className="max-w-4xl mx-auto flex flex-col gap-gutter-xl">
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-deep-navy">Legal Disclaimer</h2>
            <div className="w-16 h-0.5 bg-muted-gold" aria-hidden="true"></div>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              <strong>General Information Only:</strong> All content, practice descriptions, and
              materials published on this website are provided strictly for general informational
              purposes. Nothing on this website constitutes legal advice, a legal opinion, or a
              solicitation or advertisement of any kind.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              <strong>No Advocate-Client Relationship:</strong> Visiting this website, viewing its
              pages, sending an email, or submitting a consultation, contact, or appointment form
              does not create an advocate-client relationship between you and JM LAW FIRM.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              <strong>No Guarantee of Outcomes:</strong> Legal proceedings depend on the specific
              facts, evidence, and applicable law before the relevant court or tribunal. JM LAW FIRM
              makes no representations or guarantees regarding the outcome of any legal matter.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              <strong>No Responsibility for Independent Decisions:</strong> JM LAW FIRM accepts no
              responsibility or liability for any action taken or decision made solely on the basis
              of information contained on this website. Visitors should seek formal legal counsel
              based on their individual circumstances.
            </p>
          </div>

          <div
            id="terms"
            className="scroll-mt-24 bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-xl flex flex-col gap-gutter-md"
          >
            <h2 className="font-headline text-headline-md text-deep-navy">Terms of Use</h2>
            <div className="w-16 h-0.5 bg-muted-gold" aria-hidden="true"></div>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              By accessing this website, you confirm that you are seeking information about JM LAW
              FIRM of your own volition and agree not to misuse the website or its contact forms.
              All intellectual property in the text and layout belongs to JM LAW FIRM.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
