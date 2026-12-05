import { useEffect, useState } from 'react';
import officeExterior from '../assets/office-exterior.jpg';
import office1 from '../assets/office-1.jpg';
import office2 from '../assets/office-2.jpg';
import office3 from '../assets/office-3.jpg';
import office4 from '../assets/office-4.jpg';

const OFFICE_PHOTOS = [
  { src: office1, alt: 'JM LAW FIRM – Head of Chambers consultation desk' },
  { src: officeExterior, alt: 'JM LAW FIRM – Office exterior and entrance', fitClass: 'object-cover object-[50%_70%]' },
  { src: office2, alt: 'JM LAW FIRM – Chambers consultation room' },
  { src: office3, alt: 'JM LAW FIRM – Advocates and legal team workspace' },
  { src: office4, alt: 'JM LAW FIRM – Law library and chambers interior' },
];

export default function OfficeGallery({ minHeightClass = 'min-h-[340px]' }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % OFFICE_PHOTOS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + OFFICE_PHOTOS.length) % OFFICE_PHOTOS.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % OFFICE_PHOTOS.length);
  };

  return (
    <div
      className={`relative rounded border border-muted-gold bg-light-surface-container-low shadow-sm overflow-hidden h-full ${minHeightClass} group`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {OFFICE_PHOTOS.map((photo, idx) => (
        <img
          key={photo.alt}
          src={photo.src}
          alt={photo.alt}
          className={`absolute inset-0 w-full h-full ${photo.fitClass || 'object-cover'} transition-opacity duration-500 ${
            idx === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        />
      ))}

      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous office photo"
        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-deep-navy/75 text-light-on-primary border border-muted-gold/70 flex items-center justify-center opacity-80 group-hover:opacity-100 hover:bg-deep-navy transition-all duration-state-change"
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          chevron_left
        </span>
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Next office photo"
        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-deep-navy/75 text-light-on-primary border border-muted-gold/70 flex items-center justify-center opacity-80 group-hover:opacity-100 hover:bg-deep-navy transition-all duration-state-change"
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          chevron_right
        </span>
      </button>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-deep-navy/70 backdrop-blur-sm border border-muted-gold/40">
        {OFFICE_PHOTOS.map((photo, idx) => (
          <button
            key={photo.alt}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`View office photo ${idx + 1}`}
            className={`h-2 rounded-full transition-all duration-state-change ${
              idx === activeIndex ? 'w-5 bg-muted-gold' : 'w-2 bg-light-on-primary/60 hover:bg-light-on-primary'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
