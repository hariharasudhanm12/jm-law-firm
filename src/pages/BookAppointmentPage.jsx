import PageHeader from '../components/PageHeader';
import { FIRM_INFO } from '../data/firmInfo';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const HOW_TO_BOOK_STEPS = [
  { number: '1', text: 'Contact our office by call, WhatsApp or email.' },
  { number: '2', text: 'Share your name and a brief description of your matter.' },
  { number: '3', text: 'Our office will confirm the appointment date and time.' },
];

export default function BookAppointmentPage() {
  useDocumentTitle(
    'Book an Appointment – JM LAW FIRM | Legal Services in Tamil Nadu',
    'Book an in-person or scheduled legal appointment with JM LAW FIRM in Tamil Nadu via phone, WhatsApp, or email.'
  );

  return (
    <>
      <PageHeader
        title="Book an Appointment"
        subtitle="To request a legal consultation, please contact our office using any of the options below."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Book an Appointment' }]}
      />

      <section className="py-section px-gutter-lg bg-light-surface">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl">
          {/* Contact Options (3 Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {/* 1. Call Us */}
            <div className="bg-white border border-light-outline-variant border-t-[3px] border-t-muted-gold rounded p-gutter-xl shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-state-change flex flex-col items-center text-center gap-gutter-md">
              <div className="w-14 h-14 rounded-full bg-light-surface border border-muted-gold/60 flex items-center justify-center text-muted-gold">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  call
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-title-lg text-deep-navy">Call Us</h2>
                <p className="font-mono text-mono-md text-deep-navy tabular-nums">
                  {FIRM_INFO.phoneDisplay}
                </p>
              </div>
              <a
                href={FIRM_INFO.phoneHref}
                className="mt-auto w-full min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded bg-deep-navy text-light-on-primary font-label text-label-lg hover:bg-navy-mid transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md text-muted-gold" aria-hidden="true">
                  call
                </span>
                <span>Call Now</span>
              </a>
            </div>

            {/* 2. WhatsApp */}
            <div className="bg-white border border-light-outline-variant border-t-[3px] border-t-muted-gold rounded p-gutter-xl shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-state-change flex flex-col items-center text-center gap-gutter-md">
              <div className="w-14 h-14 rounded-full bg-light-surface border border-muted-gold/60 flex items-center justify-center text-muted-gold">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  chat_bubble_outline
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-title-lg text-deep-navy">WhatsApp</h2>
                <p className="font-mono text-mono-md text-deep-navy tabular-nums">
                  {FIRM_INFO.phoneDisplay}
                </p>
              </div>
              <a
                href={FIRM_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto w-full min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded bg-deep-navy text-light-on-primary font-label text-label-lg hover:bg-navy-mid transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md text-muted-gold" aria-hidden="true">
                  chat
                </span>
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* 3. Email Us */}
            <div className="bg-white border border-light-outline-variant border-t-[3px] border-t-muted-gold rounded p-gutter-xl shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-state-change flex flex-col items-center text-center gap-gutter-md">
              <div className="w-14 h-14 rounded-full bg-light-surface border border-muted-gold/60 flex items-center justify-center text-muted-gold">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  mail
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-title-lg text-deep-navy">Email Us</h2>
                <p className="font-body text-body-md text-deep-navy break-all">
                  {FIRM_INFO.email}
                </p>
              </div>
              <a
                href={FIRM_INFO.emailHref}
                className="mt-auto w-full min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded bg-deep-navy text-light-on-primary font-label text-label-lg hover:bg-navy-mid transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md text-muted-gold" aria-hidden="true">
                  mail
                </span>
                <span>Send Email</span>
              </a>
            </div>
          </div>

          {/* Office Details (Two Columns) */}
          <div className="bg-white border border-light-outline-variant rounded p-gutter-xl shadow-sm grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg text-muted-gold" aria-hidden="true">
                  schedule
                </span>
                <h2 className="font-headline text-headline-sm text-deep-navy">Office Hours</h2>
              </div>
              <div className="w-12 h-px bg-muted-gold/60" aria-hidden="true"></div>
              <div className="flex flex-col gap-1 font-body text-body-md text-light-on-surface-variant pt-1">
                <p>
                  <span className="font-medium text-deep-navy">Monday to Saturday:</span>{' '}
                  {FIRM_INFO.hoursMonSat}
                </p>
                <p>
                  <span className="font-medium text-deep-navy">Sunday:</span> {FIRM_INFO.hoursSun}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm md:border-l md:border-light-outline-variant md:pl-gutter-xl">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg text-muted-gold" aria-hidden="true">
                  location_on
                </span>
                <h2 className="font-headline text-headline-sm text-deep-navy">Office Address</h2>
              </div>
              <div className="w-12 h-px bg-muted-gold/60" aria-hidden="true"></div>
              <p className="font-body text-body-md text-light-on-surface-variant pt-1">
                {FIRM_INFO.address}
                <br />
                <span className="font-medium text-deep-navy">Landmark:</span> {FIRM_INFO.landmark}
              </p>
              <div className="pt-gutter-xs">
                <a
                  href={FIRM_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-lg py-2.5 rounded border border-muted-gold text-deep-navy font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-title-md text-gold-dark" aria-hidden="true">
                    directions
                  </span>
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </div>

          {/* How to Book (3-Step Row) */}
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-gold-dark uppercase tracking-wider">
                Process
              </span>
              <h2 className="font-headline text-headline-sm text-deep-navy">How to Book</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
              {HOW_TO_BOOK_STEPS.map((step) => (
                <div key={step.number} className="flex items-start gap-gutter-md">
                  <span className="w-9 h-9 rounded-full bg-muted-gold text-deep-navy font-label text-label-lg flex items-center justify-center shrink-0">
                    {step.number}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface-variant pt-1">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>

            <p className="font-body text-body-sm text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
              Appointments are subject to confirmation by the office. Please do not share
              confidential documents or sensitive personal information over WhatsApp or email before
              an appointment is confirmed. Consultation fees, if applicable, will be communicated
              separately.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
