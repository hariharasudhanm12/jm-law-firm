import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import BciDisclaimerBanner from './BciDisclaimerBanner';
import { FIRM_INFO } from '../data/firmInfo';

export default function Layout({ children }) {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main key={pathname} className="flex-1 jm-page-enter">
        {children}
      </main>
      <Footer />

      {/* Mobile Floating Chat (WhatsApp) & Call Buttons */}
      <div className="md:hidden fixed bottom-5 right-4 z-40 flex flex-col items-center gap-3">
        <a
          href={FIRM_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with JM LAW FIRM"
          title="Chat on WhatsApp"
          className="w-12 h-12 rounded-full bg-[#1B5E20] text-white border border-muted-gold shadow-lg flex items-center justify-center hover:opacity-95 active:scale-[0.96] transition-all duration-state-change"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            chat
          </span>
        </a>
        <a
          href={FIRM_INFO.phoneHref}
          aria-label="Call JM LAW FIRM"
          title="Call Office"
          className="w-12 h-12 rounded-full bg-deep-navy text-muted-gold border border-muted-gold shadow-lg flex items-center justify-center hover:bg-navy-mid active:scale-[0.96] transition-all duration-state-change"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            call
          </span>
        </a>
      </div>

      <BciDisclaimerBanner />
    </div>
  );
}
