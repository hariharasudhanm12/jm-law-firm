import PageHeader from '../components/PageHeader';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const CORE_VALUES = [
  {
    icon: 'verified_user',
    title: 'Integrity and Honesty',
    description: 'Candid legal assessment and truthful representation in every matter.',
  },
  {
    icon: 'workspace_premium',
    title: 'Professional Excellence',
    description: 'Careful attention to statutory requirements, case law, and procedural accuracy.',
  },
  {
    icon: 'lock',
    title: 'Client Confidentiality',
    description: 'Strict protection of sensitive client facts, records, and privileged communications.',
  },
  {
    icon: 'visibility',
    title: 'Transparency',
    description: 'Clear communication regarding legal steps, filings, and hearing updates.',
  },
  {
    icon: 'fact_check',
    title: 'Accountability',
    description: 'Responsible handling of timelines, court appearances, and documentation.',
  },
  {
    icon: 'gavel',
    title: 'Respect for the Rule of Law',
    description: 'Adherence to judicial process, court decorum, and Bar Council regulations.',
  },
  {
    icon: 'balance',
    title: 'Commitment to Justice',
    description: 'Steadfast dedication to protecting the lawful rights of our clients.',
  },
];

const APPROACH_STEPS = [
  {
    step: 'Step 1',
    title: 'Initial Enquiry',
    description: 'Receive your enquiry and schedule a formal consultation slot.',
  },
  {
    step: 'Step 2',
    title: 'Initial Consultation',
    description: 'Understand your facts, concerns, and legal objectives in detail.',
  },
  {
    step: 'Step 3',
    title: 'Document Review',
    description: 'Verify records, deeds, contracts, notices, and court filings.',
  },
  {
    step: 'Step 4',
    title: 'Legal Assessment',
    description: 'Outline applicable law, remedies, jurisdiction, and next steps.',
  },
  {
    step: 'Step 5',
    title: 'Legal Assistance',
    description: 'Prepare notices, pleadings, petitions, or agreements.',
  },
  {
    step: 'Step 6',
    title: 'Case Proceedings',
    description: 'Represent the client before the relevant court or tribunal.',
  },
];

export default function AboutUsPage() {
  useDocumentTitle(
    'About Us – JM LAW FIRM | Legal Services in Tamil Nadu',
    "Learn about JM LAW FIRM's mission, vision, core values, and structured 6-step legal approach serving individuals, families, and businesses in Tamil Nadu."
  );

  return (
    <>
      <PageHeader
        title="About JM LAW FIRM"
        subtitle="A full-service legal practice based in Tamil Nadu, serving individuals, families, entrepreneurs, businesses, and organizations."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      {/* Who We Serve */}
      <section className="py-section px-gutter-lg bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm text-gold-dark uppercase tracking-wider">
              Who We Serve
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
              Dedicated Legal Counsel Across Tamil Nadu
            </h2>
            <div className="w-16 h-0.5 bg-muted-gold" aria-hidden="true"></div>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              JM LAW FIRM assists a diverse range of clients—including individuals, families,
              entrepreneurs, corporate enterprises, and institutional organizations—with practical
              legal advice, documentation, and representation before courts and tribunals in Tamil
              Nadu.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
              Our practice spans District Courts, Family Courts, Sessions Courts, Consumer
              Commissions, Motor Accident Claims Tribunals (MACT), Labour Courts, the Madras High
              Court, and its Madurai Bench.
            </p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-1 gap-gutter-md">
            <div className="bg-light-surface border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-deep-navy">Our Mission</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                To provide accessible, ethical, and well-prepared legal representation while guiding
                clients through legal procedures with clarity and dignity.
              </p>
            </div>
            <div className="bg-light-surface border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-deep-navy">Our Vision</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                To uphold the rule of law and remain a dependable legal institution known for
                thorough preparation, confidentiality, and professional integrity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-section px-gutter-lg bg-light-surface">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-gold-dark uppercase tracking-wider">
              Foundation
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
              Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {CORE_VALUES.map((item) => (
              <div
                key={item.title}
                className="bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs h-full"
              >
                <span className="material-symbols-outlined text-title-lg text-muted-gold" aria-hidden="true">
                  {item.icon}
                </span>
                <h3 className="font-title text-title-lg text-deep-navy">{item.title}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-section px-gutter-lg bg-light-surface-container border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-gold-dark uppercase tracking-wider">
              Methodology
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
              Our Approach
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {APPROACH_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs h-full"
              >
                <span className="font-label text-label-sm text-gold-dark uppercase">{item.step}</span>
                <h3 className="font-title text-title-lg text-deep-navy">{item.title}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
