import jmLogo from '../assets/jm-law-firm-logo.jpg';

export const FIRM_INFO = {
  name: 'JM LAW FIRM',
  tagline: 'Committed to Justice. Dedicated to Your Rights.',
  phoneDisplay: '+91 99521 26565',
  phoneHref: 'tel:+919952126565',
  whatsappHref: 'https://wa.me/919952126565',
  email: 'marikumarj@gmail.com',
  emailHref: 'mailto:marikumarj@gmail.com',
  address: '139/1, Railway Feeder Rd, Madura Coats Colony, Sivagami Puram, Virudhunagar, Tamil Nadu 626001',
  landmark: 'Near Railway Station, Opposite Income Tax Office',
  hoursShort: 'Mon–Sat 9:00 AM – 9:00 PM | Sun 11:00 AM – 2:00 PM',
  hoursMonSat: '9:00 AM – 9:00 PM',
  hoursSun: '11:00 AM – 2:00 PM',
  mapsSearchUrl: 'https://www.google.com/maps/dir/?api=1&destination=9.592056,77.956444',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1967.0!2d77.956444!3d9.592056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMzUnMzEuNCJOIDc3wrA1Nyc2My4yIkU!5e0!3m2!1sen!2sin',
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
