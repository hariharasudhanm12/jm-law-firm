import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { FIRM_INFO } from '../data/firmInfo';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const ADVOCATES = [
  { number: '01', name: 'J. Marikumar', qualification: 'B.Com., B.L.', role: 'Advocate' },
  { number: '02', name: 'R.Gunasundharan', qualification: 'M.A., B.L.', role: 'Advocate' },
  { number: '03', name: 'P.T. Shanmugasundaram', qualification: 'B.Sc., B.L.', role: 'Advocate' },
  { number: '04', name: 'R. Sankaranarayanan', qualification: 'B.A., B.L.', role: 'Advocate' },
  { number: '05', name: 'G. Chandra Prakash', qualification: 'B.A., LL.B.', role: 'Advocate' },
  { number: '06', name: 'P. Tamil Selvi', qualification: 'B.Sc., LL.B.', role: 'Advocate' },
  { number: '07', name: 'M. Janani', qualification: 'B.B.A., LL.B. (Hons.)', role: 'Advocate' },
  { number: '08', name: 'M. Vignesh', qualification: 'B.A., LL.B. (Hons.)', role: 'Advocate', overline: true }
];

export default function OurAdvocatesPage() {
  useDocumentTitle(
    'Our Advocates – JM LAW FIRM | Legal Services in Tamil Nadu',
    'Meet the advocates at JM LAW FIRM serving clients across courts and tribunals in Tamil Nadu.'
  );

  return (
    <>
      <PageHeader
        title="Our Advocates"
        subtitle="Legal professionals dedicated to justice, integrity and professional responsibility."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Advocates' }]}
      />

      {/* Advocates Vertical List View */}
      <section className="py-section px-gutter-lg bg-light-surface-container-low">
        <div className="max-w-5xl mx-auto">
          <ol className="divide-y divide-muted-gold/60 border-y border-muted-gold/60">
            {ADVOCATES.map((advocate) => (
              <li
                key={advocate.number}
                className="group relative px-gutter-lg py-gutter-lg hover:bg-light-surface transition-colors duration-state-change"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-1 bg-muted-gold opacity-0 group-hover:opacity-100 transition-opacity duration-state-change"
                ></span>
                <div className="flex flex-col md:flex-row md:items-center gap-gutter-sm md:gap-gutter-xl">
                  <span className="font-headline text-headline-md text-gold-dark tabular-nums shrink-0 md:w-12">
                    {advocate.number}
                  </span>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-gutter-xs sm:gap-gutter-md flex-1">
                    <h2 className="font-headline text-headline-sm text-deep-navy">
                      {advocate.name}
                    </h2>
                    <span
                      className={`font-body text-body-md text-light-on-surface-variant ${
                        advocate.overline ? 'overline decoration-2' : ''
                      }`}
                    >
                      {advocate.qualification}
                    </span>
                  </div>
                  <span className="font-label text-label-sm text-deep-navy uppercase tracking-widest md:text-right shrink-0">
                    {advocate.role}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Call-to-Action Band */}
      <section className="bg-deep-navy text-light-on-primary py-section px-gutter-lg border-t-2 border-muted-gold">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary">
              Need legal assistance?
            </h2>
            <p className="font-body text-body-md text-light-primary-container">
              Contact our office in Tamil Nadu by telephone or request a scheduled appointment.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href={FIRM_INFO.phoneHref}
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded border border-muted-gold text-light-on-primary font-mono text-mono-md hover:bg-navy-mid transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md text-muted-gold" aria-hidden="true">
                call
              </span>
              <span className="tabular-nums">{FIRM_INFO.phoneDisplay}</span>
            </a>
            <Link
              to="/book-appointment"
              className="inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-muted-gold text-light-on-secondary font-label text-label-lg hover:bg-gold-tint transition-colors duration-state-change"
            >
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
