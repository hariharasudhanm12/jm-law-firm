import { Link } from 'react-router-dom';
import { FIRM_INFO, PRACTICE_DROPDOWN_LINKS, QUICK_LINKS } from '../data/firmInfo';

export default function Footer() {
  return (
    <footer className="bg-deep-navy text-light-on-primary border-t border-navy-mid pt-section pb-gutter-xl px-gutter-lg">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-gutter-xl border-b border-navy-mid">
        <div className="flex flex-col gap-gutter-md">
          <Link to="/" className="flex items-center gap-gutter-sm hover:opacity-90">
            <img
              src={FIRM_INFO.footerLogoUrl}
              alt="JM LAW FIRM Logo"
              className="w-12 h-12 rounded-full object-cover border border-muted-gold shrink-0"
            />
            <div>
              <p className="font-headline text-title-lg text-light-on-primary">{FIRM_INFO.name}</p>
            </div>
          </Link>
          <p className="font-body text-body-sm text-light-primary-container">
            &ldquo;{FIRM_INFO.tagline}&rdquo;
          </p>
          <p className="font-body text-body-sm text-light-primary-container">
            {FIRM_INFO.address}
            <br />
            <span className="text-muted-gold">Landmark:</span> {FIRM_INFO.landmark}
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-muted-gold">Quick Links</h3>
          {QUICK_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="font-body text-body-sm text-light-primary-container hover:text-muted-gold transition-colors duration-state-change"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-muted-gold">Practice Areas</h3>
          {PRACTICE_DROPDOWN_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="font-body text-body-sm text-light-primary-container hover:text-muted-gold transition-colors duration-state-change"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-muted-gold">Office Contact</h3>
          <a
            href={FIRM_INFO.phoneHref}
            className="font-mono text-mono-md text-light-on-primary hover:text-muted-gold tabular-nums transition-colors duration-state-change"
          >
            {FIRM_INFO.phoneDisplay}
          </a>
          <a
            href={FIRM_INFO.emailHref}
            className="font-body text-body-sm text-light-primary-container hover:text-muted-gold transition-colors duration-state-change"
          >
            {FIRM_INFO.email}
          </a>
          <p className="font-body text-body-sm text-light-primary-container">
            {FIRM_INFO.address}
            <br />
            <span className="text-muted-gold">Landmark:</span> {FIRM_INFO.landmark}
          </p>
          <p className="font-body text-body-sm text-light-primary-container">
            Mon–Sat: {FIRM_INFO.hoursMonSat}
            <br />
            Sun: {FIRM_INFO.hoursSun}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-body-sm text-light-primary-container">
        <p>© 2026 {FIRM_INFO.name}. All Rights Reserved.</p>
        <div className="flex flex-wrap items-center gap-gutter-md">
          <Link to="/privacy-policy" className="hover:text-muted-gold transition-colors duration-state-change">
            Privacy Policy
          </Link>
          <Link to="/disclaimer" className="hover:text-muted-gold transition-colors duration-state-change">
            Disclaimer
          </Link>
          <Link to="/disclaimer#terms" className="hover:text-muted-gold transition-colors duration-state-change">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
