import { Link } from 'react-router-dom';
import { FIRM_INFO } from '../data/firmInfo';
import { PRACTICE_AREAS_OVERVIEW } from '../data/practiceAreas';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import headAdvocatePhoto from '../assets/head-advocate.jpg';
import heroLawChambers from '../assets/hero-law-chambers.jpg';
import OfficeGallery from '../components/OfficeGallery';

const HOW_WE_WORK_STEPS = [
  {
    step: 'Step 1',
    title: 'Initial Enquiry',
    description: 'Contact our office by phone, WhatsApp, or email to schedule an initial appointment.',
  },
  {
    step: 'Step 2',
    title: 'Initial Consultation',
    description: 'Discuss the factual background and timeline of your legal matter in confidence.',
  },
  {
    step: 'Step 3',
    title: 'Document Review',
    description: 'Careful examination of notices, deeds, agreements, FIRs, or court papers.',
  },
  {
    step: 'Step 4',
    title: 'Legal Assessment',
    description: 'Explanation of applicable legal provisions, jurisdiction, and procedural options.',
  },
  {
    step: 'Step 5',
    title: 'Legal Assistance',
    description: 'Drafting of legal notices, pleadings, petitions, or transactional documents.',
  },
  {
    step: 'Step 6',
    title: 'Case Proceedings',
    description: 'Filing and representation before the appropriate court, commission, or tribunal.',
  },
];

const COURTS_FORUMS = [
  'District Courts',
  'Family Courts',
  'Sessions Courts',
  'Consumer Commissions',
  'MACT',
  'Labour Courts',
  'Madras High Court',
  'Madurai Bench of Madras High Court',
];

// Toggle to show/hide the Hero and Welcome sections on the Home page.
const SHOW_HERO_AND_WELCOME = false;

export default function HomePage() {
  const { isTamil } = useLanguage();

  useDocumentTitle(
    'JM LAW FIRM – Legal Services in Tamil Nadu',
    'JM LAW FIRM – Committed to Justice. Dedicated to Your Rights. Full-service legal guidance and representation across Tamil Nadu courts and tribunals.'
  );

  return (
    <>
      {SHOW_HERO_AND_WELCOME && (
        <>
          {/* Hero Section */}
          <section className="relative overflow-hidden bg-deep-navy text-light-on-primary py-section px-gutter-lg border-b-2 border-muted-gold">
        <img
          src={heroLawChambers}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center jm-hero-zoom pointer-events-none select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-deep-navy/95 via-deep-navy/85 to-deep-navy/65"
        ></div>

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex items-center gap-gutter-sm">
              <span className="h-px w-8 bg-muted-gold" aria-hidden="true"></span>
              <span className="font-label text-label-sm text-muted-gold uppercase tracking-wider">
                Tamil Nadu, India
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              JM LAW FIRM – Your Rights. Our Commitment.
            </h1>
            <p className="font-body text-body-lg text-light-primary-container max-w-prose text-pretty">
              Committed to Justice. Dedicated to Your Rights. We provide professional legal
              services, strategic guidance, and representation across civil, criminal, family,
              property, corporate, and legal documentation matters throughout Tamil Nadu.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Link
                to="/our-services"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-muted-gold text-light-on-secondary font-label text-label-lg shadow-sm hover:bg-gold-tint active:scale-[0.98] transition-all duration-state-change"
              >
                <span>Explore Our Legal Services</span>
              </Link>
              <Link
                to="/contact-us"
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded border border-muted-gold bg-deep-navy/50 backdrop-blur-sm font-label text-label-lg text-light-on-primary hover:bg-navy-mid active:scale-[0.98] transition-all duration-state-change"
              >
                <span>Contact Our Office</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-navy-mid/85 backdrop-blur-md border border-muted-gold rounded p-gutter-xl shadow-2xl flex flex-col gap-gutter-md">
              <div className="w-14 h-14 rounded bg-deep-navy border border-muted-gold flex items-center justify-center text-muted-gold">
                <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
                  account_balance
                </span>
              </div>
              <h2 className="font-headline text-headline-sm text-light-on-primary">
                Institutional &amp; Courtroom Representation
              </h2>
              <p className="font-body text-body-md text-light-primary-container text-pretty">
                Structured legal assistance before District Courts, Family Courts, Sessions Courts,
                Consumer Commissions, MACT, Labour Courts, the Madras High Court, and its Madurai
                Bench.
              </p>
              <div className="border-t border-muted-gold/40 pt-gutter-md flex items-center justify-between text-body-sm text-light-primary-container">
                <span>Office Helpline</span>
                <a
                  href={FIRM_INFO.phoneHref}
                  className="font-mono text-mono-md text-gold-tint hover:text-muted-gold tabular-nums transition-colors duration-state-change"
                >
                  {FIRM_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-section px-gutter-lg bg-light-surface-container-low border-b border-light-outline-variant reveal-on-scroll">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5">
            <div className="bg-light-surface border border-light-outline-variant rounded p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
                <span className="font-label text-label-sm text-gold-dark uppercase tracking-wider">
                  Chambers at a Glance
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Virudhunagar, TN
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <Link
                  to="/our-advocates"
                  className="bg-light-surface-container-low border border-light-outline-variant border-t-2 border-t-muted-gold rounded p-gutter-md flex flex-col gap-gutter-xs hover:border-muted-gold hover:shadow-sm transition-all duration-state-change"
                >
                  <span className="material-symbols-outlined text-title-lg text-muted-gold" aria-hidden="true">
                    groups
                  </span>
                  <span className="font-headline text-title-lg text-deep-navy">6 Advocates</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Trial &amp; Appellate Practice
                  </span>
                </Link>

                <Link
                  to="/areas-of-practice"
                  className="bg-light-surface-container-low border border-light-outline-variant border-t-2 border-t-muted-gold rounded p-gutter-md flex flex-col gap-gutter-xs hover:border-muted-gold hover:shadow-sm transition-all duration-state-change"
                >
                  <span className="material-symbols-outlined text-title-lg text-muted-gold" aria-hidden="true">
                    balance
                  </span>
                  <span className="font-headline text-title-lg text-deep-navy">12 Practice Areas</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Civil, Criminal, Family &amp; Property
                  </span>
                </Link>

                <Link
                  to="/our-services"
                  className="bg-light-surface-container-low border border-light-outline-variant border-t-2 border-t-muted-gold rounded p-gutter-md flex flex-col gap-gutter-xs hover:border-muted-gold hover:shadow-sm transition-all duration-state-change"
                >
                  <span className="material-symbols-outlined text-title-lg text-muted-gold" aria-hidden="true">
                    account_balance
                  </span>
                  <span className="font-headline text-title-lg text-deep-navy">Courts &amp; Tribunals</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    District Courts to Madras High Court
                  </span>
                </Link>

                <Link
                  to="/book-appointment"
                  className="bg-light-surface-container-low border border-light-outline-variant border-t-2 border-t-muted-gold rounded p-gutter-md flex flex-col gap-gutter-xs hover:border-muted-gold hover:shadow-sm transition-all duration-state-change"
                >
                  <span className="material-symbols-outlined text-title-lg text-muted-gold" aria-hidden="true">
                    schedule
                  </span>
                  <span className="font-headline text-title-lg text-deep-navy">7 Days Open</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Mon–Sat 9 AM–9 PM | Sun 11 AM–2 PM
                  </span>
                </Link>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm text-gold-dark uppercase tracking-wider">
              Welcome
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">
              Professional Legal Services You Can Rely On
            </h2>
            <div className="w-16 h-0.5 bg-muted-gold" aria-hidden="true"></div>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Legal proceedings and documentation can feel complex and overwhelming. At JM LAW FIRM,
              we focus on simplifying the legal process with clear guidance, careful preparation,
              and practical solutions tailored to the facts of each matter.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
              Whether you are an individual seeking clarity on a family or property dispute, or a
              business requiring contract review and commercial representation, our office maintains
              transparent communication at every stage.
            </p>
            <div className="pt-gutter-xs">
              <Link
                to="/about-us"
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-deep-navy hover:text-gold-dark transition-colors duration-state-change"
              >
                <span>Read About Our Firm</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
        </>
      )}

      {/* Head of Chambers */}
      <section className="bg-deep-navy text-light-on-primary py-section md:py-20 px-gutter-lg border-b-2 border-muted-gold reveal-on-scroll">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-gutter-xl lg:gap-14 items-center">
          <div className="flex flex-col items-center lg:items-start">
            <div className="w-full max-w-[360px]">
              <div className="relative">
                <div
                  className="absolute top-3 left-3 -right-3 -bottom-3 rounded border border-muted-gold/50 pointer-events-none"
                  aria-hidden="true"
                ></div>
                <img
                  src={headAdvocatePhoto}
                  alt="Mr. J. Marikumar, Advocate – Head of Chambers"
                  className="relative aspect-[4/5] w-full rounded border border-muted-gold bg-navy-mid shadow-lg object-cover object-[50%_33%]"
                />
              </div>
              <p className="mt-5 font-body text-body-sm text-gold-tint text-center lg:text-left tracking-wide">
                Mr. J. Marikumar, Advocate
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-md items-start">
            <div className="flex items-center gap-gutter-sm">
              <span className="h-px w-8 bg-muted-gold" aria-hidden="true"></span>
              <span className="font-label text-label-sm text-muted-gold uppercase tracking-wider">
                HEAD OF CHAMBERS
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary">
                Mr. J. Marikumar
              </h2>
              <p className="font-title text-title-md text-muted-gold">B.Com., B.L.</p>
              <p className="font-label text-label-sm text-light-primary-container uppercase tracking-widest">
                Advocate
              </p>
            </div>

            <div className="w-16 h-px bg-muted-gold/80 my-1" aria-hidden="true"></div>

            <p className="font-body text-body-lg text-light-primary-container max-w-prose text-pretty">
              Mr. J. Marikumar heads JM LAW FIRM and leads its team of advocates. The chambers
              provides legal assistance and court representation in civil, criminal, family,
              property and other matters before the courts and tribunals in Tamil Nadu.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-sm pt-1">
              <span className="px-3 py-1 rounded-sm border border-muted-gold/60 text-gold-tint font-label text-label-sm">
                Civil Litigation
              </span>
              <span className="px-3 py-1 rounded-sm border border-muted-gold/60 text-gold-tint font-label text-label-sm">
                Property Matters
              </span>
              <span className="px-3 py-1 rounded-sm border border-muted-gold/60 text-gold-tint font-label text-label-sm">
                Court Representation
              </span>
            </div>

            <div className="flex flex-col gap-gutter-sm pt-1">
              <div className="inline-flex items-center gap-gutter-xs text-body-md text-gold-tint font-medium">
                <span className="material-symbols-outlined text-title-md text-muted-gold" aria-hidden="true">
                  workspace_premium
                </span>
                <span>22 Years of Experience</span>
              </div>

              <div className="flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-xs text-body-sm text-light-primary-container">
                <a
                  href={FIRM_INFO.phoneHref}
                  className="inline-flex items-center gap-gutter-xs font-mono text-mono-md hover:text-muted-gold transition-colors duration-state-change tabular-nums"
                >
                  <span className="material-symbols-outlined text-body-md text-muted-gold" aria-hidden="true">
                    call
                  </span>
                  <span>{FIRM_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={FIRM_INFO.emailHref}
                  className="inline-flex items-center gap-gutter-xs hover:text-muted-gold transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-body-md text-muted-gold" aria-hidden="true">
                    mail
                  </span>
                  <span>{FIRM_INFO.email}</span>
                </a>
              </div>

              <div className="flex items-start gap-gutter-xs text-body-sm text-light-primary-container max-w-prose">
                <span
                  className="material-symbols-outlined text-body-md text-muted-gold mt-0.5 shrink-0"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <span>
                  <strong className="font-medium text-light-on-primary">Address:</strong>{' '}
                  {FIRM_INFO.address}
                  <br />
                  <strong className="font-medium text-gold-tint">Landmark:</strong>{' '}
                  {FIRM_INFO.landmark}
                </span>
              </div>
            </div>

            <div className="pt-gutter-xs">
              <Link
                to="/our-advocates"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-muted-gold text-light-on-primary font-label text-label-lg hover:bg-muted-gold hover:text-deep-navy transition-colors duration-state-change"
              >
                <span>Meet Our Advocates</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Area Grid (12 Icon Cards) */}
      <section className="py-section px-gutter-lg bg-light-surface reveal-on-scroll">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-gold-dark uppercase tracking-wider">
                Areas of Practice
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
                Comprehensive Legal Practice
              </h2>
            </div>
            <Link
              to="/areas-of-practice"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-deep-navy hover:text-gold-dark transition-colors duration-state-change"
            >
              <span>View All Practice Areas</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter-lg items-stretch">
            {PRACTICE_AREAS_OVERVIEW.map((area) => (
              <Link
                key={area.id}
                to={area.to}
                className="group bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-lg shadow-sm hover:border-muted-gold hover:shadow-md transition-all duration-state-change flex flex-col gap-gutter-sm h-full"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded bg-light-surface-container flex items-center justify-center text-deep-navy group-hover:bg-gold-tint transition-colors duration-state-change">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {area.icon}
                    </span>
                  </div>
                  <span
                    className="material-symbols-outlined text-light-outline group-hover:text-deep-navy transition-colors duration-state-change"
                    aria-hidden="true"
                  >
                    arrow_outward
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-deep-navy bilingual-heading">
                  {isTamil ? area.titleTa : area.titleEn}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {area.homeDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work: 6-Step Timeline */}
      <section className="py-section px-gutter-lg bg-light-surface-container border-t border-light-outline-variant reveal-on-scroll">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-gold-dark uppercase tracking-wider">
              Process
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
              How We Work
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {HOW_WE_WORK_STEPS.map((item) => (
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

      {/* Courts & Forums Strip */}
      <section className="py-gutter-xl px-gutter-lg bg-light-surface-container-low border-y border-light-outline-variant reveal-on-scroll">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-sm text-deep-navy">
              Courts &amp; Forums Served in Tamil Nadu
            </h2>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Trial, Appellate &amp; Tribunal Representation
            </span>
          </div>
          <div className="flex flex-wrap gap-gutter-sm">
            {COURTS_FORUMS.map((court) => (
              <span
                key={court}
                className="px-gutter-md py-2 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-deep-navy"
              >
                {court}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Our Office */}
      <section id="visit-our-office" className="py-section px-gutter-lg bg-light-surface border-b border-light-outline-variant reveal-on-scroll">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-gold-dark uppercase tracking-wider">
                Office Location
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
                Visit Our Office
              </h2>
              <div className="w-16 h-0.5 bg-muted-gold mt-gutter-xs" aria-hidden="true"></div>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-start gap-gutter-md">
                <div className="w-10 h-10 rounded bg-light-surface-container border border-light-outline-variant flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md text-muted-gold" aria-hidden="true">
                    location_on
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-gold-dark uppercase">Address</span>
                  <p className="font-body text-body-md text-deep-navy text-pretty">
                    {FIRM_INFO.address}
                    <br />
                    <span className="font-medium text-gold-dark">Landmark:</span> {FIRM_INFO.landmark}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <div className="w-10 h-10 rounded bg-light-surface-container border border-light-outline-variant flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md text-muted-gold" aria-hidden="true">
                    call
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-gold-dark uppercase">Phone</span>
                  <a
                    href={FIRM_INFO.phoneHref}
                    className="font-mono text-mono-md text-deep-navy hover:text-gold-dark transition-colors duration-state-change tabular-nums"
                  >
                    {FIRM_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <div className="w-10 h-10 rounded bg-light-surface-container border border-light-outline-variant flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md text-muted-gold" aria-hidden="true">
                    mail
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-gold-dark uppercase">Email</span>
                  <a
                    href={FIRM_INFO.emailHref}
                    className="font-body text-body-md text-deep-navy hover:text-gold-dark transition-colors duration-state-change"
                  >
                    {FIRM_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <div className="w-10 h-10 rounded bg-light-surface-container border border-light-outline-variant flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md text-muted-gold" aria-hidden="true">
                    schedule
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-gold-dark uppercase">
                    Office Hours
                  </span>
                  <p className="font-body text-body-md text-deep-navy">
                    Monday to Saturday: {FIRM_INFO.hoursMonSat}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Sunday: {FIRM_INFO.hoursSun}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
              <a
                href={FIRM_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-navy-mid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-muted-gold transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md text-muted-gold" aria-hidden="true">
                  call
                </span>
                <span>Call Now</span>
              </a>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(FIRM_INFO.email)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded border border-muted-gold bg-light-surface-container-low text-deep-navy font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md text-gold-dark" aria-hidden="true">
                  mail
                </span>
                <span>Send Email</span>
              </a>
              <a
                href={FIRM_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded border border-light-outline-variant bg-light-surface-container-low text-deep-navy font-label text-label-lg hover:border-muted-gold hover:bg-light-surface-container transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md text-gold-dark" aria-hidden="true">
                  directions
                </span>
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <OfficeGallery minHeightClass="min-h-[340px]" />
          </div>
        </div>
      </section>

      {/* Call-to-Action Band */}
      <section className="bg-deep-navy text-light-on-primary py-section px-gutter-lg border-t-2 border-muted-gold">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-lg">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary">
                Schedule an Appointment
              </h2>
              <p className="font-body text-body-md text-light-primary-container">
                Speak with our office to arrange an in-person or scheduled appointment regarding your
                legal matter in Tamil Nadu.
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
          <p className="font-body text-body-sm text-gold-tint border-t border-navy-mid pt-gutter-md">
            Open Monday to Saturday {FIRM_INFO.hoursMonSat}, Sunday {FIRM_INFO.hoursSun}.
          </p>
        </div>
      </section>
    </>
  );
}
