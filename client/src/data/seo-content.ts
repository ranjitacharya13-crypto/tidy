/**
 * Original, verified SEO content for Tidy.
 * No fabricated business address, phone, reviews, testimonials, or coverage claims.
 * Service facts (inclusions, exclusions, packages) come from catalog-snapshot.json,
 * which mirrors the seeded MongoDB catalogue.
 */

export interface Faq {
  question: string;
  answer: string;
}

export interface SeoServiceContent {
  slug: string;
  keyword: string;
  secondaryKeywords: string[];
  intro: string;
  details: string[];
  benefits: string[];
  process: string[];
  faqs: Faq[];
}

export interface SeoLocationContent {
  slug: string;
  city: string;
  state: string;
  keyword: string;
  intro: string;
  localContext: string;
  faqs: Faq[];
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  datePublished: string;
  dateModified: string;
  image: string;
  keywords: string[];
  relatedServices: string[];
  sections: BlogSection[];
}

export const SITE_NAME = 'Tidy';
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || 'http://localhost:5173'
).replace(/\/+$/, '');
export const DEFAULT_OG_IMAGE =
  'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80';

/** Optional business details, only rendered when explicitly configured via env. */
export const BUSINESS = {
  name: (import.meta.env.VITE_BUSINESS_NAME || '').trim(),
  phone: (import.meta.env.VITE_BUSINESS_PHONE || '').trim(),
  email: (import.meta.env.VITE_BUSINESS_EMAIL || '').trim(),
  address: (import.meta.env.VITE_BUSINESS_ADDRESS || '').trim(),
  whatsapp: (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/[^\d]/g, ''),
};

export const BOOKING_FACTS = {
  slotsPerDay: 6,
  windowDays: 14,
  slotCapacity: 3,
};

export const HOME_FAQS: Faq[] = [
  {
    question: 'What services can I book with Tidy?',
    answer:
      'Tidy currently offers home cleaning, pest control, electrician and plumbing services, with 19 individual bookable services listed in our catalogue. Browse all services to see inclusions, duration and package pricing.',
  },
  {
    question: 'Where does Tidy operate?',
    answer:
      'The city selector includes Bengaluru, Mumbai, Delhi NCR, Hyderabad, Pune, Chennai, Kolkata, Ahmedabad, Jaipur and Coimbatore. You enter your service address during booking, and availability is checked for your chosen date and slot.',
  },
  {
    question: 'How do I book a service?',
    answer:
      'Choose a service and package, sign in or create an account, pick a date and one of six two-hour slots, then select or add a service address. Your booking is stored and can be tracked from your account.',
  },
  {
    question: 'How far in advance can I book?',
    answer:
      'Bookings can be made up to 14 days ahead. Six two-hour time slots are offered each day, with live availability checked against existing bookings.',
  },
  {
    question: 'Can I cancel a booking?',
    answer:
      'Yes. Upcoming bookings in pending or confirmed status can be cancelled from your account before the visit starts. Once a visit is in progress or completed, cancellation is no longer available.',
  },
  {
    question: 'Are the ratings and prices on Tidy real customer data?',
    answer:
      'No. Tidy is a portfolio demo: catalogue prices and ratings are clearly labelled seeded sample data, and no real professionals, reviews or payment processing are represented.',
  },
];

export const WHY_TIDY = [
  {
    title: 'Structured service checklists',
    body: 'Every service page lists what is included and what is not, so you know the scope before choosing a package.',
  },
  {
    title: 'Convenient online booking',
    body: 'Pick from six two-hour slots per day, up to 14 days ahead, with live availability checked at booking time.',
  },
  {
    title: 'Upfront package pricing',
    body: 'Each package shows its price and estimated duration before you confirm, with no quote required to see demo pricing.',
  },
  {
    title: 'Booking status in your account',
    body: 'Track every booking from pending through completion, and cancel an upcoming visit from your account if plans change.',
  },
  {
    title: 'Clear service-area information',
    body: 'See the supported cities before you book, and enter your exact service address as part of the booking flow.',
  },
];

export const HOW_IT_WORKS = [
  {
    title: 'Choose a service',
    body: 'Browse the catalogue, compare inclusions and packages, and pick the service that fits your home.',
  },
  {
    title: 'Select your preferred schedule',
    body: 'Choose a date within the 14-day window and an available two-hour slot, then save or select your service address.',
  },
  {
    title: 'Service visit happens',
    body: 'Your booking is confirmed with a reference number and status timeline visible in your Tidy account.',
  },
  {
    title: 'Enjoy the completed service',
    body: 'Follow the booking through to completion and manage your booking history from your account.',
  },
];

export const SERVICE_SEO: Record<string, SeoServiceContent> = {
  'deep-home-cleaning': {
    slug: 'deep-home-cleaning',
    keyword: 'Deep Home Cleaning',
    secondaryKeywords: ['deep cleaning services', 'whole-home cleaning', 'home deep cleaning package'],
    intro:
      'Deep Home Cleaning is a room-by-room whole-home cleaning service for a thorough reset of living spaces, kitchens, bathrooms and floors.',
    details: [
      'The service is described as a full-home reset: crew members work room by room, degreasing kitchens, scrubbing bathrooms, vacuuming soft furnishings and wiping reachable surfaces. It suits festive preparation, seasonal cleaning or getting a home ready to move into.',
      'Three demo packages are available by home size (1 BHK, 2 BHK and 3 BHK), each with a listed duration and price so you can compare scope before booking.',
    ],
    benefits: [
      'Room-by-room checklist covering kitchens, bathrooms and floors',
      'Package options mapped to 1 BHK, 2 BHK and 3 BHK homes',
      'Transparent duration and demo pricing shown upfront',
    ],
    process: [
      'Review the inclusions and exclusions on this page.',
      'Choose a 1 BHK, 2 BHK or 3 BHK package.',
      'Pick a date and available two-hour slot and enter your address.',
      'Track the booking status from your Tidy account.',
    ],
    faqs: [
      {
        question: 'What is included in Deep Home Cleaning?',
        answer:
          'Dusting and wiping of all rooms, bathroom and kitchen deep cleaning, and floor scrubbing and vacuuming, along with the highlights listed on the service page.',
      },
      {
        question: 'What is not included?',
        answer: 'Painting or wall repairs and exterior windows above the ground floor.',
      },
      {
        question: 'Which package should I choose?',
        answer:
          'Packages are labelled by home size (1 BHK, 2 BHK, 3 BHK) with a room and bathroom description for each. Choose the option that matches your layout.',
      },
    ],
  },
  'bathroom-deep-cleaning': {
    slug: 'bathroom-deep-cleaning',
    keyword: 'Bathroom Deep Cleaning',
    secondaryKeywords: ['bathroom cleaning services', 'tile scrubbing', 'bathroom descaling'],
    intro:
      'Bathroom Deep Cleaning focuses on descaling, tile and grout scrubbing, and polishing bathroom fixtures and sanitaryware.',
    details: [
      'This service targets hard-water stains, soap scum and everyday grime. The listed checklist includes tile and grout scrubbing, sanitaryware cleaning, and mirror and fixture polishing, finished with a disinfectant wipe-down.',
      'Choose the number of bathrooms when you book; demo packages start at a single bathroom and scale from there.',
    ],
    benefits: [
      'Focused checklist for hard-water stains and soap scum',
      'Tile, grout, sanitaryware and fixture coverage',
      'Per-bathroom demo packages that are easy to compare',
    ],
    process: [
      'Check the inclusions and exclusions for bathroom cleaning.',
      'Select the package matching the number of bathrooms.',
      'Pick a date, slot and service address.',
      'Confirm and follow your booking status in your account.',
    ],
    faqs: [
      {
        question: 'Does bathroom cleaning include drain blockage repair?',
        answer: 'No. Drain blockage repair and sealant or grout replacement are listed as exclusions.',
      },
      {
        question: 'Can I book more than one bathroom?',
        answer: 'Yes. Packages are offered per bathroom count; review the available options on the booking page.',
      },
    ],
  },
  'kitchen-deep-cleaning': {
    slug: 'kitchen-deep-cleaning',
    keyword: 'Kitchen Deep Cleaning',
    secondaryKeywords: ['kitchen cleaning services', 'stove and chimney cleaning', 'countertop degreasing'],
    intro:
      'Kitchen Deep Cleaning covers grease, tiles, counters, sinks and kitchen fixtures with a clear scope defined before you book.',
    details: [
      'Kitchens collect cooking grease and food residue in hard-to-reach places. This service concentrates on countertops, tiles, the sink area and exterior surfaces of kitchen appliances, following the inclusions listed on the service detail page.',
      'Review the exact inclusions and exclusions before selecting a package so you know which tasks are covered.',
    ],
    benefits: [
      'Targets grease-prone kitchen surfaces and tiles',
      'Scope documented with inclusions and exclusions',
      'Upfront package price and estimated duration',
    ],
    process: [
      'Read the kitchen cleaning inclusions and exclusions.',
      'Choose a package on the service detail page.',
      'Select a date, slot and address within the 14-day window.',
      'Track the booking until completion.',
    ],
    faqs: [
      {
        question: 'Is internal appliance repair included?',
        answer:
          'No. Check the exclusions on the service detail page; this is a cleaning service, not an appliance repair service.',
      },
      {
        question: 'How do I know what will be cleaned?',
        answer: 'The service detail page lists both what is included and what is not included before you book.',
      },
    ],
  },
  'sofa-carpet-cleaning': {
    slug: 'sofa-carpet-cleaning',
    keyword: 'Sofa & Carpet Cleaning',
    secondaryKeywords: ['sofa cleaning', 'carpet cleaning', 'upholstery cleaning services'],
    intro:
      'Sofa & Carpet Cleaning is a soft-furnishing cleaning service for sofas, cushions and carpets in the home.',
    details: [
      'Soft furnishings trap dust, allergens and daily wear. This service focuses on upholstered seating, cushions and carpets, with the exact scope and any limitations described on the service page.',
      'Confirm the item count and package details before booking so the scope matches your home.',
    ],
    benefits: [
      'Dedicated service for soft furnishings rather than general surface cleaning',
      'Clear inclusions and exclusions shown before booking',
      'Online slot selection with booking status tracking',
    ],
    process: [
      'Review what is included for sofas, cushions and carpets.',
      'Select the relevant package.',
      'Choose an available date and two-hour slot.',
      'Confirm your address and track the booking.',
    ],
    faqs: [
      {
        question: 'Does this include stain removal guarantees?',
        answer:
          'No guarantee is claimed. The service page lists the exact inclusions and limitations; review them before booking.',
      },
      {
        question: 'Can I book this alongside home cleaning?',
        answer:
          'Yes. Add another service from the catalogue and book a separate slot for each visit.',
      },
    ],
  },
  'move-in-cleaning': {
    slug: 'move-in-cleaning',
    keyword: 'Move-In / Move-Out Cleaning',
    secondaryKeywords: ['move in cleaning', 'move out cleaning', 'vacant home cleaning'],
    intro:
      'Move-In / Move-Out Cleaning is designed for empty or transitioning homes, covering surfaces that are easier to clean before furniture arrives or after it leaves.',
    details: [
      'Moving creates a short window to clean floors, kitchens, bathrooms and reachable surfaces while rooms are empty. This service follows the checklist published on the service detail page, with exclusions clearly stated.',
      'Select a date that fits your moving schedule from the available 14-day booking window.',
    ],
    benefits: [
      'Checklist-based cleaning for vacant or transitioning homes',
      'Easy to schedule around a move date',
      'Upfront demo package pricing and duration',
    ],
    process: [
      'Check the move-in cleaning inclusions and exclusions.',
      'Select a package that matches your home.',
      'Pick a date and slot in the 14-day window.',
      'Confirm your address and track the booking.',
    ],
    faqs: [
      {
        question: 'Should I book before or after furniture arrives?',
        answer:
          'Vacant rooms allow easier access to floors and corners, so many people book before moving in or after moving out. Check the service checklist for details.',
      },
      {
        question: 'Are packing or moving services included?',
        answer: 'No. This service covers cleaning only; see the exclusions on the service detail page.',
      },
    ],
  },
  'general-pest-control': {
    slug: 'general-pest-control',
    keyword: 'General Pest Control',
    secondaryKeywords: ['pest control services', 'home pest treatment', 'residential pest control'],
    intro:
      'General Pest Control is a home pest-management service listed in Tidy’s pest control category, with treatment scope and limitations documented before booking.',
    details: [
      'The service page describes what is covered and which pests or areas are excluded. Review the checklist and package details so you can choose the right option for your home.',
      'Tidy’s online booking lets you select a date and two-hour slot up to 14 days ahead.',
    ],
    benefits: [
      'Documented inclusions and exclusions',
      'Scheduled two-hour booking slots',
      'Booking status tracking in your account',
    ],
    process: [
      'Read the general pest control scope on the service detail page.',
      'Select a package.',
      'Choose a date, slot and service address.',
      'Track the booking through completion.',
    ],
    faqs: [
      {
        question: 'What pests are covered?',
        answer: 'See the inclusions and exclusions listed on the service detail page for the exact scope.',
      },
      {
        question: 'Are follow-up visits included?',
        answer: 'Only items explicitly listed in the service inclusions are covered. Check the package details before booking.',
      },
    ],
  },
  'cockroach-treatment': {
    slug: 'cockroach-treatment',
    keyword: 'Cockroach Treatment',
    secondaryKeywords: ['cockroach control', 'cockroach pest treatment', 'kitchen pest control'],
    intro:
      'Cockroach Treatment is a targeted pest-control service for cockroach problems in the home, with a clearly published scope.',
    details: [
      'Targeted treatment differs from general pest control by focusing on a specific pest. The service detail page lists the areas included and any preparation notes or exclusions.',
      'Compare the package details, then choose a date and available slot in the booking flow.',
    ],
    benefits: [
      'Focused treatment scope for cockroaches',
      'Clear inclusions and exclusions',
      'Convenient online scheduling',
    ],
    process: [
      'Review the treatment scope and limitations.',
      'Choose a package.',
      'Pick a date, slot and address.',
      'Track your booking in your account.',
    ],
    faqs: [
      {
        question: 'Is this the same as general pest control?',
        answer: 'No. This is a separate, targeted service; compare the two service pages for their inclusions.',
      },
      {
        question: 'Do I need to prepare my home?',
        answer: 'Follow any preparation guidance shown on the service detail page and in your booking confirmation.',
      },
    ],
  },
  'termite-treatment': {
    slug: 'termite-treatment',
    keyword: 'Termite Treatment',
    secondaryKeywords: ['termite control', 'termite treatment services', 'wood pest treatment'],
    intro:
      'Termite Treatment is a dedicated pest-control service for termite concerns, listed with its own scope and package information.',
    details: [
      'Termite issues require a different approach from general pest control. Tidy lists the included tasks and exclusions on the service page so you can evaluate the scope before booking.',
      'Package price and estimated duration are visible before you confirm a booking.',
    ],
    benefits: [
      'Dedicated service page for termite concerns',
      'Scope and exclusions published upfront',
      'Transparent demo package pricing',
    ],
    process: [
      'Review the termite treatment inclusions and exclusions.',
      'Select a package.',
      'Choose your date, slot and address.',
      'Confirm and track the booking.',
    ],
    faqs: [
      {
        question: 'Is a structural inspection included?',
        answer: 'Only tasks explicitly listed in the service inclusions are included. Check the service detail page for details.',
      },
      {
        question: 'How is pricing shown?',
        answer: 'Demo packages with prices and durations are displayed on the service detail page before booking.',
      },
    ],
  },
  'bed-bug-treatment': {
    slug: 'bed-bug-treatment',
    keyword: 'Bed Bug Treatment',
    secondaryKeywords: ['bed bug control', 'bed bug pest service', 'bedroom pest treatment'],
    intro:
      'Bed Bug Treatment is a targeted pest-control service for bed bug concerns, with inclusions and exclusions stated on the service page.',
    details: [
      'Bed bugs need focused attention in bedrooms and soft furnishings. The service page spells out the areas and tasks covered so you can decide whether it fits your situation.',
      'Book online by choosing a package, a date within 14 days and an available two-hour slot.',
    ],
    benefits: [
      'Targeted service rather than general pest control',
      'Published scope and limitations',
      'Simple online booking and status tracking',
    ],
    process: [
      'Read the bed bug treatment checklist.',
      'Pick a package.',
      'Select a date and slot and add your address.',
      'Follow the booking status in your account.',
    ],
    faqs: [
      {
        question: 'Does this cover laundry or bedding cleaning?',
        answer: 'Check the inclusions and exclusions on the service detail page; only listed tasks are covered.',
      },
      {
        question: 'Can I book more than one visit?',
        answer: 'You can create separate bookings for additional visits, subject to slot availability.',
      },
    ],
  },
  'switch-socket-repair': {
    slug: 'switch-socket-repair',
    keyword: 'Switch & Socket Repair',
    secondaryKeywords: ['electrician services', 'socket repair', 'switch replacement'],
    intro:
      'Switch & Socket Repair is an electrical service for everyday switches and sockets, with the task scope and exclusions documented on the service page.',
    details: [
      'Faulty switches and sockets are common household electrical issues. This service lists the included tasks and any exclusions so you know what to expect before booking.',
      'Choose from the demo packages, then schedule a date and two-hour slot that suits you.',
    ],
    benefits: [
      'Specific electrical service with a defined scope',
      'Upfront package price and duration',
      'Online slot booking with status tracking',
    ],
    process: [
      'Check the included tasks and exclusions.',
      'Choose a package.',
      'Select a date, slot and address.',
      'Track the booking from your account.',
    ],
    faqs: [
      {
        question: 'Is major rewiring included?',
        answer: 'No. Review the exclusions on the service page; major wiring work is listed separately where applicable.',
      },
      {
        question: 'How is availability checked?',
        answer: 'Live slot availability is checked against existing bookings when you pick a date.',
      },
    ],
  },
  'fan-installation': {
    slug: 'fan-installation',
    keyword: 'Fan Installation',
    secondaryKeywords: ['ceiling fan installation', 'electrician services', 'fan fitting'],
    intro:
      'Fan Installation is an electrical service for installing or fitting fans, with scope and requirements listed on the service detail page.',
    details: [
      'Fan fitting often involves mounting, wiring checks and testing. The service page sets out the exact inclusions and what is not covered so you can book with a clear expectation.',
      'Select a package, date and available slot from the booking flow.',
    ],
    benefits: [
      'Defined installation checklist',
      'Clear exclusions published before booking',
      'Fourteen-day online booking window',
    ],
    process: [
      'Review the fan installation checklist.',
      'Select a package.',
      'Choose a date, slot and service address.',
      'Confirm and follow the booking status.',
    ],
    faqs: [
      {
        question: 'Is the fan itself supplied?',
        answer: 'Check the inclusions and exclusions on the service detail page for whether materials are included.',
      },
      {
        question: 'What if I need wiring repair too?',
        answer: 'Tidy lists wiring inspection and repair as a separate electrical service in the catalogue.',
      },
    ],
  },
  'light-fixture-installation': {
    slug: 'light-fixture-installation',
    keyword: 'Light & Fixture Installation',
    secondaryKeywords: ['light fitting', 'electrician services', 'fixture installation'],
    intro:
      'Light & Fixture Installation covers fitting and checking light fixtures, with a documented scope and clear exclusions.',
    details: [
      'Whether replacing a fixture or installing a new one, the service page lists what is included and what falls outside the visit.',
      'Compare the available demo packages and choose an available slot in the booking flow.',
    ],
    benefits: [
      'Installation scope published upfront',
      'Package price and duration shown before confirmation',
      'Booking history and status in your account',
    ],
    process: [
      'Read the inclusions and exclusions.',
      'Pick a package.',
      'Choose a date and slot.',
      'Confirm your address and track the booking.',
    ],
    faqs: [
      {
        question: 'Are light bulbs or fixtures provided?',
        answer: 'Refer to the inclusions on the service detail page for material coverage.',
      },
      {
        question: 'Can I cancel if my plans change?',
        answer: 'Upcoming pending or confirmed bookings can be cancelled from your account before the visit starts.',
      },
    ],
  },
  'wiring-inspection': {
    slug: 'wiring-inspection',
    keyword: 'Wiring Inspection & Repair',
    secondaryKeywords: ['electrical wiring check', 'electrician services', 'home wiring repair'],
    intro:
      'Wiring Inspection & Repair is an electrical service for checking and addressing household wiring issues within a stated scope.',
    details: [
      'The service page describes the inspection and repair tasks included, along with any limitations or exclusions that apply.',
      'Choose a package and a two-hour slot up to 14 days in advance through the online booking flow.',
    ],
    benefits: [
      'Documented inspection and repair checklist',
      'Transparent exclusions',
      'Live slot availability',
    ],
    process: [
      'Review the wiring inspection scope.',
      'Choose a package.',
      'Select a date, slot and address.',
      'Track the booking in your account.',
    ],
    faqs: [
      {
        question: 'Does this include full-house rewiring?',
        answer: 'No. Full-house rewiring is outside the listed scope; check the exclusions on the service detail page.',
      },
      {
        question: 'How do I see what is included?',
        answer: 'The service detail page lists inclusions, exclusions, duration and demo package pricing.',
      },
    ],
  },
  'inverter-installation': {
    slug: 'inverter-installation',
    keyword: 'Inverter & Stabilizer Installation',
    secondaryKeywords: ['inverter installation', 'stabilizer installation', 'electrician services'],
    intro:
      'Inverter & Stabilizer Installation is an electrical service for setting up inverters and stabilizers, with scope and exclusions published before booking.',
    details: [
      'Power backup setups need careful fitting and testing. The service page specifies which installation tasks are included and what is excluded.',
      'Compare demo packages, then reserve a date and slot that fits your schedule.',
    ],
    benefits: [
      'Targeted service for inverters and stabilizers',
      'Clear inclusions and exclusions',
      'Online scheduling and booking tracking',
    ],
    process: [
      'Check the installation checklist.',
      'Select a package.',
      'Pick a date, slot and address.',
      'Confirm and track the booking.',
    ],
    faqs: [
      {
        question: 'Is the inverter or stabilizer supplied?',
        answer: 'Check the service inclusions; equipment supply is not assumed unless explicitly listed.',
      },
      {
        question: 'How far ahead can I book?',
        answer: 'Tidy allows booking up to 14 days ahead, subject to slot availability.',
      },
    ],
  },
  'tap-mixer-repair': {
    slug: 'tap-mixer-repair',
    keyword: 'Tap & Mixer Repair',
    secondaryKeywords: ['plumbing services', 'tap repair', 'mixer repair'],
    intro:
      'Tap & Mixer Repair is a plumbing service for leaking or malfunctioning taps and mixers, with a published task checklist.',
    details: [
      'Dripping taps and mixers waste water and need timely attention. The service detail page lists what the visit covers and what is excluded.',
      'Choose a package, then book a date and two-hour slot up to 14 days ahead.',
    ],
    benefits: [
      'Specific plumbing checklist for taps and mixers',
      'Upfront demo package pricing and duration',
      'Booking status tracking in your account',
    ],
    process: [
      'Review the inclusions and exclusions.',
      'Select a package.',
      'Choose a date, slot and service address.',
      'Track the booking through completion.',
    ],
    faqs: [
      {
        question: 'Are replacement parts included?',
        answer: 'Only items explicitly listed in the service inclusions are covered; check the service detail page.',
      },
      {
        question: 'What if the issue is a hidden pipe leak?',
        answer: 'Tidy lists leak detection and repair as a separate plumbing service.',
      },
    ],
  },
  'leak-detection-repair': {
    slug: 'leak-detection-repair',
    keyword: 'Leak Detection & Repair',
    secondaryKeywords: ['leak repair', 'plumbing services', 'water leak detection'],
    intro:
      'Leak Detection & Repair is a plumbing service for locating and addressing water leaks, with the exact scope listed on the service page.',
    details: [
      'Leaks can appear in taps, joints or concealed lines. Review the inclusions and exclusions to understand what this visit covers before booking.',
      'Demo package pricing and estimated duration are shown on the service detail page.',
    ],
    benefits: [
      'Documented leak-detection scope',
      'Clear exclusions and limitations',
      'Online slot selection and status tracking',
    ],
    process: [
      'Read the leak detection inclusions and exclusions.',
      'Choose a package.',
      'Pick a date and two-hour slot.',
      'Confirm and track your booking.',
    ],
    faqs: [
      {
        question: 'Is wall or floor restoration included?',
        answer: 'No. Structural restoration is not part of the listed cleaning or plumbing scope; see the exclusions on the service page.',
      },
      {
        question: 'Can I book this for an emergency?',
        answer: 'Tidy uses scheduled two-hour slots up to 14 days ahead; same-day guaranteed emergency dispatch is not offered.',
      },
    ],
  },
  'drain-unclogging': {
    slug: 'drain-unclogging',
    keyword: 'Drain Unclogging',
    secondaryKeywords: ['drain cleaning', 'blocked drain service', 'plumbing services'],
    intro:
      'Drain Unclogging is a plumbing service for clearing blocked drains, with the included tasks and exclusions documented online.',
    details: [
      'Slow or blocked drains are a common household issue. The service page lists the drain-unclogging scope so you can check whether it matches your problem before booking.',
      'Select a package, date and slot from the available booking window.',
    ],
    benefits: [
      'Focused plumbing service for blocked drains',
      'Transparent inclusions and exclusions',
      'Live slot availability',
    ],
    process: [
      'Check the drain unclogging checklist.',
      'Select a package.',
      'Choose a date, slot and address.',
      'Track the booking in your account.',
    ],
    faqs: [
      {
        question: 'Does this cover main sewer line work?',
        answer: 'Check the exclusions on the service detail page; only listed tasks are included.',
      },
      {
        question: 'How are slots chosen?',
        answer: 'You pick an available two-hour slot within the 14-day window during checkout.',
      },
    ],
  },
  'toilet-flush-repair': {
    slug: 'toilet-flush-repair',
    keyword: 'Toilet & Flush Repair',
    secondaryKeywords: ['toilet repair', 'flush mechanism repair', 'plumbing services'],
    intro:
      'Toilet & Flush Repair is a plumbing service for flush mechanisms and toilet fittings, with inclusions and exclusions listed before booking.',
    details: [
      'Flush problems disrupt daily routines. This service page describes the repair scope and any parts or tasks that are excluded.',
      'Review the demo package pricing and duration, then schedule a slot online.',
    ],
    benefits: [
      'Dedicated toilet and flush repair checklist',
      'Published exclusions',
      'Convenient online booking',
    ],
    process: [
      'Review the service scope.',
      'Choose a package.',
      'Pick a date, slot and service address.',
      'Confirm and track the booking.',
    ],
    faqs: [
      {
        question: 'Are replacement flush parts included?',
        answer: 'Refer to the service inclusions and exclusions on the service detail page.',
      },
      {
        question: 'Can I cancel my booking?',
        answer: 'Yes, upcoming pending or confirmed bookings can be cancelled from your account.',
      },
    ],
  },
  'water-tank-cleaning': {
    slug: 'water-tank-cleaning',
    keyword: 'Water Tank Cleaning',
    secondaryKeywords: ['tank cleaning', 'water tank service', 'plumbing services'],
    intro:
      'Water Tank Cleaning is a plumbing-category service for cleaning household water tanks, with a documented checklist and exclusions.',
    details: [
      'Periodic tank cleaning is part of home maintenance. The service page specifies the included cleaning tasks and any limitations so you can plan the visit.',
      'Choose a package and book an available date and two-hour slot online.',
    ],
    benefits: [
      'Clear tank-cleaning checklist',
      'Upfront demo pricing and duration',
      'Booking status visible in your account',
    ],
    process: [
      'Read the inclusions and exclusions.',
      'Select a package.',
      'Pick a date, slot and address.',
      'Track the booking until completion.',
    ],
    faqs: [
      {
        question: 'Is water testing included?',
        answer: 'Only tasks listed in the service inclusions are covered; check the service detail page.',
      },
      {
        question: 'How do I book a tank cleaning slot?',
        answer: 'Choose the service, select a package, then pick a date and available two-hour slot in the booking flow.',
      },
    ],
  },
};

const cityFaq = (city: string, state: string): Faq[] => [
  {
    question: `How do I book a service in ${city}?`,
    answer: `Select a service and package, choose a date and available two-hour slot, and enter your ${city}, ${state} address during booking. Live slot availability is checked before confirmation.`,
  },
  {
    question: `Which services are available in ${city}?`,
    answer:
      'All 19 services in the Tidy catalogue — across home cleaning, pest control, electrician and plumbing categories — can be requested through the online booking flow.',
  },
  {
    question: 'How far in advance can I schedule a visit?',
    answer: 'Tidy offers six two-hour slots per day within a 14-day booking window, subject to availability.',
  },
];

export const LOCATION_SEO: Record<string, SeoLocationContent> = {
  coimbatore: {
    slug: 'coimbatore',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    keyword: 'Home Cleaning & Maintenance Services in Coimbatore',
    intro:
      'Tidy brings online booking for home cleaning, deep cleaning, bathroom cleaning, kitchen cleaning and home maintenance services to Coimbatore, Tamil Nadu. Compare service checklists, demo package prices and available slots, then book a visit to your address.',
    localContext:
      'Coimbatore is one of the cities available in Tidy’s location selector. Whether you are looking for deep cleaning services in Coimbatore, bathroom cleaning in Coimbatore, kitchen cleaning in Coimbatore, or home maintenance services in Coimbatore, you can review the inclusions and exclusions on each service page before choosing a package and time slot.',
    faqs: [
      {
        question: 'What home cleaning services can I book in Coimbatore?',
        answer:
          'Tidy lists Deep Home Cleaning, Bathroom Deep Cleaning, Kitchen Deep Cleaning, Sofa & Carpet Cleaning and Move-In / Move-Out Cleaning, along with pest control, electrician and plumbing services. Each page details inclusions, exclusions and demo pricing.',
      },
      {
        question: 'How do I book deep cleaning services in Coimbatore?',
        answer:
          'Open the Deep Home Cleaning page, choose a package, select an available date and two-hour slot, and enter your Coimbatore address. Sign in or register to confirm the booking.',
      },
      {
        question: 'Are office cleaning services listed in Coimbatore?',
        answer:
          'No. Tidy does not currently list a separate office cleaning service. Browse the full catalogue for the services that are actually offered.',
      },
      {
        question: 'Are prices and ratings in Coimbatore real customer data?',
        answer:
          'No. Tidy is a demo marketplace and all package prices and ratings are clearly labelled seeded sample values.',
      },
    ],
  },
  bengaluru: {
    slug: 'bengaluru',
    city: 'Bengaluru',
    state: 'Karnataka',
    keyword: 'Home Cleaning & Maintenance Services in Bengaluru',
    intro:
      'Book home cleaning, pest control, electrician and plumbing services in Bengaluru through Tidy’s online catalogue, with package details and slot availability shown before you confirm.',
    localContext:
      'Bengaluru is the default city in Tidy’s location selector. Residents can compare service inclusions, estimated durations and demo package pricing, then enter a Bengaluru service address during checkout.',
    faqs: cityFaq('Bengaluru', 'Karnataka'),
  },
  mumbai: {
    slug: 'mumbai',
    city: 'Mumbai',
    state: 'Maharashtra',
    keyword: 'Home Cleaning & Maintenance Services in Mumbai',
    intro:
      'Tidy supports online booking for home cleaning, pest control, electrical and plumbing services in Mumbai, Maharashtra with transparent checklists and scheduled two-hour slots.',
    localContext:
      'Select Mumbai in the city picker, browse the 19 listed services, and choose a package and slot that fit your schedule. Your Mumbai address is saved with the booking.',
    faqs: cityFaq('Mumbai', 'Maharashtra'),
  },
  'delhi-ncr': {
    slug: 'delhi-ncr',
    city: 'Delhi NCR',
    state: 'Delhi',
    keyword: 'Home Cleaning & Maintenance Services in Delhi NCR',
    intro:
      'Explore home cleaning, deep cleaning, pest control, electrician and plumbing services in Delhi NCR with Tidy’s package-based online booking.',
    localContext:
      'Delhi NCR is available in the city selector. Compare what each service includes and excludes, then pick a date within the 14-day booking window.',
    faqs: cityFaq('Delhi NCR', 'Delhi'),
  },
  hyderabad: {
    slug: 'hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    keyword: 'Home Cleaning & Maintenance Services in Hyderabad',
    intro:
      'Tidy offers online service discovery and slot booking for home cleaning and maintenance in Hyderabad, Telangana.',
    localContext:
      'Choose Hyderabad in the location selector to see your city context while browsing services, then enter your service address at checkout.',
    faqs: cityFaq('Hyderabad', 'Telangana'),
  },
  pune: {
    slug: 'pune',
    city: 'Pune',
    state: 'Maharashtra',
    keyword: 'Home Cleaning & Maintenance Services in Pune',
    intro:
      'Compare cleaning, pest control, electrical and plumbing packages and book a scheduled slot in Pune, Maharashtra with Tidy.',
    localContext:
      'Pune is one of the supported cities in Tidy’s location selector. Service pages explain inclusions, exclusions and demo package prices before you book.',
    faqs: cityFaq('Pune', 'Maharashtra'),
  },
  chennai: {
    slug: 'chennai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    keyword: 'Home Cleaning & Maintenance Services in Chennai',
    intro:
      'Book home cleaning, deep cleaning and home maintenance services in Chennai, Tamil Nadu through Tidy’s online catalogue.',
    localContext:
      'Select Chennai as your city, review the 19 service pages for scope and demo pricing, and reserve an available two-hour slot with your Chennai address.',
    faqs: cityFaq('Chennai', 'Tamil Nadu'),
  },
  kolkata: {
    slug: 'kolkata',
    city: 'Kolkata',
    state: 'West Bengal',
    keyword: 'Home Cleaning & Maintenance Services in Kolkata',
    intro:
      'Tidy lists home cleaning, pest control, electrician and plumbing services available for online booking in Kolkata, West Bengal.',
    localContext:
      'Kolkata is available in the city selector. Choose a service and package, then select a date and slot before entering your service address.',
    faqs: cityFaq('Kolkata', 'West Bengal'),
  },
  ahmedabad: {
    slug: 'ahmedabad',
    city: 'Ahmedabad',
    state: 'Gujarat',
    keyword: 'Home Cleaning & Maintenance Services in Ahmedabad',
    intro:
      'Discover package-based home cleaning and maintenance services and book an available slot in Ahmedabad, Gujarat with Tidy.',
    localContext:
      'With Ahmedabad selected in the city picker, you can browse all 19 services, review checklists and book up to 14 days ahead.',
    faqs: cityFaq('Ahmedabad', 'Gujarat'),
  },
  jaipur: {
    slug: 'jaipur',
    city: 'Jaipur',
    state: 'Rajasthan',
    keyword: 'Home Cleaning & Maintenance Services in Jaipur',
    intro:
      'Tidy supports online booking for cleaning, pest control, electrical and plumbing services in Jaipur, Rajasthan.',
    localContext:
      'Choose Jaipur in the location selector, compare service packages and inclusions, and enter a Jaipur address when confirming your slot.',
    faqs: cityFaq('Jaipur', 'Rajasthan'),
  },
};

const PUBLISHED = '2026-12-27';

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'home-cleaning-checklist-for-coimbatore-homes',
    title: 'Complete Home Cleaning Checklist for Coimbatore Homes',
    excerpt:
      'A practical room-by-room checklist to plan a thorough home clean, with a clear split between routine tasks and deeper periodic work.',
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    image:
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80',
    keywords: ['home cleaning checklist', 'cleaning services in Coimbatore', 'home cleaning Coimbatore'],
    relatedServices: ['deep-home-cleaning', 'bathroom-deep-cleaning', 'kitchen-deep-cleaning'],
    sections: [
      {
        heading: 'Start with a room-by-room plan',
        paragraphs: [
          'A checklist works better than a vague goal like “clean the house”. Walk through each room and separate quick, repeatable tasks from deeper work that needs dedicated time. This makes it easier to decide whether to handle the job yourself or compare a bookable service.',
        ],
        bullets: [
          'Living areas: dust reachable surfaces, vacuum or sweep floors, and wipe switches and door handles.',
          'Kitchen: clear counters, clean the stovetop and sink, wipe cabinet fronts and tile backsplash.',
          'Bathrooms: descale taps, scrub tiles and grout, clean sanitaryware and polish mirrors.',
          'Bedrooms: change bedding, wipe furniture and vacuum under beds where accessible.',
        ],
      },
      {
        heading: 'What belongs in a deep clean rather than a routine clean',
        paragraphs: [
          'Routine cleaning keeps everyday surfaces tidy. Deep cleaning tackles accumulated grime in corners, grout lines, fan blades, window frames and appliance exteriors. If your home has not had a top-to-bottom clean in several months, a deep-clean checklist is a better starting point.',
          'Tidy’s Deep Home Cleaning page lists its exact inclusions and exclusions so you can compare the scope against your own checklist before booking.',
        ],
      },
      {
        heading: 'Coimbatore-specific things to keep in mind',
        paragraphs: [
          'Homes in Coimbatore often deal with hard-water marks on bathroom fittings and dust on exposed surfaces. Paying attention to tap fixtures, bathroom tiles and entryway floors can make routine upkeep more effective. Keep water and electricity available on the day of any scheduled cleaning visit.',
        ],
      },
      {
        heading: 'Turn the checklist into a scheduled visit',
        paragraphs: [
          'Once you know which tasks you want covered, compare the service checklists on Tidy. Each service page shows what is included, what is excluded, the estimated duration and demo package pricing before you choose a date and two-hour slot.',
        ],
      },
    ],
  },
  {
    slug: 'how-often-should-you-deep-clean-your-home',
    title: 'How Often Should You Deep Clean Your Home?',
    excerpt:
      'A practical way to decide the right deep-cleaning rhythm for your household, based on home size, occupancy and daily habits.',
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    image:
      'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1200&q=80',
    keywords: ['how often to deep clean', 'deep cleaning services', 'home maintenance schedule'],
    relatedServices: ['deep-home-cleaning', 'move-in-cleaning', 'sofa-carpet-cleaning'],
    sections: [
      {
        heading: 'Deep cleaning is different from weekly tidying',
        paragraphs: [
          'Weekly cleaning manages surface dust and daily mess. Deep cleaning reaches grout, fixture edges, window frames, corners and areas that are easy to skip when you are short on time. The right frequency depends less on a fixed calendar rule and more on what accumulates in your home.',
        ],
      },
      {
        heading: 'Signs that it is time for a deep clean',
        paragraphs: [
          'Rather than guessing a number of weeks, look for observable signs. These are good indicators that routine cleaning is no longer keeping up:',
        ],
        bullets: [
          'Visible hard-water deposits on bathroom taps, tiles or glass',
          'Grease build-up along kitchen counters, stovetops or tile grout',
          'Dust along skirting boards, fan blades and window tracks',
          'A move-in, move-out, festive gathering or home renovation coming up',
        ],
      },
      {
        heading: 'Building a simple rhythm',
        paragraphs: [
          'Many households handle quick tasks weekly, focus on kitchens and bathrooms every few weeks, and schedule a whole-home deep clean a few times a year. Homes with pets, young children or heavy cooking may need the deeper pass more often.',
        ],
      },
      {
        heading: 'Matching the service to the job',
        paragraphs: [
          'If only one room needs extra attention, a focused service such as Bathroom Deep Cleaning or Kitchen Deep Cleaning may be more appropriate than a whole-home package. For a full reset, compare the 1 BHK, 2 BHK and 3 BHK options on the Deep Home Cleaning page.',
        ],
      },
    ],
  },
  {
    slug: 'bathroom-cleaning-tips-for-hard-water-stains',
    title: 'Bathroom Cleaning Tips for Hard Water Stains',
    excerpt:
      'Understand why mineral deposits form on tiles and taps, and follow a safe, repeatable approach to reduce limescale build-up.',
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    image:
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
    keywords: ['hard water stains', 'bathroom cleaning tips', 'bathroom cleaning in Coimbatore'],
    relatedServices: ['bathroom-deep-cleaning', 'deep-home-cleaning'],
    sections: [
      {
        heading: 'Why hard-water marks appear',
        paragraphs: [
          'When water with dissolved minerals dries on tiles, glass and metal fittings, it leaves behind a pale, chalky deposit often called limescale. Repeated splashing and drying makes the marks harder to remove over time, especially around taps, showerheads and grout lines.',
        ],
      },
      {
        heading: 'A safer step-by-step approach',
        paragraphs: [
          'Avoid mixing cleaning products, particularly bleach with acids or ammonia. Work on one small area at a time and follow product label directions.',
        ],
        bullets: [
          'Rinse and wipe down fittings after use to reduce drying mineral deposits.',
          'Use a mild acidic descaler suitable for the surface, with adequate ventilation.',
          'Scrub grout with a soft brush rather than an abrasive pad that can damage tile finish.',
          'Dry mirrors, glass and metal taps with a clean cloth after cleaning.',
        ],
      },
      {
        heading: 'When to bring in a dedicated bathroom clean',
        paragraphs: [
          'If deposits have built up across multiple bathrooms or grout lines, a focused bathroom deep clean can be more efficient than tackling everything in one weekend. Review the Bathroom Deep Cleaning inclusions and exclusions on Tidy to see which tasks are covered.',
        ],
      },
    ],
  },
  {
    slug: 'kitchen-deep-cleaning-complete-guide',
    title: 'Kitchen Deep Cleaning: Complete Guide',
    excerpt:
      'A structured guide to degreasing kitchen surfaces, planning around appliances and knowing what a professional kitchen clean does and does not cover.',
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    image:
      'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80',
    keywords: ['kitchen deep cleaning', 'kitchen cleaning services', 'kitchen cleaning Coimbatore'],
    relatedServices: ['kitchen-deep-cleaning', 'deep-home-cleaning'],
    sections: [
      {
        heading: 'Work from top to bottom',
        paragraphs: [
          'Start with high surfaces so dust and grease do not fall onto areas you have already cleaned. Clear counters first, then wipe cabinet fronts, tile backsplashes, the stovetop, sink and finally the floor.',
        ],
        bullets: [
          'Degrease stovetop and removable grates according to the manufacturer’s guidance.',
          'Wipe cabinet doors and handles with a cloth dampened in a mild cleaner.',
          'Clean the sink and drain surround, then rinse thoroughly.',
          'Sweep or vacuum crumbs before mopping the floor.',
        ],
      },
      {
        heading: 'Know the boundary between cleaning and repair',
        paragraphs: [
          'A kitchen cleaning visit focuses on surfaces and accessible exterior areas. Internal appliance servicing, gas-line work and repair jobs are separate tasks and are generally excluded from a cleaning checklist.',
        ],
      },
      {
        heading: 'Prepare before a scheduled visit',
        paragraphs: [
          'Put away food items, valuables and fragile objects, and keep water and power available. Check the inclusions and exclusions on Tidy’s Kitchen Deep Cleaning page so you know exactly what the visit covers.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-prepare-your-home-before-a-deep-cleaning-service',
    title: 'How to Prepare Your Home Before a Deep Cleaning Service',
    excerpt:
      'Simple preparation steps that help a scheduled cleaning visit run smoothly and keep your belongings safe.',
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    keywords: ['prepare for deep cleaning', 'deep cleaning services', 'home cleaning checklist'],
    relatedServices: ['deep-home-cleaning', 'move-in-cleaning'],
    sections: [
      {
        heading: 'Declutter surfaces you want cleaned',
        paragraphs: [
          'Cleaners can reach surfaces more effectively when small items are put away. Clear countertops, coffee tables and bathroom shelves of personal items before the visit, and set aside anything fragile.',
        ],
      },
      {
        heading: 'Secure valuables and documents',
        paragraphs: [
          'Store jewellery, cash, important documents and sensitive items in a closed drawer or safe. Even for a scheduled service in your own home, it is good practice to keep valuables out of the work area.',
        ],
      },
      {
        heading: 'Check access, water and power',
        paragraphs: [
          'Make sure water and electricity are available, clear the entryway, and note any areas or items that should not be touched. Share these details in the booking notes if needed.',
        ],
      },
      {
        heading: 'Review your service checklist',
        paragraphs: [
          'Open your booking details and the service page before the visit to confirm what is included and what is excluded. Tidy’s booking timeline keeps your reference, slot and address in one place.',
        ],
      },
    ],
  },
];
