export interface CategorySeed {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  accent: string;
  order: number;
}

export interface PackageSeed {
  id: string;
  name: string;
  description: string;
  price: number;
  durationMins: number;
  popular?: boolean;
}

export interface ServiceSeed {
  slug: string;
  name: string;
  categorySlug: string;
  summary: string;
  description: string;
  badge?: string;
  highlights: string[];
  includes: string[];
  excludes: string[];
  packages: PackageSeed[];
  popular: boolean;
  rating: number;
  reviewCount: number;
}

export const categorySeeds: CategorySeed[] = [
  {
    slug: 'cleaning',
    name: 'Home Cleaning',
    tagline: 'Deep cleans, spotless results',
    description:
      'Full-home deep cleaning, bathroom and kitchen detailing, sofa care and move-in cleans by trained cleaning crews.',
    icon: 'sparkles',
    accent: 'mint',
    order: 1,
  },
  {
    slug: 'pest-control',
    name: 'Pest Control',
    tagline: 'A pest-free home',
    description:
      'General pest control plus targeted cockroach, termite and bed bug treatments with safe, low-odour methods.',
    icon: 'bug',
    accent: 'lime',
    order: 2,
  },
  {
    slug: 'electrician',
    name: 'Electrician',
    tagline: 'Safe fixes, same day',
    description:
      'Switches, sockets, fans, lights, wiring checks and inverter installation support listed with clear package scope.',
    icon: 'zap',
    accent: 'amber',
    order: 3,
  },
  {
    slug: 'plumbing',
    name: 'Plumbing',
    tagline: 'Leaks solved quickly',
    description:
      'Tap repairs, leak detection, drain unclogging, toilet fixes and water tank cleaning at your doorstep.',
    icon: 'droplets',
    accent: 'sky',
    order: 4,
  },
];

type P = [name: string, price: number, durationMins: number, description?: string, popular?: boolean];

function pack(serviceSlug: string, entries: P[]): PackageSeed[] {
  return entries.map(([name, price, durationMins, description = '', popular], index) => ({
    id: `${serviceSlug}-p${index + 1}`,
    name,
    price,
    durationMins,
    description,
    popular: popular ?? index === 0,
  }));
}

interface ServiceInput {
  slug: string;
  name: string;
  categorySlug: string;
  summary: string;
  description: string;
  badge?: string;
  highlights: string[];
  includes: string[];
  excludes: string[];
  packages: P[];
  popular?: boolean;
  rating?: number;
  reviewCount?: number;
}

function service(input: ServiceInput): ServiceSeed {
  return {
    slug: input.slug,
    name: input.name,
    categorySlug: input.categorySlug,
    summary: input.summary,
    description: input.description,
    badge: input.badge,
    highlights: input.highlights,
    includes: input.includes,
    excludes: input.excludes,
    packages: pack(input.slug, input.packages),
    popular: input.popular ?? false,
    rating: input.rating ?? 4.7,
    reviewCount: input.reviewCount ?? 1200,
  };
}

export const serviceSeeds: ServiceSeed[] = [
  // Cleaning
  service({
    slug: 'deep-home-cleaning',
    name: 'Deep Home Cleaning',
    categorySlug: 'cleaning',
    summary: 'Room-by-room deep clean with machines, scrubbers and food-safe supplies.',
    description:
      'A thorough whole-home reset. Our crew works room by room, degreasing kitchens, scrubbing bathrooms, vacuuming soft furnishings and wiping every reachable surface. Best for festive prep, spring cleaning or moving in.',
    badge: 'Most booked',
    highlights: ['Machine scrubbing for floors', 'Eco-safe surface cleaners', 'Room-by-room checklist'],
    includes: ['Dusting and wiping of all rooms', 'Bathroom and kitchen deep clean', 'Floor scrubbing and vacuuming'],
    excludes: ['Painting or wall repairs', 'Exterior windows above ground floor'],
    packages: [
      ['1 BHK', 2499, 240, 'Up to 2 rooms, 1 hall, 1 kitchen, 1 bathroom'],
      ['2 BHK', 3499, 330, 'Up to 3 rooms, 1 hall, 1 kitchen, 2 bathrooms', true],
      ['3 BHK', 4499, 420, 'Up to 4 rooms, 1 hall, 1 kitchen, 3 bathrooms'],
    ],
    popular: true,
    rating: 4.8,
    reviewCount: 3860,
  }),
  service({
    slug: 'bathroom-deep-cleaning',
    name: 'Bathroom Deep Cleaning',
    categorySlug: 'cleaning',
    summary: 'Intense descaling, tile scrubbing and fixture polishing for bathrooms.',
    description:
      'Targets hard-water stains, soap scum and grime. We scrub tiles, descale taps and showerheads, clean sanitaryware and finish with a disinfectant wipe-down.',
    badge: 'Bestseller',
    highlights: ['Hard-water stain removal', 'Disinfectant finish', 'Fixtures polished'],
    includes: ['Tile and grout scrubbing', 'Sanitaryware cleaning', 'Mirror and fixture polishing'],
    excludes: ['Drain blockage repair', 'Sealant or grout replacement'],
    packages: [
      ['1 bathroom', 499, 60, 'Ideal for regular deep cleaning'],
      ['2 bathrooms', 899, 110, 'Save ₹99 on the second bathroom', true],
      ['3 bathrooms', 1299, 160, 'For larger homes and guest bathrooms'],
    ],
    popular: true,
    rating: 4.8,
    reviewCount: 6410,
  }),
  service({
    slug: 'kitchen-deep-cleaning',
    name: 'Kitchen Deep Cleaning',
    categorySlug: 'cleaning',
    summary: 'Degrease counters, cabinets, chimney exteriors and appliances.',
    description:
      'A focused kitchen detail: degreasing tiles and counters, cleaning cabinet exteriors, wiping appliances and polishing the sink area. Add chimney cleaning for a complete reset.',
    highlights: ['Degreasing of tiles and counters', 'Cabinet exterior wipe-down', 'Sink and tap polishing'],
    includes: ['Counter and backsplash cleaning', 'Cabinet exterior cleaning', 'Appliance exterior wipe-down'],
    excludes: ['Inside-oven cleaning', 'Chimney motor dismantling'],
    packages: [
      ['Standard', 899, 90, 'Kitchen surfaces, cabinets and sink'],
      ['With chimney', 1199, 120, 'Adds chimney exterior and filter cleaning', true],
    ],
    rating: 4.7,
    reviewCount: 2210,
  }),
  service({
    slug: 'sofa-carpet-cleaning',
    name: 'Sofa & Carpet Cleaning',
    categorySlug: 'cleaning',
    summary: 'Shampoo and extraction cleaning that lifts stains and odours.',
    description:
      'Upholstery-safe shampooing with machine extraction. We pre-treat spots, clean seams and cushions, and leave fabric fresh without soaking it through.',
    highlights: ['Fabric-safe shampoo', 'Spot and stain pre-treatment', 'Fast-dry extraction'],
    includes: ['Vacuuming and pre-treatment', 'Shampoo and extraction', 'Cushion and seam detailing'],
    excludes: ['Leather restoration', 'Structural repairs'],
    packages: [
      ['3-seater sofa', 699, 60, 'One sofa up to 3 seats'],
      ['5-seater sofa', 1099, 90, 'Three-seater plus two-seater', true],
      ['Carpet (up to 5x7 ft)', 499, 45, 'Add-on for one medium carpet'],
    ],
    rating: 4.7,
    reviewCount: 1580,
  }),
  service({
    slug: 'move-in-cleaning',
    name: 'Move-in / Move-out Cleaning',
    categorySlug: 'cleaning',
    summary: 'Empty-home cleaning before keys change hands.',
    description:
      'Designed for empty homes. We clean cupboards inside and out, scrub floors, detail bathrooms and kitchens, and remove construction dust before you move in or hand over.',
    highlights: ['Inside-cupboard cleaning', 'Construction dust removal', 'Bathroom and kitchen detailing'],
    includes: ['Cupboards and wardrobes inside/out', 'Full floor and skirting cleaning', 'Kitchen and bathroom deep clean'],
    excludes: ['Wall painting', 'Moving furniture or packing'],
    packages: [
      ['1 BHK', 3499, 300, 'Empty home up to 1 BHK'],
      ['2 BHK', 4499, 360, 'Empty home up to 2 BHK', true],
    ],
    rating: 4.7,
    reviewCount: 640,
  }),

  // Pest Control
  service({
    slug: 'general-pest-control',
    name: 'General Pest Control',
    categorySlug: 'pest-control',
    summary: 'Broad-spectrum treatment for ants, spiders and silverfish.',
    description:
      'Odour-light spray treatment along skirting, cracks and entry points. Safe for pets and children once surfaces dry.',
    badge: 'Most booked',
    highlights: ['Targeted gel application', 'Entry-point treatment', 'Scope explained before booking'],
    includes: ['Inspection', 'Skirting and crack spray', 'Follow-up visit'],
    excludes: ['Termite treatment', 'Rodent trapping'],
    packages: [
      ['1 BHK', 899, 60, 'Up to 1 BHK', true],
      ['2 BHK', 1199, 75, 'Up to 2 BHK'],
      ['3 BHK', 1499, 90, 'Up to 3 BHK'],
    ],
    popular: true,
    rating: 4.7,
    reviewCount: 2140,
  }),
  service({
    slug: 'cockroach-treatment',
    name: 'Cockroach Treatment',
    categorySlug: 'pest-control',
    summary: 'Gel and spray treatment for kitchens and bathrooms.',
    description:
      'Targeted gel baiting in cabinets and spray along harbourage areas. A follow-up visit is included for heavy infestations.',
    highlights: ['Gel baiting', 'Kitchen-safe method', 'Follow-up included'],
    includes: ['Inspection', 'Gel and spray treatment', 'Follow-up visit'],
    excludes: ['Fumigation', 'Cabinet emptying'],
    packages: [
      ['Standard', 699, 60, 'Kitchen and bathroom', true],
      ['Kitchen focus', 899, 75, 'Extra gel points'],
    ],
    rating: 4.7,
    reviewCount: 1320,
  }),
  service({
    slug: 'termite-treatment',
    name: 'Termite Treatment',
    categorySlug: 'pest-control',
    summary: 'Drill-fill-seal treatment for active termite trails.',
    description:
      'We trace visible termite activity, drill and inject approved termiticide, and seal treated points as per the selected package scope.',
    highlights: ['Drill-fill-seal method', 'Inspection-led treatment scope', 'Skirting and frame treatment'],
    includes: ['Inspection and tracing', 'Drilling and injection', 'Sealing and warranty'],
    excludes: ['Structural carpentry repair', 'Full pre-construction treatment'],
    packages: [
      ['Spot treatment', 1499, 120, 'One affected area', true],
      ['Full home', 4499, 240, 'Skirting and frames across the home'],
    ],
    rating: 4.6,
    reviewCount: 480,
  }),
  service({
    slug: 'bed-bug-treatment',
    name: 'Bed Bug Treatment',
    categorySlug: 'pest-control',
    summary: 'Two-round treatment for mattresses, beds and sofas.',
    description:
      'A focused two-visit treatment that targets mattresses, bed frames and soft furniture. Preparation guidance is shared before the visit.',
    highlights: ['Two-round treatment', 'Mattress and frame focus', 'Preparation guide'],
    includes: ['Inspection', 'Two treatment visits', 'Post-treatment guidance'],
    excludes: ['Laundry or upholstery replacement', 'Furniture disposal'],
    packages: [
      ['1 room', 999, 90, 'One bedroom', true],
      ['2 rooms', 1699, 150, 'Two bedrooms'],
    ],
    rating: 4.5,
    reviewCount: 390,
  }),

  // Electrician
  service({
    slug: 'switch-socket-repair',
    name: 'Switch & Socket Repair',
    categorySlug: 'electrician',
    summary: 'Fix sparking switches, loose sockets and dead points.',
    description:
      'An electrician checks the point, replaces faulty switches or sockets where possible, and verifies basic operation before leaving. Parts are quoted separately when needed.',
    badge: 'Quick fix',
    highlights: ['Safety-first diagnosis', 'Book an available slot online', 'Parts quoted separately when needed'],
    includes: ['Point diagnosis', 'Switch or socket replacement labour', 'Safety check'],
    excludes: ['Cost of switches and sockets', 'Rewiring of the full home'],
    packages: [
      ['Single point', 149, 30, 'One switch or socket', true],
      ['Up to 5 points', 599, 90, 'Best value for multiple fixes'],
      ['Full room', 999, 150, 'All points in one room'],
    ],
    popular: true,
    rating: 4.8,
    reviewCount: 3120,
  }),
  service({
    slug: 'fan-installation',
    name: 'Fan Installation',
    categorySlug: 'electrician',
    summary: 'Ceiling fan install, replacement and regulator wiring.',
    description:
      'Professional installation with secure mounting, blade balancing and regulator wiring. Old fan removal is included when you replace an existing unit.',
    highlights: ['Secure ceiling mounting', 'Blade balancing', 'Old fan removal included'],
    includes: ['Mounting and wiring', 'Regulator connection', 'Function test'],
    excludes: ['Ceiling fan unit and regulator', 'False-ceiling cut-outs'],
    packages: [
      ['Fan installation', 249, 45, 'One ceiling fan', true],
      ['Fan + regulator', 349, 60, 'Includes regulator wiring'],
    ],
    rating: 4.7,
    reviewCount: 1440,
  }),
  service({
    slug: 'light-fixture-installation',
    name: 'Light & Fixture Installation',
    categorySlug: 'electrician',
    summary: 'Hang pendant lights, battens, profile lights and wall fixtures.',
    description:
      'Installation of indoor light fixtures with correct load checks. We handle ceiling roses, battens, pendants and wall-mounted fixtures.',
    highlights: ['Load and earthing check', 'Clean cable routing', 'Indoor fixtures'],
    includes: ['Fixture mounting', 'Wiring connection', 'Lighting test'],
    excludes: ['Cost of fixtures', 'Chandelier rigging above 10 kg'],
    packages: [
      ['Single fixture', 199, 30, 'One light point', true],
      ['Up to 4 fixtures', 649, 90, 'Best for a room refresh'],
    ],
    rating: 4.7,
    reviewCount: 980,
  }),
  service({
    slug: 'wiring-inspection',
    name: 'Wiring Inspection & Repair',
    categorySlug: 'electrician',
    summary: 'Trace tripping circuits and get a written safety check.',
    description:
      'We test circuits, inspect the distribution board and identify overload or earthing issues. Minor repairs can be completed in the same visit.',
    highlights: ['Circuit and MCB testing', 'Earthing check', 'Written findings'],
    includes: ['Distribution board inspection', 'Circuit testing', 'Minor point repair'],
    excludes: ['Full-home rewiring', 'Replacement MCBs and wiring material'],
    packages: [
      ['Inspection', 499, 60, 'Full-home electrical safety check', true],
      ['Inspection + repairs', 999, 120, 'Includes up to 2 minor point repairs'],
    ],
    rating: 4.8,
    reviewCount: 560,
  }),
  service({
    slug: 'inverter-installation',
    name: 'Inverter & Stabilizer Installation',
    categorySlug: 'electrician',
    summary: 'Wall-mount inverters, stabilizers and battery connections.',
    description:
      'Safe installation of inverters, stabilizers and batteries with proper ventilation, cable sizing and test runs.',
    highlights: ['Correct cable sizing', 'Ventilation check', 'Test run included'],
    includes: ['Wall mounting', 'Battery and mains connection', 'Load test'],
    excludes: ['Inverter, battery and stabilizer units', 'Dedicated new circuit wiring'],
    packages: [
      ['Standard installation', 599, 90, 'Inverter or stabilizer', true],
      ['With new wiring', 899, 150, 'Includes up to 10 m of conduit wiring'],
    ],
    rating: 4.7,
    reviewCount: 410,
  }),

  // Plumbing
  service({
    slug: 'tap-mixer-repair',
    name: 'Tap & Mixer Repair',
    categorySlug: 'plumbing',
    summary: 'Stop drips and fix stiff or leaking mixers.',
    description:
      'Diagnosis and repair of leaking taps, worn washers and stiff mixer cartridges. Replacement parts are quoted before work begins.',
    highlights: ['Drip and leak fix', 'Cartridge replacement', 'Clean workspace'],
    includes: ['Diagnosis', 'Washer or cartridge replacement labour', 'Leak test'],
    excludes: ['Cost of taps and cartridges', 'Wall breaking'],
    packages: [
      ['Single tap', 199, 30, 'One tap or mixer', true],
      ['Two taps', 349, 60, 'Best for kitchen and bathroom'],
    ],
    popular: true,
    rating: 4.8,
    reviewCount: 2380,
  }),
  service({
    slug: 'leak-detection-repair',
    name: 'Leak Detection & Repair',
    categorySlug: 'plumbing',
    summary: 'Find hidden leaks and repair exposed pipework.',
    description:
      'Pressure checks and visual tracing to locate leaks. We repair exposed pipes and joints and advise on concealed leaks that need civil work.',
    highlights: ['Non-destructive checks first', 'Joint and pipe repair', 'Clear repair report'],
    includes: ['Leak tracing', 'Exposed pipe/joint repair', 'Post-repair pressure test'],
    excludes: ['Breaking walls or floors', 'Waterproofing work'],
    packages: [
      ['Standard leak', 399, 60, 'Exposed pipe or joint', true],
      ['Concealed leak', 799, 120, 'Includes minor access work'],
    ],
    rating: 4.6,
    reviewCount: 720,
  }),
  service({
    slug: 'drain-unclogging',
    name: 'Drain Unclogging',
    categorySlug: 'plumbing',
    summary: 'Clear slow sinks, smelly drains and blocked main lines.',
    description:
      'Mechanical snake and jetting tools clear grease, hair and debris. We test flow and clean the area before finishing.',
    highlights: ['Mechanical clearing', 'Odour treatment', 'Flow test'],
    includes: ['Blockage clearing', 'Drain flush', 'Cleanup'],
    excludes: ['Pipe replacement', 'Septic tank emptying'],
    packages: [
      ['Kitchen sink', 349, 45, 'One sink line', true],
      ['Bathroom drain', 399, 45, 'One floor or shower drain'],
      ['Main line', 699, 90, 'Main drainage line'],
    ],
    popular: true,
    rating: 4.7,
    reviewCount: 1650,
  }),
  service({
    slug: 'toilet-flush-repair',
    name: 'Toilet & Flush Repair',
    categorySlug: 'plumbing',
    summary: 'Fix running flush, weak flush and leaking seats.',
    description:
      'Repair of flush tanks, fill valves, seats and minor leaks. We carry common spares and quote anything extra upfront.',
    highlights: ['Running-flush fix', 'Valve replacement', 'Leak test'],
    includes: ['Diagnosis', 'Repair labour', 'Leak and flush test'],
    excludes: ['Cost of new sanitaryware', 'Floor or wall breaking'],
    packages: [
      ['Standard repair', 449, 60, 'Flush or minor leak', true],
      ['Complete overhaul', 899, 120, 'Tank internals and seat'],
    ],
    rating: 4.6,
    reviewCount: 690,
  }),
  service({
    slug: 'water-tank-cleaning',
    name: 'Water Tank Cleaning',
    categorySlug: 'plumbing',
    summary: 'Drain, scrub and disinfect overhead or underground tanks.',
    description:
      'Tanks are drained, scrubbed, rinsed and disinfected. Sludge removal is included within the selected package scope.',
    highlights: ['Sludge removal', 'Disinfection step included', 'Scope confirmed before visit'],
    includes: ['Draining and scrubbing', 'Rinse and disinfection', 'Photo documentation'],
    excludes: ['Tank repairs', 'Pump servicing'],
    packages: [
      ['Up to 500 L', 699, 90, 'Overhead or underground', true],
      ['500 - 1000 L', 999, 120, 'Larger single tank'],
    ],
    rating: 4.7,
    reviewCount: 850,
  }),
];

const APPROVED_CATEGORY_SLUGS = ['cleaning', 'pest-control', 'electrician', 'plumbing'] as const;

export function isApprovedCategory(slug: string): slug is (typeof APPROVED_CATEGORY_SLUGS)[number] {
  return APPROVED_CATEGORY_SLUGS.includes(slug as (typeof APPROVED_CATEGORY_SLUGS)[number]);
}

export function isApprovedService(service: ServiceSeed): boolean {
  return isApprovedCategory(service.categorySlug);
}

export function getApprovedCategories(): CategorySeed[] {
  return categorySeeds.filter((c) => isApprovedCategory(c.slug));
}

export function getApprovedServices(): ServiceSeed[] {
  return serviceSeeds.filter((s) => isApprovedCategory(s.categorySlug));
}