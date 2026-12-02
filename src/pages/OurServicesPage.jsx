import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const SERVICE_TABS = [
  {
    id: 'legal-services',
    label: 'Legal Services',
    heading: 'Legal Advice, Notices & Documentation',
    description:
      'Pre-litigation legal advice, formal statutory and demand notices, reply notices, title scrutiny, and drafting of binding legal instruments.',
  },
  {
    id: 'court-appearance',
    label: 'Court Appearance',
    heading: 'Representation Before Courts & Tribunals',
    description:
      'Regular appearance and advocacy before District Courts, Family Courts, Sessions Courts, Consumer Commissions, MACT, Labour Courts, and the Madras High Court (Chennai & Madurai Bench).',
  },
  {
    id: 'litigation-appeals',
    label: 'Litigation & Appeals',
    heading: 'Trial Litigation, Revisions & Appellate Advocacy',
    description:
      'End-to-end trial conduct, cross-examination, interim applications, first and second appeals, revision petitions, and constitutional writ remedies.',
  },
];

const DEDICATED_SERVICES = [
  {
    id: 'cheque-bounce',
    icon: 'receipt_long',
    title: 'Cheque Bounce (Sec. 138 NI Act)',
    description:
      'Drafting statutory demand notices within limitation, filing Section 138 complaints before Magistrate Courts, and defending accused parties in dishonour proceedings.',
  },
  {
    id: 'mact',
    icon: 'directions_car',
    title: 'Motor Accident Claims (MACT)',
    description:
      'Filing and conducting claim petitions before Motor Accident Claims Tribunals for injury and fatal accident compensation, including Lok Adalat and appellate matters.',
  },
  {
    id: 'labour',
    icon: 'work',
    title: 'Labour & Employment',
    description:
      'Industrial disputes, wrongful termination claims, wage and gratuity matters, domestic enquiry guidance, and representation before Labour Courts.',
  },
  {
    id: 'cyber-crime',
    icon: 'security',
    title: 'Cyber Crime',
    description:
      'Legal assistance in online financial fraud, bank account de-freezing applications, identity theft, and proceedings under the Information Technology Act.',
  },
  {
    id: 'drafting',
    icon: 'edit_document',
    title: 'Legal Drafting',
    description:
      'Precision drafting of affidavits, commercial agreements, lease and rental deeds, Power of Attorney (General & Special), wills, and legal notices.',
  },
  {
    id: 'high-court',
    icon: 'account_balance',
    title: 'High Court Cases',
    description:
      'Writ petitions, Criminal Original Petitions (Crl.O.P.), civil and criminal appeals and revisions, regular & anticipatory bail, quashing petitions, and habeas corpus.',
  },
];

export default function OurServicesPage() {
  const [activeTab, setActiveTab] = useState(SERVICE_TABS[0].id);

  useDocumentTitle(
    'Our Services – JM LAW FIRM | Legal Services in Tamil Nadu',
    'Advisory, documentation, court appearance, and specialized statutory representation across Tamil Nadu.'
  );

  const currentTab = SERVICE_TABS.find((t) => t.id === activeTab) || SERVICE_TABS[0];

  return (
    <>
      <PageHeader
        title="Our Services"
        subtitle="Advisory, documentation, court appearance, and specialized statutory representation across Tamil Nadu."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Services' }]}
      />

      {/* Tabbed Service Overview */}
      <section className="py-section px-gutter-lg bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-gutter-lg">
            <div
              role="tablist"
              aria-label="Service categories"
              className="flex flex-wrap gap-gutter-sm border-b border-light-outline-variant"
            >
              {SERVICE_TABS.map((tab) => {
                const isSelected = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${tab.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-gutter-lg py-3 font-label text-label-lg border-b-2 transition-colors duration-state-change ${
                      isSelected
                        ? 'text-deep-navy border-muted-gold bg-light-surface rounded-t'
                        : 'text-light-on-surface-variant border-transparent hover:text-deep-navy'
                    }`}
                  >
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`panel-${currentTab.id}`}
              aria-labelledby={`tab-${currentTab.id}`}
              tabIndex={0}
              className="bg-light-surface border border-light-outline-variant rounded p-gutter-xl"
            >
              <h2 className="font-headline text-headline-sm text-deep-navy mb-2">
                {currentTab.heading}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                {currentTab.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Service Cards */}
      <section className="py-section px-gutter-lg bg-light-surface">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {DEDICATED_SERVICES.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-xl flex flex-col gap-gutter-sm h-full"
            >
              <span className="material-symbols-outlined text-headline-md text-muted-gold" aria-hidden="true">
                {service.icon}
              </span>
              <h2 className="font-headline text-headline-sm text-deep-navy">{service.title}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
