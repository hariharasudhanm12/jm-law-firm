import jmLogo from '../assets/jm-law-firm-logo.jpg';

export const FIRM_INFO = {
  name: 'JM LAW FIRM',
  tagline: 'Committed to Justice. Dedicated to Your Rights.',
  phoneDisplay: '+91 99521 26565',
  phoneHref: 'tel:+919952126565',
  whatsappHref: 'https://wa.me/919952126565',
  email: 'marikumarj@gmail.com',
  emailHref: 'mailto:marikumarj@gmail.com',
  address: '139/1, Railway Feeder Rd, Sivagami Puram, Virudhunagar, Tamil Nadu 626001',
  hoursShort: 'Mon–Sat 9:00 AM – 9:00 PM | Sun 10:30 AM – 9:00 PM',
  hoursMonSat: '9:00 AM – 9:00 PM',
  hoursSun: '10:30 AM – 9:00 PM',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=139%2F1%2C+Railway+Feeder+Rd%2C+Sivagami+Puram%2C+Virudhunagar%2C+Tamil+Nadu+626001',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=139%2F1%2C+Railway+Feeder+Rd%2C+Sivagami+Puram%2C+Virudhunagar%2C+Tamil+Nadu+626001&output=embed',
  logoUrl: jmLogo,
  footerLogoUrl: jmLogo,
};

export const PRACTICE_DROPDOWN_LINKS = [
  { label: 'Civil Law', to: '/civil-law' },
  { label: 'Criminal Law', to: '/criminal-law' },
  { label: 'Family & Divorce Law', to: '/family-divorce-law' },
  { label: 'Property & Real Estate Law', to: '/property-real-estate-law' },
  { label: 'Corporate & Business Law', to: '/corporate-business-law' },
  { label: 'Consumer Protection Law', to: '/consumer-protection-law' },
];

export const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Our Advocates', to: '/our-advocates' },
  { label: 'Our Services', to: '/our-services' },
  { label: 'Contact Us', to: '/contact-us' },
];
