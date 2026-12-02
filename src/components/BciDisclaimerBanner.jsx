import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const STORAGE_KEY = 'jm_bci_ack';

export default function BciDisclaimerBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const ack = window.localStorage && window.localStorage.getItem(STORAGE_KEY) === '1';
      if (!ack) {
        setVisible(true);
      }
    } catch {
      setVisible(false);
    }
  }, []);

  const handleAccept = () => {
    setVisible(false);
    try {
      if (window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, '1');
      }
    } catch {
      // Ignore storage write errors in restricted browsing modes.
    }
  };

  if (!visible) return null;

  return (
    <div
      id="bci-disclaimer-modal"
      className="fixed bottom-0 inset-x-0 z-50 bg-light-surface-container-low border-t-2 border-muted-gold p-gutter-md shadow-xl"
      role="dialog"
      aria-label="Bar Council of India Notice"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md">
        <div className="flex items-start gap-gutter-sm max-w-4xl">
          <span
            className="material-symbols-outlined text-title-lg text-muted-gold shrink-0 mt-0.5"
            aria-hidden="true"
          >
            info
          </span>
          <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
            <strong className="text-deep-navy">Bar Council of India Notice:</strong> In accordance
            with Bar Council of India rules, this website is for general informational purposes only
            and does not constitute solicitation, advertisement, or legal advice.
          </p>
        </div>
        <div className="flex items-center gap-gutter-sm shrink-0">
          <Link
            to="/disclaimer"
            className="inline-flex items-center justify-center px-gutter-md py-2 rounded border border-light-outline-variant text-deep-navy font-label text-label-sm hover:bg-light-surface-container"
          >
            Disclaimer
          </Link>
          <button
            id="bci-accept-btn"
            type="button"
            onClick={handleAccept}
            className="inline-flex items-center justify-center px-gutter-lg py-2 rounded bg-deep-navy text-light-on-primary font-label text-label-sm hover:bg-navy-mid"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}
