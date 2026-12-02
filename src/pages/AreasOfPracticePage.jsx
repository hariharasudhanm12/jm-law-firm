import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { PRACTICE_AREAS_OVERVIEW } from '../data/practiceAreas';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const LITIGATION_FORUMS = [
  { icon: 'account_balance', name: 'District Courts' },
  { icon: 'family_restroom', name: 'Family Courts' },
  { icon: 'gavel', name: 'Sessions Courts' },
  { icon: 'verified_user', name: 'Consumer Commissions' },
  { icon: 'directions_car', name: 'MACT Tribunals' },
  { icon: 'work', name: 'Labour Courts' },
  { icon: 'balance', name: 'Madras High Court' },
  { icon: 'balance', name: 'Madurai Bench' },
];

export default function AreasOfPracticePage() {
  useDocumentTitle(
    'Areas of Practice – JM LAW FIRM | Legal Services in Tamil Nadu',
    'Explore JM LAW FIRM practice areas across civil, criminal, family, property, corporate, consumer, and statutory matters in Tamil Nadu.'
  );

  return (
    <>
      <PageHeader
        title="Areas of Practice"
        subtitle="Dedicated legal advisory, drafting, and courtroom representation across civil, criminal, family, property, corporate, and statutory matters."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Areas of Practice' }]}
      />

      {/* All Practice Areas Grid */}
      <section className="py-section px-gutter-lg bg-light-surface">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {PRACTICE_AREAS_OVERVIEW.map((area) => (
            <article
              key={area.id}
              className="bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md h-full"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="w-11 h-11 rounded bg-navy-tint flex items-center justify-center text-deep-navy">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    {area.icon}
                  </span>
                </div>
                <h2 className="font-headline text-headline-sm text-deep-navy">
                  {area.overviewTitle}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {area.overviewDescription}
                </p>
              </div>
              <footer className="pt-gutter-sm border-t border-light-outline-variant">
                <Link
                  to={area.to}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-deep-navy hover:text-gold-dark"
                >
                  <span>Learn More</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </footer>
            </article>
          ))}
        </div>
      </section>

      {/* Court Appearance & Litigation Section */}
      <section className="py-section px-gutter-lg bg-light-surface-container border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-gold-dark uppercase tracking-wider">
              Jurisdiction
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
              Court Appearance &amp; Litigation
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              JM LAW FIRM represents clients across the following courts, commissions, and tribunals
              in Tamil Nadu:
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            {LITIGATION_FORUMS.map((forum) => (
              <div
                key={forum.name}
                className="bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-md flex items-center gap-gutter-sm"
              >
                <span className="material-symbols-outlined text-muted-gold" aria-hidden="true">
                  {forum.icon}
                </span>
                <span className="font-title text-title-md text-deep-navy">{forum.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
