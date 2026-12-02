import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { PRACTICE_AREA_PAGES } from '../data/practiceAreas';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function PracticeAreaDetailPage({ areaKey }) {
  const data = PRACTICE_AREA_PAGES[areaKey];

  useDocumentTitle(data.metaTitle, data.metaDescription);

  return (
    <>
      <PageHeader
        title={data.title}
        subtitle={data.subtitle}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Areas of Practice', to: '/areas-of-practice' },
          { label: data.title },
        ]}
      />

      <section className="py-section px-gutter-lg bg-light-surface">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-xl flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-deep-navy">
                {data.sectionHeading}
              </h2>
              <div className="w-16 h-0.5 bg-muted-gold" aria-hidden="true"></div>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {data.intro}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm">
                {data.items.map((item) => (
                  <div
                    key={item.title}
                    className={`flex items-start gap-gutter-sm ${
                      item.fullWidth ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <span
                      className="material-symbols-outlined text-muted-gold text-title-md mt-0.5"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <div>
                      <h3 className="font-title text-title-md text-deep-navy">{item.title}</h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 flex flex-col gap-gutter-lg">
            <div className="bg-deep-navy text-light-on-primary rounded p-gutter-xl border border-muted-gold flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-sm text-light-on-primary">
                {data.sidebarTitle}
              </h2>
              <p className="font-body text-body-sm text-light-primary-container">
                {data.sidebarText}
              </p>
              <Link
                to="/book-appointment"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded border border-muted-gold text-light-on-primary font-label text-label-lg hover:bg-navy-mid transition-colors duration-state-change"
              >
                Book an Appointment
              </Link>
            </div>

            {data.relatedAreas && data.relatedAreas.length > 0 && (
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-sm">
                <h3 className="font-title text-title-md text-deep-navy">Related Practice Areas</h3>
                {data.relatedAreas.map((related, idx) => {
                  const isLast = idx === data.relatedAreas.length - 1;
                  return (
                    <Link
                      key={related.to}
                      to={related.to}
                      className={`font-body text-body-sm text-light-on-surface-variant hover:text-deep-navy flex items-center justify-between py-1 ${
                        isLast ? '' : 'border-b border-light-outline-variant'
                      }`}
                    >
                      <span>{related.label}</span>
                      <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                        chevron_right
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
