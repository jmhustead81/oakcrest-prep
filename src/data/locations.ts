export type TourType = 'matterport' | 'walkinto' | 'streetview';

export type Tour = {
  type: TourType;
  label: string;
  embedUrl: string;
  poster?: string;
};

export type Location = {
  slug: string;
  name: string;
  region: string;
  addressLines: string[];
  cityStateZip: string;
  phone: string;
  phoneTel: string;
  email: string;
  hoursWeekday: string;
  hoursSaturday: string;
  mapsEmbedUrl: string;
  mapsPlaceUrl: string;
  googleFormUrl: string;
  googleFormEmbedUrl: string;
  facebookUrl?: string;
  tour: Tour | null;
  comingSoon?: string;
  shortBlurb: string;
};

export const locations: Location[] = [
  {
    slug: 'ballantyne',
    name: 'Ballantyne',
    region: 'Pineville, NC',
    addressLines: ['14732 Lancaster Highway'],
    cityStateZip: 'Pineville, NC 28134',
    phone: '(704) 774-4429',
    phoneTel: '+17047744429',
    email: 'Ballantyne@OakcrestPrep.com',
    hoursWeekday: 'Monday – Friday, 7:00 AM to 6:30 PM',
    hoursSaturday: 'Saturday (tours only), 10:00 AM to 12:00 PM',
    mapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3266.469617867436!2d-80.86831754821763!3d35.04499627211005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88568332bb544d65%3A0x1374326013766f06!2s14732%20Lancaster%20Hwy%2C%20Pineville%2C%20NC%2028134!5e0!3m2!1sen!2sus!4v1581110936564!5m2!1sen!2sus',
    mapsPlaceUrl: 'https://www.google.com/maps/search/?api=1&query=14732+Lancaster+Hwy+Pineville+NC+28134',
    googleFormUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSeId0c8qJ5xqQUmUupXnf2Ves-tHBCe6yL5FE_f71-Qm3HHnQ/viewform',
    googleFormEmbedUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSeId0c8qJ5xqQUmUupXnf2Ves-tHBCe6yL5FE_f71-Qm3HHnQ/viewform?embedded=true',
    facebookUrl: 'https://www.facebook.com/oakcrestballantyne/',
    tour: {
      type: 'matterport',
      label: '3D Matterport tour',
      embedUrl: 'https://my.matterport.com/show/?m=1oWiDtRzdrp',
      poster: '/images/tour-ballantyne.jpg',
    },
    shortBlurb: 'Serving the Ballantyne area from Pineville with full-day care and Saturday tour hours.',
  },
  {
    slug: 'rivergate',
    name: 'Rivergate',
    region: 'Charlotte, NC',
    addressLines: ['13755 Steele Creek Road'],
    cityStateZip: 'Charlotte, NC 28273',
    phone: '(704) 910-6043',
    phoneTel: '+17049106043',
    email: 'Rivergate@OakcrestPrep.com',
    hoursWeekday: 'Monday – Friday, 7:00 AM to 6:30 PM',
    hoursSaturday: 'Saturday (tours only), 10:00 AM to 12:00 PM',
    mapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3264.0147460899334!2d-80.99073488457002!3d35.10634266889188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8856908269921e3d%3A0xfad8ea1b67d08ab8!2s13755%20Steele%20Creek%20Rd%2C%20Charlotte%2C%20NC%2028273!5e0!3m2!1sen!2sus!4v1581122551500!5m2!1sen!2sus',
    mapsPlaceUrl: 'https://www.google.com/maps/search/?api=1&query=13755+Steele+Creek+Rd+Charlotte+NC+28273',
    googleFormUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSdEwXQuqWT0_gTcyuTd2APCfCWpCURo28b-XVrkdQZpeANl7A/viewform',
    googleFormEmbedUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSdEwXQuqWT0_gTcyuTd2APCfCWpCURo28b-XVrkdQZpeANl7A/viewform?embedded=true',
    facebookUrl: 'https://www.facebook.com/OPArivergate/',
    tour: {
      type: 'streetview',
      label: 'Google Street View look inside',
      embedUrl:
        'https://www.google.com/maps/embed?pb=!4v1581124247299!6m8!1m7!1sCAoSLEFGMVFpcE5SX1dfaEN0YUNNY3ZFMXRuU2doR0NFU3VCU2IwRWctajFmVElW!2m2!1d35.106325201129!2d-80.987926426703!3f23.769582657714214!4f12.593724939339737!5f0.7820865974627469',
    },
    shortBlurb: 'Steele Creek / Rivergate campus in Charlotte with weekday care and Saturday tours.',
  },
  {
    slug: 'tega-cay',
    name: 'Tega Cay',
    region: 'Tega Cay, SC',
    addressLines: ['412 Silver Ridge Drive'],
    cityStateZip: 'Tega Cay, SC 29708',
    phone: '(803) 548-8882',
    phoneTel: '+18035488882',
    email: 'TegaCay@OakcrestPrep.com',
    hoursWeekday: 'Monday – Friday, 7:00 AM to 6:30 PM',
    hoursSaturday: 'Saturday (tours only), 10:00 AM to 12:00 PM',
    mapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3265.9077993736933!2d-80.99901354861534!3d35.0590441802476!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x885690032250cec7%3A0x312fab7acfc445b0!2s412%20Silver%20Ridge%20Dr%2C%20Fort%20Mill%2C%20SC%2029708!5e0!3m2!1sen!2sus!4v1585942737370!5m2!1sen!2sus',
    mapsPlaceUrl: 'https://www.google.com/maps/search/?api=1&query=412+Silver+Ridge+Dr+Tega+Cay+SC+29708',
    googleFormUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSc4XXBELs4q7rFGFzednrJK2nqfXSJyFMd3CFo6VAMbTgJeAw/viewform',
    googleFormEmbedUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSc4XXBELs4q7rFGFzednrJK2nqfXSJyFMd3CFo6VAMbTgJeAw/viewform?embedded=true',
    facebookUrl: 'https://www.facebook.com/OPATegaCay/',
    tour: {
      type: 'walkinto',
      label: '3D WalkInto tour',
      embedUrl: 'https://walkinto.in/tour/ZkqUvTQUerZkgcLPpXUlH',
    },
    shortBlurb: 'Tega Cay / Fort Mill campus with an interactive 3D facility walkthrough.',
  },
  {
    slug: 'springfield',
    name: 'Springfield',
    region: 'Fort Mill, SC',
    addressLines: ['471 Mercantile Place'],
    cityStateZip: 'Fort Mill, SC 29715',
    phone: '(803) 380-4446',
    phoneTel: '+18033804446',
    email: 'Springfield@OakcrestPrep.com',
    hoursWeekday: 'Monday – Friday, 7:00 AM to 6:30 PM',
    hoursSaturday: 'Saturday (tours only), 10:00 AM to 12:00 PM',
    mapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3265.9005037090046!2d-80.93668484841913!3d35.05922657134147!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88569b2e550be3dd%3A0xb7299c73d5a66102!2s471%20Mercantile%20Pl%2C%20Fort%20Mill%2C%20SC%2029715!5e0!3m2!1sen!2sus!4v1675260958554!5m2!1sen!2sus',
    mapsPlaceUrl: 'https://www.google.com/maps/search/?api=1&query=471+Mercantile+Pl+Fort+Mill+SC+29715',
    googleFormUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSdZ8-iyaOsyOXhk54UfHrnmF5Whz0l0YIo13qQNJJnFrVTwOw/viewform',
    googleFormEmbedUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSdZ8-iyaOsyOXhk54UfHrnmF5Whz0l0YIo13qQNJJnFrVTwOw/viewform?embedded=true',
    tour: null,
    shortBlurb: 'Fort Mill Springfield campus with full-day care and Saturday tour hours.',
  },
  {
    slug: 'lakewood-ranch',
    name: 'Lakewood Ranch',
    region: 'Bradenton, FL',
    addressLines: ['5870 White Eagle Blvd'],
    cityStateZip: 'Bradenton, FL 34211',
    phone: '(941) 396-7444',
    phoneTel: '+19413967444',
    email: 'LakewoodRanch@OakcrestPrep.com',
    hoursWeekday: 'Monday – Friday, 7:00 AM to 6:30 PM',
    hoursSaturday: 'Saturday (tours only), 10:00 AM to 12:00 PM',
    mapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7082.118896377285!2d-82.41731792262547!3d27.43625797633916!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88c3398a11e7d0cb%3A0xc15945b6e6dc0acb!2s5870%20White%20Eagle%20Blvd%2C%20Bradenton%2C%20FL%2034211!5e0!3m2!1sen!2sus!4v1774640482326!5m2!1sen!2sus',
    mapsPlaceUrl: 'https://www.google.com/maps/search/?api=1&query=5870+White+Eagle+Blvd+Bradenton+FL+34211',
    googleFormUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSeD_8HkfmPMtMhZjhQtOjhVdGxDSYX6CYUETC0sEWw20qKakQ/viewform',
    googleFormEmbedUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSeD_8HkfmPMtMhZjhQtOjhVdGxDSYX6CYUETC0sEWw20qKakQ/viewform?embedded=true',
    tour: null,
    comingSoon: 'Coming Fall 2026',
    shortBlurb: 'Our newest campus in Bradenton, Florida—opening Fall 2026. Reach out to share your interest in enrollment.',
  },
];

export function getLocation(slug: string) {
  return locations.find((l) => l.slug === slug);
}

export function locationsWithTours() {
  return locations.filter((l) => l.tour);
}
