export type CategoryId =
  | 'all'
  | 'wedding'
  | 'engagement'
  | 'baby-shower'
  | 'naming-ceremony'
  | 'thread-ceremony'
  | 'mundan-ceremony'
  | 'pooja'
  | 'anniversary'
  | 'inauguration'
  | 'birthday'
  | 'festival';

export interface EventCategory {
  id: CategoryId;
  name: string;
  shortLabel: string;
  sectionTitle: string;
  seoSubtitle: string;
  badgeGradient: string;
  ringColor: string;
  templateCount: number;
}

export type ArtworkVariant =
  | 'bridal-alta-steps'
  | 'lion-peacock-monogram'
  | 'bandhani-canopy'
  | 'ganesh-palace-arch'
  | 'gujarati-golden-kankotri'
  | 'pichwai-mughal-arch'
  | 'royal-ring-ceremony'
  | 'pastel-cradle-shower'
  | 'sacred-kalash-pooja'
  | 'golden-jubilee-toast'
  | 'grand-ribbon-opening'
  | 'tier-cake-celebration';

export interface InvitationTemplate {
  id: string;
  title: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  styleTag: 'Royal Traditional' | 'Modern Minimal' | 'Regional Kankotri' | 'Illustrated Caricature';
  language: string;
  durationSeconds: number;
  rating: string;
  usesCount: string;
  isPremium: boolean;
  artworkVariant: ArtworkVariant;
  defaultHeader: string;
  defaultNames: string;
  defaultMonogram: string;
  defaultDate: string;
  defaultVenue: string;
  musicTrack: string;
  keywords: string[];
}

export const EVENT_CATEGORIES: EventCategory[] = [
  {
    id: 'wedding',
    name: 'Wedding',
    shortLabel: 'Wedding',
    sectionTitle: 'Wedding Invitation Video',
    seoSubtitle: 'Royal Indian kankotri, palace floral arches, and traditional wedding video invites.',
    badgeGradient: 'linear-gradient(135deg, #59171B 0%, #9B3534 100%)',
    ringColor: '#9B3534',
    templateCount: 148,
  },
  {
    id: 'engagement',
    name: 'Engagement',
    shortLabel: 'Engagement',
    sectionTitle: 'Engagement Invitation Video',
    seoSubtitle: 'Elegant ring ceremony and sagaai invitation videos with romantic floral motion.',
    badgeGradient: 'linear-gradient(135deg, #642B73 0%, #8E44AD 100%)',
    ringColor: '#7A388A',
    templateCount: 64,
  },
  {
    id: 'baby-shower',
    name: 'Baby Shower',
    shortLabel: 'Baby Shower',
    sectionTitle: 'Baby Shower Invitation Video',
    seoSubtitle: 'Godh bharai and pastel celestial baby shower video templates ready in minutes.',
    badgeGradient: 'linear-gradient(135deg, #2D6A9F 0%, #569CD6 100%)',
    ringColor: '#3D82BE',
    templateCount: 52,
  },
  {
    id: 'naming-ceremony',
    name: 'Naming Ceremony',
    shortLabel: 'Naming Ceremony',
    sectionTitle: 'Naming Ceremony Invitation Video',
    seoSubtitle: 'Naamkaran sanskar and cradle ceremony video invites with soothing lullaby tracks.',
    badgeGradient: 'linear-gradient(135deg, #6E4720 0%, #9E6B38 100%)',
    ringColor: '#85582C',
    templateCount: 38,
  },
  {
    id: 'thread-ceremony',
    name: 'Thread Ceremony',
    shortLabel: 'Thread Ceremony',
    sectionTitle: 'Thread Ceremony Invitation Video',
    seoSubtitle: 'Auspicious Upanayana and Janeu sanskar digital invitation videos.',
    badgeGradient: 'linear-gradient(135deg, #B86B1B 0%, #D98A2B 100%)',
    ringColor: '#C87A24',
    templateCount: 29,
  },
  {
    id: 'mundan-ceremony',
    name: 'Mundan Ceremony',
    shortLabel: 'Mundan Ceremony',
    sectionTitle: 'Mundan Ceremony Invitation Video',
    seoSubtitle: 'Traditional Chudakarana and baby mundan celebration video invitations.',
    badgeGradient: 'linear-gradient(135deg, #434A75 0%, #60699E 100%)',
    ringColor: '#525A8A',
    templateCount: 24,
  },
  {
    id: 'pooja',
    name: 'Pooja',
    shortLabel: 'Pooja',
    sectionTitle: 'Pooja & Griha Pravesh Invitation Video',
    seoSubtitle: 'Satyanarayan katha, Sundarkand, and Griha Pravesh housewarming video invites.',
    badgeGradient: 'linear-gradient(135deg, #26632B 0%, #3E8E41 100%)',
    ringColor: '#327837',
    templateCount: 46,
  },
  {
    id: 'anniversary',
    name: 'Anniversary',
    shortLabel: 'Anniversary',
    sectionTitle: 'Anniversary Invitation Video',
    seoSubtitle: 'Silver and golden jubilee milestone celebration videos with photo timelines.',
    badgeGradient: 'linear-gradient(135deg, #6E2849 0%, #993D68 100%)',
    ringColor: '#833258',
    templateCount: 41,
  },
  {
    id: 'inauguration',
    name: 'Inauguration',
    shortLabel: 'Inauguration',
    sectionTitle: 'Grand Opening & Inauguration Video',
    seoSubtitle: 'Showroom launch, office opening, and ribbon-cutting ceremony video invites.',
    badgeGradient: 'linear-gradient(135deg, #1A236E 0%, #2D3A9E 100%)',
    ringColor: '#242E86',
    templateCount: 33,
  },
  {
    id: 'birthday',
    name: 'Birthday',
    shortLabel: 'Birthday',
    sectionTitle: 'Birthday Invitation Video',
    seoSubtitle: 'First birthday milestone, royal theme, and party celebration video invitations.',
    badgeGradient: 'linear-gradient(135deg, #C85A17 0%, #E67E22 100%)',
    ringColor: '#D66B1C',
    templateCount: 87,
  },
  {
    id: 'festival',
    name: 'Festival',
    shortLabel: 'Festival',
    sectionTitle: 'Festival Celebration Invitation Video',
    seoSubtitle: 'Navratri garba night, Diwali milan, and festive gathering video invitations.',
    badgeGradient: 'linear-gradient(135deg, #742882 0%, #9B4DCA 100%)',
    ringColor: '#863AA6',
    templateCount: 39,
  },
];

export const INVITATION_TEMPLATES: InvitationTemplate[] = [
  {
    id: 'wed-alta-steps',
    title: 'Shubh Vivah Bridal Alta & Payal Entrance',
    category: 'wedding',
    categoryLabel: 'Wedding',
    styleTag: 'Royal Traditional',
    language: 'Hindi & English',
    durationSeconds: 45,
    rating: '4.9',
    usesCount: '18.4k',
    isPremium: false,
    artworkVariant: 'bridal-alta-steps',
    defaultHeader: '|| Shree Ganeshay Namah ||',
    defaultNames: 'Aarav & Kavya',
    defaultMonogram: 'A | K',
    defaultDate: 'Sunday, 14 Dec 2026',
    defaultVenue: 'Rambagh Palace Lawns, Jaipur',
    musicTrack: 'Royal Shehnai & Santoor Symphony',
    keywords: ['wedding', 'bridal', 'alta', 'payal', 'traditional', 'red', 'hindu', 'shubh vivah'],
  },
  {
    id: 'wed-lion-peacock',
    title: 'Heritage Lion & Peacock Floral Crest',
    category: 'wedding',
    categoryLabel: 'Wedding',
    styleTag: 'Modern Minimal',
    language: 'English',
    durationSeconds: 38,
    rating: '5.0',
    usesCount: '24.1k',
    isPremium: true,
    artworkVariant: 'lion-peacock-monogram',
    defaultHeader: 'Together With Their Families',
    defaultNames: 'Aditya & Kriti',
    defaultMonogram: 'A | K',
    defaultDate: 'Friday, 18 Dec 2026',
    defaultVenue: 'Taj Falaknuma Palace, Hyderabad',
    musicTrack: 'Acoustic Harp & Sitar Fusion',
    keywords: ['wedding', 'monogram', 'peacock', 'lion', 'floral', 'pastel', 'crest', 'english'],
  },
  {
    id: 'wed-bandhani-canopy',
    title: 'Rajasthani Bandhani Canopy Mandala',
    category: 'wedding',
    categoryLabel: 'Wedding',
    styleTag: 'Royal Traditional',
    language: 'Hindi & Marwari',
    durationSeconds: 50,
    rating: '4.9',
    usesCount: '15.9k',
    isPremium: true,
    artworkVariant: 'bandhani-canopy',
    defaultHeader: 'Kesariya Padharo Mhare Desh',
    defaultNames: 'Siddharth & Prachi',
    defaultMonogram: 'S | P',
    defaultDate: 'Monday, 21 Dec 2026',
    defaultVenue: 'Umaid Bhawan Heritage Courtyard',
    musicTrack: 'Folk Rajasthani Manganiyar Tune',
    keywords: ['wedding', 'bandhani', 'umbrella', 'mandala', 'rajasthani', 'marwari', 'royal', 'sangeet'],
  },
  {
    id: 'wed-ganesh-palace-arch',
    title: 'Shree Ganeshay Namah Floral Arch Portrait',
    category: 'wedding',
    categoryLabel: 'Wedding',
    styleTag: 'Illustrated Caricature',
    language: 'English & Hindi',
    durationSeconds: 42,
    rating: '4.9',
    usesCount: '31.2k',
    isPremium: false,
    artworkVariant: 'ganesh-palace-arch',
    defaultHeader: '|| Shree Ganeshay Namah ||',
    defaultNames: 'Sagar & Pooja',
    defaultMonogram: 'SP',
    defaultDate: 'Wednesday, 23 Dec 2026',
    defaultVenue: 'The Leela Palace, Udaipur',
    musicTrack: 'Veena & Flute Mangalam',
    keywords: ['wedding', 'ganesh', 'couple', 'caricature', 'arch', 'portrait', 'sp', 'save the date'],
  },
  {
    id: 'wed-gujarati-kankotri',
    title: 'Swarnim Gujarati Kankotri Golden Scroll',
    category: 'wedding',
    categoryLabel: 'Wedding',
    styleTag: 'Regional Kankotri',
    language: 'Gujarati',
    durationSeconds: 55,
    rating: '5.0',
    usesCount: '27.6k',
    isPremium: true,
    artworkVariant: 'gujarati-golden-kankotri',
    defaultHeader: '|| શ્રી ગણેશાય નમઃ ||',
    defaultNames: 'ચિ. રિદ્ધિ સંગ ચિ. પાર્થ',
    defaultMonogram: 'R | P',
    defaultDate: 'ગુરુવાર, ૨૪ ડિસેમ્બર ૨૦૨૬',
    defaultVenue: 'માવાણી પરિવાર, રાજકોટ - અમદાવાદ',
    musicTrack: 'Lagniya Geet & Zanzar Beats',
    keywords: ['wedding', 'gujarati', 'kankotri', 'mavani', 'golden', 'scroll', 'regional', 'traditional'],
  },
  {
    id: 'wed-pichwai-arch',
    title: 'Pichwai Lotus Arch & Royal Baraat',
    category: 'wedding',
    categoryLabel: 'Wedding',
    styleTag: 'Regional Kankotri',
    language: 'Gujarati & Hindi',
    durationSeconds: 48,
    rating: '4.9',
    usesCount: '22.8k',
    isPremium: false,
    artworkVariant: 'pichwai-mughal-arch',
    defaultHeader: 'શ્રીનાથજી કૃપાથી શુભ વિવાહ',
    defaultNames: 'ચિ. ભૌતિક સંગ ચિ. નેન્સી',
    defaultMonogram: 'B | N',
    defaultDate: 'શનિવાર, ૨૬ ડિસેમ્બર ૨૦૨૬',
    defaultVenue: 'નવરંગપુરા ગ્રાન્ડ પેવેલિયન, અમદાવાદ',
    musicTrack: 'Shreenathji Haveli Flute',
    keywords: ['wedding', 'pichwai', 'peacock', 'arch', 'baraat', 'gujarati', 'kankotri', 'lotus'],
  },
  {
    id: 'eng-royal-rings',
    title: 'Crimson Velvet & Gold Ring Ceremony',
    category: 'engagement',
    categoryLabel: 'Engagement',
    styleTag: 'Royal Traditional',
    language: 'English & Hindi',
    durationSeconds: 35,
    rating: '4.9',
    usesCount: '12.4k',
    isPremium: false,
    artworkVariant: 'royal-ring-ceremony',
    defaultHeader: 'Shubh Sagaai Samaroh',
    defaultNames: 'Rohan & Meera',
    defaultMonogram: 'R | M',
    defaultDate: 'Sunday, 10 Jan 2027',
    defaultVenue: 'ITC Grand Bharat, Gurugram',
    musicTrack: 'Romantic Violin & Santoor',
    keywords: ['engagement', 'ring ceremony', 'sagaai', 'rings', 'crimson', 'velvet'],
  },
  {
    id: 'baby-celestial-cradle',
    title: 'Godh Bharai Lotus & Golden Cradle',
    category: 'baby-shower',
    categoryLabel: 'Baby Shower',
    styleTag: 'Modern Minimal',
    language: 'English & Hindi',
    durationSeconds: 32,
    rating: '4.9',
    usesCount: '9.8k',
    isPremium: false,
    artworkVariant: 'pastel-cradle-shower',
    defaultHeader: 'A Little Blessing Is On The Way',
    defaultNames: 'Ananya & Vikram',
    defaultMonogram: 'A | V',
    defaultDate: 'Saturday, 16 Jan 2027',
    defaultVenue: 'Roseate House Courtyard, New Delhi',
    musicTrack: 'Soothing Music Box & Flute',
    keywords: ['baby shower', 'godh bharai', 'simant', 'baby', 'cradle'],
  },
  {
    id: 'name-cradle-blessing',
    title: 'Shubh Naamkaran Golden Palna Invite',
    category: 'naming-ceremony',
    categoryLabel: 'Naming Ceremony',
    styleTag: 'Royal Traditional',
    language: 'Hindi & Gujarati',
    durationSeconds: 36,
    rating: '4.8',
    usesCount: '7.5k',
    isPremium: false,
    artworkVariant: 'pastel-cradle-shower',
    defaultHeader: '|| Shubh Naamkaran Sanskar ||',
    defaultNames: 'Baby of Neha & Karan',
    defaultMonogram: 'N | K',
    defaultDate: 'Sunday, 24 Jan 2027',
    defaultVenue: 'Grand Emerald Banquet, Mumbai',
    musicTrack: 'Vedic Blessing Chimes',
    keywords: ['naming ceremony', 'naamkaran', 'baby', 'cradle', 'palna'],
  },
  {
    id: 'thread-upanayana',
    title: 'Vedic Upanayana & Janeu Sanskar Scroll',
    category: 'thread-ceremony',
    categoryLabel: 'Thread Ceremony',
    styleTag: 'Royal Traditional',
    language: 'Sanskrit & English',
    durationSeconds: 40,
    rating: '4.9',
    usesCount: '5.2k',
    isPremium: true,
    artworkVariant: 'gujarati-golden-kankotri',
    defaultHeader: '|| श्री गणेशाय नमः • उपनयन संस्कार ||',
    defaultNames: 'Chi. Aarush Sharma',
    defaultMonogram: 'A S',
    defaultDate: 'Thursday, 28 Jan 2027',
    defaultVenue: 'Kashi Vishwanath Heritage Hall',
    musicTrack: 'Gayatri Mantra & Sitar',
    keywords: ['thread ceremony', 'upanayana', 'janeu', 'yagnopavit', 'vedic'],
  },
  {
    id: 'mundan-royal-blessing',
    title: 'Auspicious Mundan & Chudakarana Ceremony',
    category: 'mundan-ceremony',
    categoryLabel: 'Mundan Ceremony',
    styleTag: 'Illustrated Caricature',
    language: 'Hindi & English',
    durationSeconds: 34,
    rating: '4.8',
    usesCount: '6.1k',
    isPremium: false,
    artworkVariant: 'pichwai-mughal-arch',
    defaultHeader: '|| Shubh Mundan Sanskar ||',
    defaultNames: 'Little Vivaan Mehra',
    defaultMonogram: 'V M',
    defaultDate: 'Sunday, 31 Jan 2027',
    defaultVenue: 'Haridwar Ganges Courtyard',
    musicTrack: 'Mangal Flute Melody',
    keywords: ['mundan', 'chudakarana', 'baby', 'ceremony', 'head shaving'],
  },
  {
    id: 'pooja-vastu-kalash',
    title: 'Griha Pravesh & Vastu Kalash Pooja',
    category: 'pooja',
    categoryLabel: 'Pooja',
    styleTag: 'Royal Traditional',
    language: 'Hindi & English',
    durationSeconds: 40,
    rating: '5.0',
    usesCount: '19.3k',
    isPremium: false,
    artworkVariant: 'sacred-kalash-pooja',
    defaultHeader: '|| Shubh Griha Pravesh & Vastu Poojan ||',
    defaultNames: 'The Deshmukh Family',
    defaultMonogram: 'D F',
    defaultDate: 'Wednesday, 03 Feb 2027',
    defaultVenue: 'Villa 14, Palm Meadows, Pune',
    musicTrack: 'Temple Bells & Shankhnaad',
    keywords: ['pooja', 'griha pravesh', 'housewarming', 'vastu', 'satyanarayan', 'kalash'],
  },
  {
    id: 'anniv-golden-jubilee',
    title: '25th Silver & Golden Jubilee Celebration',
    category: 'anniversary',
    categoryLabel: 'Anniversary',
    styleTag: 'Modern Minimal',
    language: 'English',
    durationSeconds: 44,
    rating: '4.9',
    usesCount: '11.2k',
    isPremium: true,
    artworkVariant: 'golden-jubilee-toast',
    defaultHeader: 'Celebrating 25 Years of Togetherness',
    defaultNames: 'Rajesh & Sunita Malhotra',
    defaultMonogram: 'R | S',
    defaultDate: 'Saturday, 06 Feb 2027',
    defaultVenue: 'The Oberoi Grand Ballroom, Kolkata',
    musicTrack: 'Classic Orchestral Waltz',
    keywords: ['anniversary', '25th', '50th', 'jubilee', 'couple', 'milestone'],
  },
  {
    id: 'inaug-grand-ribbon',
    title: 'Royal Ribbon Cutting & Showroom Launch',
    category: 'inauguration',
    categoryLabel: 'Inauguration',
    styleTag: 'Modern Minimal',
    language: 'English',
    durationSeconds: 30,
    rating: '4.9',
    usesCount: '8.7k',
    isPremium: false,
    artworkVariant: 'grand-ribbon-opening',
    defaultHeader: 'Grand Inauguration Ceremony',
    defaultNames: 'Zaveri Heritage Jewels Flagship',
    defaultMonogram: 'Z H',
    defaultDate: 'Monday, 08 Feb 2027 • 10:30 AM',
    defaultVenue: 'CG Road Luxury Arcade, Ahmedabad',
    musicTrack: 'Uplifting Orchestral Fanfare',
    keywords: ['inauguration', 'grand opening', 'ribbon cutting', 'showroom', 'business', 'launch'],
  },
  {
    id: 'bday-royal-first',
    title: 'Royal Crown & Golden Tier Cake Birthday',
    category: 'birthday',
    categoryLabel: 'Birthday',
    styleTag: 'Illustrated Caricature',
    language: 'English',
    durationSeconds: 35,
    rating: '4.9',
    usesCount: '16.5k',
    isPremium: false,
    artworkVariant: 'tier-cake-celebration',
    defaultHeader: 'Join Us For A Royal Birthday Bash',
    defaultNames: 'Prince Kabir Turns One',
    defaultMonogram: 'K 1',
    defaultDate: 'Sunday, 14 Feb 2027 • 6:00 PM',
    defaultVenue: 'JW Marriott Lawn, Chandigarh',
    musicTrack: 'Festive Celebration Xylophone',
    keywords: ['birthday', 'first birthday', 'cake', 'party', 'kids', 'celebration'],
  },
  {
    id: 'fest-diwali-navratri',
    title: 'Shubh Deepavali & Raas Garba Night',
    category: 'festival',
    categoryLabel: 'Festival',
    styleTag: 'Royal Traditional',
    language: 'Hindi & English',
    durationSeconds: 38,
    rating: '4.9',
    usesCount: '10.9k',
    isPremium: false,
    artworkVariant: 'bandhani-canopy',
    defaultHeader: 'Sparkling Festive Milan Samaroh',
    defaultNames: 'Hosted by Shah & Mehta Parivar',
    defaultMonogram: 'S | M',
    defaultDate: 'Friday, 19 Feb 2027 • 8:00 PM',
    defaultVenue: 'Karnavati Club Lawn, Ahmedabad',
    musicTrack: 'Festive Dhol & Bansuri',
    keywords: ['festival', 'garba', 'navratri', 'diwali', 'celebration', 'dandiya'],
  },
];

export interface FilterCriteria {
  category: CategoryId;
  searchQuery: string;
  styleTag?: string;
  onlyFavorites?: boolean;
  favoriteIds?: string[];
}

/**
 * Pure filtering function for invitation video templates.
 * Matches category (unless 'all' or overridden by broad search), style tag, favorites, and search query.
 */
export function filterInvitations(
  templates: InvitationTemplate[],
  criteria: FilterCriteria
): InvitationTemplate[] {
  const normalizedQuery = criteria.searchQuery.trim().toLowerCase();

  return templates.filter((item) => {
    if (criteria.onlyFavorites && criteria.favoriteIds) {
      if (!criteria.favoriteIds.includes(item.id)) {
        return false;
      }
    }

    if (criteria.styleTag && criteria.styleTag !== 'All Styles') {
      if (item.styleTag !== criteria.styleTag) {
        return false;
      }
    }

    // When there is no search query, strictly filter by the active category (unless 'all')
    if (!normalizedQuery && criteria.category !== 'all') {
      if (item.category !== criteria.category) {
        return false;
      }
    }

    // When a search query is entered, match across title, categoryLabel, language, defaultNames, and keywords
    if (normalizedQuery) {
      if (criteria.category !== 'all' && item.category !== criteria.category) {
        // Also allow matching if user stays on a category or searches globally when category matches
        const queryNamesAnotherCategory = EVENT_CATEGORIES.some(
          (cat) => cat.id !== criteria.category && normalizedQuery.includes(cat.name.toLowerCase())
        );
        if (!queryNamesAnotherCategory) {
          return false;
        }
      }

      const searchableText = [
        item.title,
        item.categoryLabel,
        item.styleTag,
        item.language,
        item.defaultNames,
        item.defaultHeader,
        ...item.keywords,
      ]
        .join(' ')
        .toLowerCase();

      const terms = normalizedQuery.split(/\s+/).filter(Boolean);
      const matchesAllTerms = terms.every((term) => searchableText.includes(term));
      if (!matchesAllTerms) {
        return false;
      }
    }

    return true;
  });
}

export function getCategoryMeta(categoryId: CategoryId): EventCategory {
  if (categoryId === 'all') {
    return {
      id: 'all',
      name: 'All Categories',
      shortLabel: 'All Events',
      sectionTitle: 'All Special Event Invitation Videos',
      seoSubtitle: 'Browse our complete collection of 600+ handcrafted vertical HD invitation videos.',
      badgeGradient: 'linear-gradient(135deg, #59171B 0%, #9B3534 100%)',
      ringColor: '#9B3534',
      templateCount: 601,
    };
  }
  return (
    EVENT_CATEGORIES.find((c) => c.id === categoryId) ?? EVENT_CATEGORIES[0]
  );
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
