export type AppMode = 'student' | 'business';

export type StudentTab = 'explore' | 'deals' | 'saved' | 'you';
export type BusinessTab = 'overview' | 'campaigns' | 'menu' | 'inbox';

export type ScreenRoute =
  | { kind: 'student-tab'; tab: StudentTab }
  | { kind: 'cafe-detail'; cafeId: string }
  | { kind: 'redeem-deal'; cafeId: string }
  | { kind: 'business-tab'; tab: BusinessTab }
  | { kind: 'choose-plan' };

export interface CafeMenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  popular?: boolean;
}

export interface Cafe {
  id: string;
  name: string;
  detailHeadline: string;
  detailSubtitle: string;
  fullLocationName: string;
  address: string;
  neighborhood: string;
  rating: number;
  reviewCount: number;
  distance: string;
  distanceMiles: number;
  hoursShort: string;
  hoursFull: string;
  outletsCount: number;
  wifi: string;
  vibe: string;
  noiseTag: string;
  checkedInCount: number;
  userCheckedIn: boolean;
  saved: boolean;
  hasStudentDeal: boolean;
  mapBadge: string;
  mapX: number; // percentage 0..100
  mapY: number; // percentage 0..100
  dealTitle: string;
  dealPercentLabel: string;
  dealSubtitle: string;
  couponCode: string;
  couponTerms: string;
  photo: string;
  menu: CafeMenuItem[];
}

export interface BusinessCampaign {
  id: string;
  name: string;
  headline: string;
  subtitle: string;
  dealType: 'percent' | 'fixed';
  discountValue: string;
  redemptionLimit: string;
  startDate: string;
  endDate: string;
  audience: string;
  uses: number;
}

export type MenuCategory = 'Coffee' | 'Pastries' | 'Other';

export interface OwnerMenuItem {
  id: string;
  category: MenuCategory;
  name: string;
  description: string;
  price: number;
  available: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'student' | 'owner';
  text: string;
  time: string;
  readReceipt?: string;
}

export interface StudentThread {
  id: string;
  studentName: string;
  verification: string;
  unread: boolean;
  dateLabel: string;
  messages: ChatMessage[];
}

export interface AnnouncementItem {
  id: string;
  title: string;
  body: string;
  sentAt: string;
  reach: string;
}

export interface AnalyticsRange {
  id: '7d' | '30d' | '90d';
  label: string;
  dateWindow: string;
  studentVisits: number;
  visitsDelta: string;
  returnRate: number;
  returnDelta: string;
  chartPoints: number[]; // percentages 0..55
  xLabels: [string, string, string];
}

export const INITIAL_CAFES: Cafe[] = [
  {
    id: 'good-time',
    name: 'Good Time',
    detailHeadline: 'Good Time\nLong Beach',
    detailSubtitle: 'The daily dive.',
    fullLocationName: 'Good Time Long Beach',
    address: '1322 Coronado Ave, Long Beach',
    neighborhood: 'Belmont Heights',
    rating: 4.8,
    reviewCount: 164,
    distance: '0.4 mi',
    distanceMiles: 0.4,
    hoursShort: 'Open until 8 pm',
    hoursFull: 'Open now · 7 am–8 pm',
    outletsCount: 12,
    wifi: 'Fast & free',
    vibe: 'Study-friendly',
    noiseTag: 'Quiet now',
    checkedInCount: 8,
    userCheckedIn: false,
    saved: true,
    hasStudentDeal: true,
    mapBadge: '20% off',
    mapX: 65,
    mapY: 46,
    dealTitle: '20% off your first coffee',
    dealPercentLabel: '20% off',
    dealSubtitle: 'One coffee. One very good study session.',
    couponCode: '482 916',
    couponTerms: 'Valid today until 8 pm · One-time use',
    photo: '/src/assets/images/cafe_good_time_1796624193980.jpg',
    menu: [
      { id: 'gt-1', name: 'Mocha Tesora', description: 'Rich cocoa blend, velvety steamed milk', price: 5.5, popular: true },
      { id: 'gt-2', name: 'Almond croissant', description: 'Flaky pastry filled with toasted frangipane', price: 4.25, popular: true },
      { id: 'gt-3', name: 'Oat milk latte', description: 'Double espresso, creamy oat milk', price: 5.5 },
      { id: 'gt-4', name: 'Cold brew tonic', description: 'Slow-steeped 18 hours, bright citrus peel', price: 5.0 },
    ],
  },
  {
    id: 'philz-2nd',
    name: 'Philz on 2nd Street',
    detailHeadline: 'Philz on 2nd\nStreet',
    detailSubtitle: 'The daily dive.',
    fullLocationName: 'Philz on 2nd Street',
    address: '4801 E 2nd St, Long Beach',
    neighborhood: 'Belmont Shore',
    rating: 4.8,
    reviewCount: 128,
    distance: '0.4 mi',
    distanceMiles: 0.4,
    hoursShort: 'Open until 8 pm',
    hoursFull: 'Open now · 7 am–8 pm',
    outletsCount: 12,
    wifi: 'Fast & free',
    vibe: 'Study-friendly',
    noiseTag: 'Lively hum',
    checkedInCount: 8,
    userCheckedIn: false,
    saved: true,
    hasStudentDeal: true,
    mapBadge: '15%',
    mapX: 34,
    mapY: 79,
    dealTitle: '20% off your first coffee',
    dealPercentLabel: '20% off',
    dealSubtitle: 'One coffee. One very good study session.',
    couponCode: '519 304',
    couponTerms: 'Valid today until 8 pm · One-time use',
    photo: '/src/assets/images/cafe_philz_second_1796624194619.jpg',
    menu: [
      { id: 'ph-1', name: 'Mocha Tesora', description: 'Handcrafted dark roast with sweet cream', price: 5.5, popular: true },
      { id: 'ph-2', name: 'Almond croissant', description: 'Baked fresh every morning, dusted sugar', price: 4.25, popular: true },
      { id: 'ph-3', name: 'Mint Mojito Iced', description: 'Fresh muddled mint, creamy sweet coffee', price: 5.75 },
      { id: 'ph-4', name: 'Philtered Soul', description: 'Hazelnut notes, medium roast pour-over', price: 4.95 },
    ],
  },
  {
    id: 'daily-grind',
    name: 'The Daily Grind',
    detailHeadline: 'The Daily\nGrind',
    detailSubtitle: 'The daily dive.',
    fullLocationName: 'The Daily Grind Long Beach',
    address: '2740 E 4th St, Long Beach',
    neighborhood: 'Retro Row',
    rating: 4.9,
    reviewCount: 210,
    distance: '0.6 mi',
    distanceMiles: 0.6,
    hoursShort: 'Open until 9 pm',
    hoursFull: 'Open now · 6:30 am–9 pm',
    outletsCount: 16,
    wifi: 'Gigabit Wi-Fi',
    vibe: 'Deep focus',
    noiseTag: 'Quiet now',
    checkedInCount: 14,
    userCheckedIn: false,
    saved: false,
    hasStudentDeal: true,
    mapBadge: '$4',
    mapX: 24,
    mapY: 28,
    dealTitle: '$4 iced latte · 2–5 pm',
    dealPercentLabel: '$4 latte',
    dealSubtitle: 'Afternoon reset fuel for Beach students.',
    couponCode: '738 205',
    couponTerms: 'Valid today 2 pm–5 pm · One-time use',
    photo: '/src/assets/images/cafe_daily_grind_1796624195187.jpg',
    menu: [
      { id: 'dg-1', name: 'Oat milk latte', description: 'Double espresso, oat milk', price: 5.5, popular: true },
      { id: 'dg-2', name: 'Cold brew', description: 'Slow-steeped for 18 hours', price: 4.75, popular: true },
      { id: 'dg-3', name: 'Matcha latte', description: 'Ceremonial matcha, your milk', price: 5.75 },
      { id: 'dg-4', name: 'Cardamom bun', description: 'Warm braided brioche with pearl sugar', price: 4.5 },
    ],
  },
  {
    id: 'rose-park',
    name: 'Rose Park Roasters',
    detailHeadline: 'Rose Park\nRoasters',
    detailSubtitle: 'The daily dive.',
    fullLocationName: 'Rose Park Roasters Ocean',
    address: '3044 E 4th St, Long Beach',
    neighborhood: 'East Village',
    rating: 4.7,
    reviewCount: 94,
    distance: '0.9 mi',
    distanceMiles: 0.9,
    hoursShort: 'Open until 6 pm',
    hoursFull: 'Open now · 7 am–6 pm',
    outletsCount: 6,
    wifi: 'Fast & free',
    vibe: 'Bright patio',
    noiseTag: 'Sunny patio',
    checkedInCount: 5,
    userCheckedIn: false,
    saved: false,
    hasStudentDeal: false,
    mapBadge: '$5',
    mapX: 84,
    mapY: 68,
    dealTitle: '$5 matcha & pastry pairing',
    dealPercentLabel: '$5 deal',
    dealSubtitle: 'Coastal roast & sunlit patio tables.',
    couponCode: '294 610',
    couponTerms: 'Valid today until 6 pm · One-time use',
    photo: '/src/assets/images/cafe_rose_park_1796624195142.jpg',
    menu: [
      { id: 'rp-1', name: 'Ceremonial Matcha', description: 'Uji green tea whisked to order', price: 5.75, popular: true },
      { id: 'rp-2', name: 'Honey Lavender Latte', description: 'Local wildflower honey & espresso', price: 5.95, popular: true },
      { id: 'rp-3', name: 'Blueberry muffin', description: 'Lemon zest streusel topping', price: 4.0 },
    ],
  },
];

export const ANALYTICS_RANGES: AnalyticsRange[] = [
  {
    id: '30d',
    label: 'Last 30 days',
    dateWindow: 'Jun 1 – Jun 30',
    studentVisits: 248,
    visitsDelta: '18% vs. last month',
    returnRate: 42,
    returnDelta: '8 pts vs. last month',
    chartPoints: [24, 30, 26, 40, 37, 48],
    xLabels: ['Jun 1', 'Jun 15', 'Jun 30'],
  },
  {
    id: '7d',
    label: 'Last 7 days',
    dateWindow: 'Jun 24 – Jun 30',
    studentVisits: 74,
    visitsDelta: '24% vs. last week',
    returnRate: 46,
    returnDelta: '5 pts vs. last week',
    chartPoints: [34, 38, 36, 42, 45, 49],
    xLabels: ['Jun 24', 'Jun 27', 'Jun 30'],
  },
  {
    id: '90d',
    label: 'Last 90 days',
    dateWindow: 'Apr 1 – Jun 30',
    studentVisits: 692,
    visitsDelta: '31% vs. prior quarter',
    returnRate: 39,
    returnDelta: '11 pts vs. prior quarter',
    chartPoints: [18, 23, 29, 31, 38, 44],
    xLabels: ['Apr 1', 'May 15', 'Jun 30'],
  },
];

export const INITIAL_CAMPAIGNS: BusinessCampaign[] = [
  {
    id: 'camp-1',
    name: 'First coffee, on us. Almost.',
    headline: 'First coffee, on us. Almost.',
    subtitle: '20% off first coffee',
    dealType: 'percent',
    discountValue: '20%',
    redemptionLimit: '150 students',
    startDate: 'Jun 1, 2025',
    endDate: 'Jun 30, 2025',
    audience: 'Verified Long Beach students',
    uses: 86,
  },
  {
    id: 'camp-2',
    name: 'The afternoon reset',
    headline: 'The afternoon reset',
    subtitle: '$4 iced latte · 2–5 pm',
    dealType: 'fixed',
    discountValue: '$4',
    redemptionLimit: '100 students',
    startDate: 'Jun 10, 2025',
    endDate: 'Jun 30, 2025',
    audience: 'Verified Long Beach students',
    uses: 54,
  },
];

export const INITIAL_OWNER_MENU: OwnerMenuItem[] = [
  {
    id: 'om-1',
    category: 'Coffee',
    name: 'Oat milk latte',
    description: 'Double espresso, oat milk',
    price: 5.5,
    available: true,
  },
  {
    id: 'om-2',
    category: 'Coffee',
    name: 'Cold brew',
    description: 'Slow-steeped for 18 hours',
    price: 4.75,
    available: true,
  },
  {
    id: 'om-3',
    category: 'Coffee',
    name: 'Matcha latte',
    description: 'Ceremonial matcha, your milk',
    price: 5.75,
    available: true,
  },
  {
    id: 'om-4',
    category: 'Coffee',
    name: 'Vanilla flat white',
    description: 'Espresso, vanilla, microfoam',
    price: 5.25,
    available: false,
  },
  {
    id: 'om-5',
    category: 'Pastries',
    name: 'Almond croissant',
    description: 'Flaky pastry, toasted almonds',
    price: 4.25,
    available: true,
  },
  {
    id: 'om-6',
    category: 'Pastries',
    name: 'Blueberry scone',
    description: 'Buttermilk glaze, fresh berries',
    price: 3.95,
    available: true,
  },
  {
    id: 'om-7',
    category: 'Pastries',
    name: 'Cinnamon brioche',
    description: 'Brown butter, cardamom sugar',
    price: 4.5,
    available: false,
  },
  {
    id: 'om-8',
    category: 'Other',
    name: 'Sparkling yuzu tea',
    description: 'Chilled citrus tonic, botanicals',
    price: 4.5,
    available: true,
  },
  {
    id: 'om-9',
    category: 'Other',
    name: 'House chai latte',
    description: 'Spiced black tea, steamed milk',
    price: 5.25,
    available: true,
  },
];

export const INITIAL_THREADS: StudentThread[] = [
  {
    id: 'thread-maya',
    studentName: 'Maya Chen',
    verification: 'Verified student · CSULB',
    unread: false,
    dateLabel: 'TODAY, 10:24 AM',
    messages: [
      {
        id: 'm-1',
        sender: 'student',
        text: 'Hi! Is there room for a study group of 4 this afternoon? We’re hoping to grab a table near an outlet.',
        time: '10:24 am',
      },
      {
        id: 'm-2',
        sender: 'owner',
        text: 'Absolutely! Our big table by the window has outlets. Come by after 2 pm — and don’t forget your student coffee deal ☕',
        time: '10:26 am',
        readReceipt: 'Read · 10:27 am',
      },
      {
        id: 'm-3',
        sender: 'student',
        text: 'Perfect, see you then! Thank you.',
        time: '10:28 am',
      },
    ],
  },
  {
    id: 'thread-diego',
    studentName: 'Diego Morales',
    verification: 'Verified student · CSULB',
    unread: true,
    dateLabel: 'TODAY, 9:12 AM',
    messages: [
      {
        id: 'm-d1',
        sender: 'student',
        text: 'Hey! Do you still have almond croissants left before my 10 am lecture?',
        time: '9:12 am',
      },
    ],
  },
  {
    id: 'thread-priya',
    studentName: 'Priya Patel',
    verification: 'Verified student · CSULB',
    unread: true,
    dateLabel: 'YESTERDAY, 4:40 PM',
    messages: [
      {
        id: 'm-p1',
        sender: 'student',
        text: 'Quick question — does the 20% student perk work on iced matcha lattes too?',
        time: '4:40 pm',
      },
    ],
  },
];

export const INITIAL_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    title: 'Finals Week Late Hours',
    body: 'We are staying open until 10 pm Mon–Thu with extra power strips along the patio bar.',
    sentAt: 'Yesterday · 3:15 pm',
    reach: '184 nearby students',
  },
  {
    id: 'ann-2',
    title: 'Fresh Batch of Almond Croissants',
    body: 'Just pulled out of the oven! Show your Sharksipz student ID for 20% off any coffee pairing.',
    sentAt: 'Jun 18 · 8:30 am',
    reach: '212 nearby students',
  },
];
