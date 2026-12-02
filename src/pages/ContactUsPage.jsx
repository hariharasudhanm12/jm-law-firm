import PageHeader from '../components/PageHeader';
import { FIRM_INFO } from '../data/firmInfo';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function ContactUsPage() {
  useDocumentTitle(
    'Contact Us – JM LAW FIRM | Legal Services in Tamil Nadu',
    'Reach JM LAW FIRM in Virudhunagar, Tamil Nadu by phone, WhatsApp, or email for enquiries and appointment scheduling.'
  );

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Reach our office in Tamil Nadu for general enquiries and appointment scheduling."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
      />

      <section className="py-section px-gutter-lg bg-light-surface">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          {/* Left: Office Details & Direct Contact Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-gutter-lg bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-xl shadow-sm">
            <div className="flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-sm text-deep-navy">Office Details</h2>
              <div className="w-12 h-0.5 bg-muted-gold" aria-hidden="true"></div>

              <div className="flex items-start gap-gutter-sm">
                <span className="material-symbols-outlined text-muted-gold text-title-lg mt-0.5" aria-hidden="true">
                  call
                </span>
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant uppercase">
                    Telephone
                  </p>
                  <a
                    href={FIRM_INFO.phoneHref}
                    className="font-mono text-mono-md text-deep-navy hover:text-gold-dark tabular-nums"
                  >
                    {FIRM_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-gutter-sm">
                <span className="material-symbols-outlined text-muted-gold text-title-lg mt-0.5" aria-hidden="true">
                  mail
                </span>
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant uppercase">
                    Official Email
                  </p>
                  <a
                    href={FIRM_INFO.emailHref}
                    className="font-body text-body-md text-deep-navy hover:text-gold-dark"
                  >
                    {FIRM_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-gutter-sm">
                <span className="material-symbols-outlined text-muted-gold text-title-lg mt-0.5" aria-hidden="true">
                  location_on
                </span>
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant uppercase">
                    Office Address
                  </p>
                  <p className="font-body text-body-md text-deep-navy">{FIRM_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-gutter-sm">
                <span className="material-symbols-outlined text-muted-gold text-title-lg mt-0.5" aria-hidden="true">
                  schedule
                </span>
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant uppercase">
                    Office Hours
                  </p>
                  <p className="font-body text-body-md text-deep-navy">
                    Mon–Sat: {FIRM_INFO.hoursMonSat}
                    <br />
                    Sun: {FIRM_INFO.hoursSun}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
              <a
                href={FIRM_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-navy-mid transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md text-muted-gold" aria-hidden="true">
                  call
                </span>
                <span>Call Now</span>
              </a>
              <a
                href={FIRM_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded bg-[#1B5E20] text-white font-label text-label-lg hover:opacity-95 transition-opacity duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span>WhatsApp</span>
              </a>
              <a
                href={FIRM_INFO.emailHref}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded border border-muted-gold bg-light-surface text-deep-navy font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md text-gold-dark" aria-hidden="true">
                  mail
                </span>
                <span>Send Email</span>
              </a>
            </div>
          </div>

          {/* Right: Office Map */}
          <div className="lg:col-span-7">
            <div className="rounded border border-muted-gold bg-light-surface-container-low shadow-sm overflow-hidden h-full min-h-[360px]">
              <iframe
                title="JM LAW FIRM Office Location Map"
                src={FIRM_INFO.mapsEmbedUrl}
                className="w-full h-full min-h-[360px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
