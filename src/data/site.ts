export const site = {
  name: 'Oakcrest Preparatory Academy',
  shortName: 'Oakcrest Prep',
  url: 'https://oakcrestprep.com',
  description:
    'Oakcrest Preparatory Academy provides high-quality, educational childcare for children ages 6 weeks through Pre-Kindergarten, plus school-age care, across the Charlotte metro and Lakewood Ranch, FL.',
  tagline: 'Providing the highest quality, educational based childcare available.',
  supportLine:
    'We grow the whole child through a nurturing environment, strong curriculum, and enrichment that prepares children for school and life.',
  email: 'Ballantyne@OakcrestPrep.com',
  careersApplyUrl:
    'https://docs.google.com/forms/d/1oe6naDOqcRPaLDrSXoKoZMRER9sJmp8KJ4PIs7TsrAw/viewform',
  ogImage: '/images/og-default.jpg',
  logo: '/images/logo.png',
  logoStacked: '/images/logo-stacked.png',
} as const;

export const nav = [
  { label: 'About', href: '/about/' },
  {
    label: 'Classrooms',
    href: '/classrooms/',
    children: [
      { label: 'Infants', href: '/classrooms/infants/' },
      { label: 'PreToddler', href: '/classrooms/pretoddler/' },
      { label: 'Toddler', href: '/classrooms/toddler/' },
      { label: 'Preschool', href: '/classrooms/preschool/' },
      { label: 'Pre-K', href: '/classrooms/pre-k/' },
      { label: 'Transitional Kindergarten', href: '/classrooms/transitional-kindergarten/' },
      { label: 'School Age', href: '/classrooms/school-age/' },
    ],
  },
  {
    label: 'Programs',
    href: '/programs/',
    children: [
      { label: 'Curriculum', href: '/programs/curriculum/' },
      { label: 'Enrichment', href: '/programs/enrichment/' },
      { label: 'Character Education', href: '/programs/character-education/' },
      { label: 'Spanish', href: '/programs/spanish/' },
      { label: 'Explorers Sign Language', href: '/programs/explorers-sign-language/' },
    ],
  },
  { label: 'Locations', href: '/locations/' },
  { label: 'Careers', href: '/careers/' },
  { label: 'Virtual Tour', href: '/virtual-tour/' },
  { label: 'Contact', href: '/contact/' },
] as const;
