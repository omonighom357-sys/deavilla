export interface MaterialSwatch {
  label: string;
  hex: string;
}

export interface HotelSuite {
  id: string;
  code: string;
  name: string;
  category: string;
  image: string;
  aspectClass: string;
  nightlyRate: number;
  sizeSqm: number;
  bedType: string;
  maxGuests: number;
  tagline: string;
  description: string;
  highlights: string[];
  finishes: MaterialSwatch[];
  bookable: boolean;
}

export interface JourneyStep {
  stepNumber: number;
  title: string;
  detail: string;
  metricLabel: string;
  metricValue: string;
}

export interface HotelJourneyChapter {
  id: string;
  suiteId: string;
  kicker: string;
  headline: string;
  directionNote: string;
  image: string;
  steps: JourneyStep[];
}

export const HOTEL_EXTERIOR_SRC = '/assets/aistudio/IMG-20261219-WA4924_3105186b.jpg';

export const HOTEL_INFO = {
  name: 'De-Avila Hotel',
  shortLocation: 'International Boutique Residence · Nigeria',
  streetAddress: 'De-Avila Hotel Gatehouse',
  locality: 'Private Gated Compound · 24-Hour Security & Front Desk',
  corridor: 'Executive & International Guest Residence',
  checkIn: '14:00 WAT',
  checkOut: '12:00 WAT',
  receptionHours: '24-Hour Front Desk & Gate Security',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=De-Avila+Hotel+Nigeria',
};

export const HOTEL_SPACES: HotelSuite[] = [
  {
    id: 'emerald-presidential',
    code: 'Suite 01',
    name: 'Emerald Presidential Suite',
    category: 'Signature Sanctuary',
    image: '/assets/aistudio/inpaint_text_10_54ed33a5.jpg',
    aspectClass: 'aspect-[3/4]',
    nightlyRate: 85000,
    sizeSqm: 48,
    bedType: 'King Velvet',
    maxGuests: 2,
    tagline: 'Floor-to-ceiling emerald tufting, walnut flutes, and warm cove glow.',
    description:
      'Anchored by a towering deep-emerald tufted velvet headboard and sculptural asymmetrical mirror, the Emerald Presidential Suite pairs warm recessed ceiling illumination with a curved burnt-sienna lounge chair and stone coffee table.',
    highlights: [
      'Floor-to-ceiling emerald tufted headboard',
      'Curved velvet lounge & marble coffee table',
      'Warm recessed LED tray ceiling lighting',
      'Acoustic walnut slat feature wall',
    ],
    finishes: [
      { label: 'Emerald Velvet', hex: '#1E3A2F' },
      { label: 'Burnt Sienna', hex: '#8A4128' },
      { label: 'Warm Walnut', hex: '#7A5230' },
      { label: 'Champagne Brass', hex: '#C9A45C' },
    ],
    bookable: true,
  },
  {
    id: 'walnut-executive',
    code: 'Suite 02',
    name: 'Walnut Executive King',
    category: 'Architectural King',
    image: '/assets/aistudio/unnamed__29__010ec6e2.webp',
    aspectClass: 'aspect-[3/4]',
    nightlyRate: 68000,
    sizeSqm: 38,
    bedType: 'King Upholstered',
    maxGuests: 2,
    tagline: 'Fluted charcoal-and-timber walls with sculptural twin wall sconces.',
    description:
      'Designed around rich vertical walnut grain and matte charcoal fluting, this executive room delivers dramatic evening serenity with warm twin sconces, marbled porcelain flooring, and bespoke bedside master lighting controls.',
    highlights: [
      'Fluted walnut and matte charcoal headboard wall',
      'Marbled porcelain floors & open timber wardrobe',
      'Dual bedside control switches & direct desk phone',
      'Crisp 400-thread hotel linens with amber runner',
    ],
    finishes: [
      { label: 'Fluted Charcoal', hex: '#2B2E33' },
      { label: 'Smoked Walnut', hex: '#634128' },
      { label: 'Amber Runner', hex: '#B88446' },
      { label: 'Vein Marble', hex: '#D8D4CC' },
    ],
    bookable: true,
  },
  {
    id: 'caramel-signature',
    code: 'Suite 03',
    name: 'Caramel Signature Room',
    category: 'Boutique Queen',
    image: '/assets/aistudio/unnamed__23__87d93cd5.webp',
    aspectClass: 'aspect-[3/4]',
    nightlyRate: 56000,
    sizeSqm: 34,
    bedType: 'Queen Leather',
    maxGuests: 2,
    tagline: 'Warm caramel leather upholstery, botanical art, and glossy wardrobe cabinetry.',
    description:
      'Bathed in soft warm-toned wood flooring and brass pendant light, the Caramel Signature Room features a tufted saddle-leather bed and matching ottoman bench alongside an upholstered lounge corner and marble side table.',
    highlights: [
      'Tufted saddle-leather headboard & bench',
      'High-gloss taupe built-in wardrobe',
      'Dedicated armchair & marble-top side table',
      'Split inverter climate control & pendant lamp',
    ],
    finishes: [
      { label: 'Saddle Leather', hex: '#7A4E33' },
      { label: 'Taupe Lacquer', hex: '#A59E92' },
      { label: 'Warm Oak Floor', hex: '#8F6239' },
      { label: 'Carrara Top', hex: '#EAE7E1' },
    ],
    bookable: true,
  },
  {
    id: 'timber-deluxe',
    code: 'Suite 04',
    name: 'Timber Studio Deluxe',
    category: 'Business & Stay',
    image: '/assets/aistudio/unnamed__12__6cdc0a26.webp',
    aspectClass: 'aspect-[3/4]',
    nightlyRate: 52000,
    sizeSqm: 32,
    bedType: 'King Crisp Linen',
    maxGuests: 2,
    tagline: 'Floating console workstation, smart TV, and vertical oak slatting.',
    description:
      'Tailored for extended executive visits and restful nights alike, the Timber Studio Deluxe pairs an illuminated circular vanity mirror and full-length floating console desk with blackout drapery and smart entertainment.',
    highlights: [
      'Floating workstation console & ergonomic chair',
      'Wall-mounted smart TV & high-speed fiber Wi-Fi',
      'Vertical oak slat accent with backlit mirror',
      'Full blackout curtains & whisper-quiet AC',
    ],
    finishes: [
      { label: 'Golden Oak Slat', hex: '#A46F38' },
      { label: 'Crisp Linen', hex: '#F3F2EE' },
      { label: 'Stone Drapery', hex: '#8D8E90' },
      { label: 'Matte Obsidian', hex: '#1B1D1E' },
    ],
    bookable: true,
  },
  {
    id: 'de-avila-facade',
    code: 'Residence',
    name: 'De-Avila Facade & Grounds',
    category: 'Architecture & Arrival',
    image: HOTEL_EXTERIOR_SRC,
    aspectClass: 'aspect-[4/3]',
    nightlyRate: 52000,
    sizeSqm: 1200,
    bedType: 'Gated Compound',
    maxGuests: 4,
    tagline: 'Slate-blue masonry, sapphire roofline lighting, and international flagpoles.',
    description:
      'Framed by black marble gate pillars, glowing cobalt globe lamps, and five international flags lining the landscaped perimeter, De-Avila Hotel balances stately curb presence with secure, private courtyard living and 24-hour power.',
    highlights: [
      'Black marble-clad gatehouse & electric fence security',
      'Sapphire architectural roofline LED illumination',
      'International flag-lined front wall & paved street access',
      'Recessed ochre upper balcony & 24-hour uninterrupted power',
    ],
    finishes: [
      { label: 'Slate Blue', hex: '#8EAAC4' },
      { label: 'Cobalt Trim', hex: '#2563EB' },
      { label: 'Black Marble', hex: '#0F172A' },
      { label: 'Ochre Balcony', hex: '#C9A45C' },
    ],
    bookable: false,
  },
];

export const JOURNEY_TOP_DOWN: HotelJourneyChapter = {
  id: 'journey-emerald',
  suiteId: 'emerald-presidential',
  kicker: 'Chapter 1. Arrival to Rest',
  headline: 'From the black marble gatehouse to the final pillow.',
  directionNote: 'Scroll forward to follow the guest arrival, or select any stage to inspect.',
  image: '/assets/aistudio/inpaint_text_10_54ed33a5.jpg',
  steps: [
    {
      stepNumber: 1,
      title: 'Arrive past the international flags.',
      detail:
        'Pull up to the black marble gate pillars lit by cool cobalt globe lamps and lined with five international flags. Uniformed security, discreet check-in, and private on-site parking greet every arrival.',
      metricLabel: 'Arrival',
      metricValue: 'Gated Flagship Entry',
    },
    {
      stepNumber: 2,
      title: 'Step inside timber and velvet.',
      detail:
        'Your keycard unlocks fluted walnut paneling, floor-to-ceiling emerald velvet upholstery, and pre-chilled split climate control tuned for immediate calm.',
      metricLabel: 'Suite Area',
      metricValue: '48 m² Sanctuary',
    },
    {
      stepNumber: 3,
      title: 'Unwind in warm cove light.',
      detail:
        'Settle into the burnt-sienna lounge chair beside the marble coffee table while diffused ceiling LED coves and sculptural glass pendants soften the evening.',
      metricLabel: 'Lighting',
      metricValue: 'Warm 2700K Cove',
    },
    {
      stepNumber: 4,
      title: 'Rest beneath crisp white cotton.',
      detail:
        'Blackout curtains seal out the night over 400-thread-count hotel linens, uninterrupted 24-hour power, and fresh morning breakfast delivered on request.',
      metricLabel: 'Power & Quiet',
      metricValue: '24/7 Uninterrupted',
    },
  ],
};

export const JOURNEY_BOTTOM_UP: HotelJourneyChapter = {
  id: 'journey-walnut',
  suiteId: 'walnut-executive',
  kicker: 'Chapter 2. Evening to Morning',
  headline: 'Equally effortless in reverse — from late return to morning checkout.',
  directionNote: 'Continue downward or reverse upward; every room transition stays mirrored.',
  image: '/assets/aistudio/unnamed__29__010ec6e2.webp',
  steps: [
    {
      stepNumber: 1,
      title: 'Dim the sconces from bedside.',
      detail:
        'Reach across to the flush matte-black master switch panel beside your king pillow to bathe the fluted walnut wall in gentle amber glow.',
      metricLabel: 'Controls',
      metricValue: 'Bedside Master Panel',
    },
    {
      stepNumber: 2,
      title: 'Prepare with effortless clarity.',
      detail:
        'Open-shelf dark walnut wardrobes and full-height marbled porcelain tiles keep luggage, tailored attire, and daily essentials organized at a glance.',
      metricLabel: 'Storage',
      metricValue: 'Bespoke Walnut Closet',
    },
    {
      stepNumber: 3,
      title: 'Stay connected without interruption.',
      detail:
        'Direct room-to-concierge telephone access and high-speed fiber Wi-Fi keep executive calls, private dining orders, and airport transfers instant.',
      metricLabel: 'Connectivity',
      metricValue: 'Fiber Wi-Fi & Intercom',
    },
    {
      stepNumber: 4,
      title: 'Step onto the sunlit balcony.',
      detail:
        'Take coffee beneath the recessed ochre upper balcony or head out through the wrought-iron sliding gate for seamless morning departures.',
      metricLabel: 'Checkout',
      metricValue: '12:00 WAT Standard',
    },
  ],
};

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}
