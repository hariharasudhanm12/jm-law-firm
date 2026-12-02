import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FIRM_INFO, PRACTICE_DROPDOWN_LINKS } from '../data/firmInfo';
import { useLanguage } from '../context/LanguageContext';

const PRACTICE_ROUTES = new Set([
  '/areas-of-practice',
  ...PRACTICE_DROPDOWN_LINKS.map((item) => item.to),
]);

export default function Header() {
  const { pathname } = useLocation();
  const { isTamil, toggleLanguage } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobilePracticeOpen, setMobilePracticeOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const isHome = pathname === '/' || pathname === '/home';
  const isPracticeActive = PRACTICE_ROUTES.has(pathname);

  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setDropdownOpen(false);
      }
    };
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  const desktopLinkClass = (active) =>
    active
      ? 'font-label text-label-sm xl:text-label-lg text-gold-dark border-b-2 border-muted-gold pb-1 whitespace-nowrap active:opacity-80 transition-colors duration-state-change'
      : 'font-label text-label-sm xl:text-label-lg text-light-on-surface-variant hover:text-gold-dark active:opacity-80 whitespace-nowrap transition-colors duration-state-change';

  const mobileLinkClass = (active) =>
    active
      ? 'py-2.5 font-label text-title-md text-gold-dark border-l-2 border-muted-gold pl-3'
      : 'py-2.5 font-label text-title-md text-deep-navy hover:text-gold-dark active:opacity-80';

  return (
    <>
      {/* Top Bar (Desktop Only) */}
      <div className="hidden lg:block bg-deep-navy text-light-on-primary py-2 px-gutter-lg border-b border-navy-mid">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-gutter-sm text-body-sm">
          <div className="flex flex-wrap items-center gap-gutter-lg">
            <a
              href={FIRM_INFO.phoneHref}
              className="inline-flex items-center gap-gutter-xs hover:text-muted-gold transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-body-md text-muted-gold" aria-hidden="true">
                call
              </span>
              <span className="font-mono text-mono-md tabular-nums">{FIRM_INFO.phoneDisplay}</span>
            </a>
            <span className="text-light-outline" aria-hidden="true">|</span>
            <a
              href={FIRM_INFO.emailHref}
              className="inline-flex items-center gap-gutter-xs hover:text-muted-gold transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-body-md text-muted-gold" aria-hidden="true">
                mail
              </span>
              <span className="font-body text-body-sm">{FIRM_INFO.email}</span>
            </a>
            <span className="text-light-outline" aria-hidden="true">|</span>
            <div className="inline-flex items-center gap-gutter-xs text-light-primary-container">
              <span className="material-symbols-outlined text-body-md text-muted-gold" aria-hidden="true">
                schedule
              </span>
              <span className="font-body text-body-sm">{FIRM_INFO.hoursShort}</span>
            </div>
          </div>

          <div className="flex items-center gap-gutter-md">
            {isHome ? (
              <button
                id="lang-toggle-btn"
                type="button"
                onClick={toggleLanguage}
                aria-pressed={isTamil}
                className="inline-flex items-center gap-gutter-xs px-gutter-sm py-1 rounded-sm border border-muted-gold text-label-sm text-light-on-primary hover:bg-navy-mid active:scale-[0.98] transition-all duration-state-change"
                aria-label="Toggle English or Tamil headings"
              >
                <span className="material-symbols-outlined text-body-sm text-muted-gold" aria-hidden="true">
                  translate
                </span>
                <span id="lang-toggle-label">{isTamil ? 'தமிழ் / EN' : 'EN / தமிழ்'}</span>
              </button>
            ) : (
              <span className="text-label-sm text-light-primary-container">{FIRM_INFO.tagline}</span>
            )}
          </div>
        </div>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-light-surface-container-low border-b border-light-outline-variant shadow-sm">
        <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
          <Link
            to="/"
            className="flex items-center gap-gutter-sm shrink-0 hover:opacity-90 active:scale-[0.98] transition-all duration-state-change"
          >
            <img
              src={FIRM_INFO.logoUrl}
              alt="JM LAW FIRM Logo"
              className="w-12 h-12 rounded-full object-cover border border-muted-gold shrink-0"
            />
            <div className="flex flex-col">
              <span className="font-headline text-title-lg text-deep-navy tracking-tight leading-none whitespace-nowrap">
                {FIRM_INFO.name}
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-gutter-md xl:gap-gutter-lg" aria-label="Primary Navigation">
            <Link to="/" aria-current={isHome ? 'page' : undefined} className={desktopLinkClass(isHome)}>
              Home
            </Link>
            <Link
              to="/about-us"
              aria-current={pathname === '/about-us' ? 'page' : undefined}
              className={desktopLinkClass(pathname === '/about-us')}
            >
              About Us
            </Link>
            <Link
              to="/our-advocates"
              aria-current={pathname === '/our-advocates' ? 'page' : undefined}
              className={desktopLinkClass(pathname === '/our-advocates')}
            >
              Our Advocates
            </Link>

            <div className="relative group" ref={dropdownRef}>
              <div className="inline-flex items-center gap-0.5">
                <Link
                  to="/areas-of-practice"
                  aria-current={pathname === '/areas-of-practice' ? 'page' : undefined}
                  className={desktopLinkClass(isPracticeActive)}
                >
                  Areas of Practice
                </Link>
                <button
                  type="button"
                  id="practice-dropdown-btn"
                  aria-label="Toggle practice areas menu"
                  aria-expanded={dropdownOpen}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setDropdownOpen((prev) => !prev);
                  }}
                  className="inline-flex items-center justify-center p-1 rounded text-light-on-surface-variant hover:text-gold-dark focus-visible:outline-2 focus-visible:outline-muted-gold transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    expand_more
                  </span>
                </button>
              </div>
              <div
                id="practice-dropdown-menu"
                className={`${dropdownOpen ? 'block' : 'hidden'} group-hover:block group-focus-within:block absolute left-0 top-full pt-2 w-64 z-50`}
              >
                <div className="bg-light-surface-container-low border border-muted-gold rounded shadow-lg py-2 flex flex-col">
                  {PRACTICE_DROPDOWN_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      aria-current={pathname === item.to ? 'page' : undefined}
                      className={`px-gutter-md py-2 font-body text-body-sm hover:bg-light-surface-container hover:text-gold-dark transition-colors duration-state-change ${
                        pathname === item.to ? 'text-gold-dark font-semibold bg-light-surface-container' : 'text-deep-navy'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              to="/our-services"
              aria-current={pathname === '/our-services' ? 'page' : undefined}
              className={desktopLinkClass(pathname === '/our-services')}
            >
              Our Services
            </Link>
            <Link
              to="/contact-us"
              aria-current={pathname === '/contact-us' ? 'page' : undefined}
              className={desktopLinkClass(pathname === '/contact-us')}
            >
              Contact Us
            </Link>
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <Link
              to="/book-appointment"
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-navy-mid active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-muted-gold transition-all duration-state-change whitespace-nowrap"
            >
              <span>Book an Appointment</span>
            </Link>
            <button
              id="mobile-menu-btn"
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline-variant bg-light-surface text-deep-navy hover:bg-light-surface-container active:scale-[0.98] transition-all duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                menu
              </span>
            </button>
          </div>
        </div>

        {/* Full-Screen Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-menu"
            className="lg:hidden fixed inset-0 z-50 bg-light-surface-container-low flex flex-col p-gutter-lg overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between pb-gutter-md border-b border-light-outline-variant">
              <Link to="/" className="flex items-center gap-gutter-sm" onClick={() => setMobileMenuOpen(false)}>
                <img
                  src={FIRM_INFO.footerLogoUrl}
                  alt="JM LAW FIRM Logo"
                  className="w-11 h-11 rounded-full object-cover border border-muted-gold shrink-0"
                />
                <span className="font-headline text-title-lg text-deep-navy">{FIRM_INFO.name}</span>
              </Link>
              <button
                id="mobile-menu-close"
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline-variant bg-light-surface text-deep-navy hover:bg-light-surface-container active:scale-[0.98]"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <nav className="flex flex-col gap-gutter-xs py-gutter-lg flex-1" aria-label="Mobile Navigation Links">
              <Link to="/" aria-current={isHome ? 'page' : undefined} className={mobileLinkClass(isHome)}>
                Home
              </Link>
              <Link
                to="/about-us"
                aria-current={pathname === '/about-us' ? 'page' : undefined}
                className={mobileLinkClass(pathname === '/about-us')}
              >
                About Us
              </Link>
              <Link
                to="/our-advocates"
                aria-current={pathname === '/our-advocates' ? 'page' : undefined}
                className={mobileLinkClass(pathname === '/our-advocates')}
              >
                Our Advocates
              </Link>

              <div className="flex flex-col">
                <div className="flex items-center justify-between">
                  <Link
                    to="/areas-of-practice"
                    aria-current={pathname === '/areas-of-practice' ? 'page' : undefined}
                    className={mobileLinkClass(pathname === '/areas-of-practice')}
                  >
                    Areas of Practice
                  </Link>
                  <button
                    id="mobile-practice-toggle"
                    type="button"
                    aria-label="Expand practice areas"
                    aria-expanded={mobilePracticeOpen}
                    onClick={() => setMobilePracticeOpen((prev) => !prev)}
                    className="p-2 text-deep-navy hover:text-gold-dark"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {mobilePracticeOpen ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>
                </div>
                {mobilePracticeOpen && (
                  <div
                    id="mobile-practice-submenu"
                    className="flex flex-col pl-4 border-l border-muted-gold/50 ml-2 gap-1 pb-2"
                  >
                    {PRACTICE_DROPDOWN_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`py-1.5 font-body text-body-md hover:text-gold-dark ${
                          pathname === item.to ? 'text-gold-dark font-semibold' : 'text-light-on-surface-variant'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/our-services"
                aria-current={pathname === '/our-services' ? 'page' : undefined}
                className={mobileLinkClass(pathname === '/our-services')}
              >
                Our Services
              </Link>
              <Link
                to="/contact-us"
                aria-current={pathname === '/contact-us' ? 'page' : undefined}
                className={mobileLinkClass(pathname === '/contact-us')}
              >
                Contact Us
              </Link>

              {isHome && (
                <button
                  type="button"
                  onClick={toggleLanguage}
                  className="mt-2 inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded border border-muted-gold text-deep-navy font-label text-label-lg"
                >
                  <span className="material-symbols-outlined text-body-md text-gold-dark" aria-hidden="true">
                    translate
                  </span>
                  <span>{isTamil ? 'Switch Headings to English' : 'தமிழ் தலைப்புகள் (EN / தமிழ்)'}</span>
                </button>
              )}

              <Link
                to="/book-appointment"
                className="mt-4 inline-flex items-center justify-center px-gutter-lg py-3.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-navy-mid active:scale-[0.98]"
              >
                Book an Appointment
              </Link>
            </nav>

            <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-xs text-body-sm text-light-on-surface-variant">
              <a href={FIRM_INFO.phoneHref} className="inline-flex items-center gap-gutter-xs font-mono text-deep-navy">
                <span className="material-symbols-outlined text-body-md text-muted-gold" aria-hidden="true">
                  call
                </span>
                <span>{FIRM_INFO.phoneDisplay}</span>
              </a>
              <a href={FIRM_INFO.emailHref} className="inline-flex items-center gap-gutter-xs text-deep-navy">
                <span className="material-symbols-outlined text-body-md text-muted-gold" aria-hidden="true">
                  mail
                </span>
                <span>{FIRM_INFO.email}</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
