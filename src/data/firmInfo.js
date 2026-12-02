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
    'https://www.google.com/maps/search/?api=1&query=J+M+LAW+FIRM%2C+139%2F1%2C+Railway+Feeder+Rd%2C+Sivagami+Puram%2C+Virudhunagar%2C+Tamil+Nadu+626001&query_place_id=ChIJg7gUTsYtATsRCsWw2hxo_ZM',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3934.0!2d77.9546109!3d9.5894273!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b012dc64e14b883%3A0x93fd681cdab0c50a!2sJ%20M%20LAW%20FIRM!5e0!3m2!1sen!2sin',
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
