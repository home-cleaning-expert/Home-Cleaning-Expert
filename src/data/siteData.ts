export type PageId = 'home' | 'services' | 'packages' | 'testimonials' | 'about';

export const BUSINESS_INFO = {
  name: 'Home Cleaning Expert',
  phoneDisplay: '+91 9911603614',
  phoneHref: 'tel:+919911603614',
  whatsappHref: 'https://wa.me/919911603614',
  whatsappPresetHref:
    'https://wa.me/919911603614?text=Hello%20Home%20Cleaning%20Expert%2C%20I%20want%20to%20book%20a%20cleaning%20service.',
  email: 'growthbusinesscompany@gmail.com',
  address: 'Unnati Vihar, Ambedkar City, near Balaji Medical, Sector 123, Noida, Uttar Pradesh 201301',
  areas: ['Noida', 'Greater Noida', 'Ghaziabad', 'Delhi'] as const,
  hours: 'Mon – Sun · 7:00 AM – 8:00 PM',
};

export const IMAGES = {
  heroHome: '/src/assets/images/hero_home_deep_clean_1798306666454.jpg',
  heroSofa: '/src/assets/images/hero_sofa_cleaning_1798306667125.jpg',
  heroKitchen: '/src/assets/images/hero_kitchen_bath_1798306666902.jpg',
  heroCarpet: '/src/assets/images/hero_carpet_floor_1798306668008.jpg',
  aboutTeam: '/src/assets/images/about_team_noida_1798306666787.jpg',
  bathroom: '/src/assets/images/service_bathroom_sparkle_1798306669199.jpg',
  tileClean: '/src/assets/images/service_tile_clean_1798307124755.jpg',
  carpetDry: '/src/assets/images/service_carpet_dry_1798307124420.jpg',
  teamRajesh: '/src/assets/images/team_leader_rajesh_1798307123341.jpg',
  teamSunita: '/src/assets/images/team_lead_sunita_1798307123723.jpg',
  teamArjun: '/src/assets/images/team_tech_arjun_1798307125491.jpg',
  teamPooja: '/src/assets/images/team_tech_pooja_1798307124698.jpg',
};

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  serviceTag: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'deep-clean',
    eyebrow: 'Noida · Greater Noida · Ghaziabad · Delhi',
    title: 'Spotless Home Deep Cleaning by Trained Specialists',
    description:
      'Complete room-to-room vacuuming, machine floor scrubbing, and eco-safe sanitization at ₹500 below standard NCR rates.',
    image: IMAGES.heroHome,
    alt: 'Two uniformed Home Cleaning Expert technicians deep cleaning a bright modern living room in Noida',
    serviceTag: 'Home Deep Cleaning',
  },
  {
    id: 'sofa-shampoo',
    eyebrow: 'Deep Foam Extraction · Fast Drying',
    title: 'Revive Your Sofa with Deep Shampoo Cleaning',
    description:
      'Remove stubborn stains, pet dander, dust mites, and odors using gentle fabric-safe foam injection and high-suction extraction.',
    image: IMAGES.heroSofa,
    alt: 'Cleaning specialist performing wet foam shampoo extraction on a grey fabric sofa',
    serviceTag: 'Sofa Cleaning',
  },
  {
    id: 'kitchen-care',
    eyebrow: 'Degreasing · Chimney & Cabinet Care',
    title: 'Grease-Free Modular Kitchens That Shine Like New',
    description:
      'Targeted removal of sticky oil film from tiles, chimney hoods, gas hobs, sinks, and cabinets using food-safe degreasers.',
    image: IMAGES.heroKitchen,
    alt: 'Sparkling spotless modern Indian modular kitchen after deep degreasing and polishing',
    serviceTag: 'Kitchen Cleaning',
  },
  {
    id: 'carpet-floor',
    eyebrow: 'Rotary Scrubbing · Carpet Shampooing',
    title: 'Machine Floor Scrubbing & Carpet Shampoo Care',
    description:
      'Single-disc rotary scrubbing lifts deep grime from vitrified tiles and marble while foam shampooing restores carpets.',
    image: IMAGES.heroCarpet,
    alt: 'Technician using a rotary floor scrubber and carpet shampoo extractor across a rug and tile floor',
    serviceTag: 'Carpet Shampoo Cleaning',
  },
];

export type ServiceIconKey =
  | 'home'
  | 'grid'
  | 'sparkles'
  | 'layers'
  | 'droplets'
  | 'flame'
  | 'bath'
  | 'sofa';

export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  icon: ServiceIconKey;
  shortDesc: string;
  details: string[];
  equipment: string;
  startingPrice: number;
  marketPrice: number;
  priceUnit: string;
  duration: string;
  image: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'home-deep-cleaning',
    number: '01',
    name: 'Home Deep Cleaning',
    icon: 'home',
    shortDesc:
      'Top-to-bottom cleaning for furnished or empty 1–4 BHK flats, covering floors, walls, fans, windows, kitchen, and bathrooms.',
    details: [
      'Ceiling fans, lights, switches, and cobweb removal',
      'Window glass, tracks, grills, and balcony wash',
      'Machine floor scrubbing across every room',
      'Intensive kitchen and bathroom descaling included',
    ],
    equipment: 'Industrial wet/dry vacuum & single-disc scrubber',
    startingPrice: 3799,
    marketPrice: 4299,
    priceUnit: 'onwards (1 BHK)',
    duration: '4 – 8 hrs',
    image: IMAGES.heroHome,
  },
  {
    id: 'tile-cleaning',
    number: '02',
    name: 'Tile Cleaning',
    icon: 'grid',
    shortDesc:
      'Removes yellow stains, soap scum, cement haze, and darkened grout lines from wall and floor ceramic or vitrified tiles.',
    details: [
      'Grout-line brightening and deep edge detailing',
      'Hard-water scale and rust stain removal',
      'Kitchen backsplash and bathroom tile restoration',
      'Low-residue neutralizer rinse for lasting shine',
    ],
    equipment: 'Rotary brush head & pH-safe tile descaler',
    startingPrice: 999,
    marketPrice: 1499,
    priceUnit: 'up to 400 sq ft',
    duration: '2 – 3 hrs',
    image: IMAGES.tileClean,
  },
  {
    id: 'floor-cleaning',
    number: '03',
    name: 'Floor Cleaning',
    icon: 'sparkles',
    shortDesc:
      'Mechanized deep scrubbing and buffing for marble, granite, vitrified, mosaic, and wooden laminate floors across your home.',
    details: [
      'Pre-vacuuming of loose grit and fine dust',
      'Single-disc rotary scrubbing to lift embedded grime',
      'Slurry extraction with wet vacuum for streak-free finish',
      'Safe neutral floor solutions protecting natural shine',
    ],
    equipment: 'Single-disc floor scrubber & microfiber buffing pads',
    startingPrice: 1999,
    marketPrice: 2499,
    priceUnit: 'up to 1,000 sq ft',
    duration: '2.5 – 4 hrs',
    image: IMAGES.heroCarpet,
  },
  {
    id: 'carpet-cleaning',
    number: '04',
    name: 'Carpet Cleaning',
    icon: 'layers',
    shortDesc:
      'Thorough dry vacuuming and spot treatment to extract hidden dust, allergens, sand, and pet hair from living room rugs and runners.',
    details: [
      'High-suction HEPA vacuuming across both sides',
      'Targeted coffee, food, and ink stain pre-treatment',
      'Fiber-safe deodorizing mist to remove damp odors',
      'Gentle brushing to revive flattened pile texture',
    ],
    equipment: 'HEPA carpet vacuum & fabric spot extractor',
    startingPrice: 499,
    marketPrice: 999,
    priceUnit: 'up to 120 sq ft',
    duration: '1 – 1.5 hrs',
    image: IMAGES.carpetDry,
  },
  {
    id: 'carpet-shampoo-cleaning',
    number: '05',
    name: 'Carpet Shampoo Cleaning',
    icon: 'droplets',
    shortDesc:
      'Deep wet foam shampooing with high-power suction extraction that clears years of trapped grime while drying quickly.',
    details: [
      'Anti-allergen foam shampoo agitation deep into fibers',
      'Heavy soil extraction with dual-motor wet vacuum',
      'Color-safe formula suited for wool, synthetic, and Persian rugs',
      'Rapid moisture pull so carpets stay fresh and dry in 2–4 hrs',
    ],
    equipment: 'Injection-extraction shampoo machine',
    startingPrice: 699,
    marketPrice: 1199,
    priceUnit: 'up to 150 sq ft',
    duration: '1.5 – 2 hrs',
    image: IMAGES.heroCarpet,
  },
  {
    id: 'kitchen-cleaning',
    number: '06',
    name: 'Kitchen Cleaning',
    icon: 'flame',
    shortDesc:
      'Intensive degreasing of modular cabinets, tiles, gas stove, sink, exhaust fan, and chimney exterior for a hygienic cooking space.',
    details: [
      'Oil and grease removal on backsplash tiles and countertop',
      'Gas hob, burners, sink, and steel faucet polishing',
      'Cabinet exterior wipe-down (interior option available)',
      'Chimney outer hood & exhaust fan blade degreasing',
    ],
    equipment: 'Heavy-duty food-safe degreaser & steam nozzle',
    startingPrice: 1199,
    marketPrice: 1699,
    priceUnit: 'standard modular kitchen',
    duration: '2.5 – 3.5 hrs',
    image: IMAGES.heroKitchen,
  },
  {
    id: 'bathroom-cleaning',
    number: '07',
    name: 'Bathroom Cleaning',
    icon: 'bath',
    shortDesc:
      'Hard-water scale removal, glass partition clarity, tile scrubbing, and complete sanitization of taps, showers, sinks, and WC.',
    details: [
      'Mirror-bright chrome taps, rain shower, and health faucet',
      'Hard-water stain removal from glass shower doors',
      'Deep tile & floor scrubbing including drain trap area',
      'Hospital-grade odor-free sanitization for WC & basin',
    ],
    equipment: 'Steam sanitizer & non-acidic hard-water descaler',
    startingPrice: 599,
    marketPrice: 1099,
    priceUnit: '2 bathrooms combo',
    duration: '1.5 – 2.5 hrs',
    image: IMAGES.bathroom,
  },
  {
    id: 'sofa-cleaning',
    number: '08',
    name: 'Sofa Cleaning',
    icon: 'sofa',
    shortDesc:
      'Wet shampooing, dry dusting, and deep vacuum extraction for fabric, suede, velvet, and leatherette sofas plus loose cushions.',
    details: [
      'Deep dry vacuuming of seams, crevices, and under-cushions',
      'Low-moisture foam shampooing for tough oil & tea stains',
      'Fabric-friendly extraction leaving zero sticky residue',
      'Optional leatherette conditioning wipe on request',
    ],
    equipment: 'Upholstery extraction wand & pH-neutral foam',
    startingPrice: 999,
    marketPrice: 1499,
    priceUnit: '5-seater fabric sofa',
    duration: '1.5 – 2 hrs',
    image: IMAGES.heroSofa,
  },
];

export interface WorkCounterItem {
  id: string;
  target: number;
  suffix: string;
  label: string;
  detail: string;
  icon: 'homes' | 'team' | 'award' | 'map';
}

export const WORK_COUNTERS: WorkCounterItem[] = [
  {
    id: 'homes',
    target: 2800,
    suffix: '+',
    label: 'Homes Cleaned',
    detail: 'Flats, villas & societies across NCR',
    icon: 'homes',
  },
  {
    id: 'team',
    target: 32,
    suffix: '+',
    label: 'Trained Specialists',
    detail: 'Uniformed & background verified crew',
    icon: 'team',
  },
  {
    id: 'experience',
    target: 8,
    suffix: '+ Yrs',
    label: 'Cleaning Experience',
    detail: 'Serving families since 2018',
    icon: 'award',
  },
  {
    id: 'cities',
    target: 4,
    suffix: ' Cities',
    label: 'NCR Service Zones',
    detail: 'Noida, Greater Noida, Ghaziabad, Delhi',
    icon: 'map',
  },
];

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  icon: 'phone' | 'clipboard' | 'spray' | 'check';
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '01',
    title: 'Call or Send Enquiry',
    description:
      'Pick your service via our form, WhatsApp, or call +91 9911603614 for an instant time slot and flat ₹500 lower quote.',
    icon: 'phone',
  },
  {
    step: '02',
    title: 'On-Site Inspection',
    description:
      'Our team arrives on time in uniform with machines, inspects stains, tiles, and fabric type, and confirms the checklist.',
    icon: 'clipboard',
  },
  {
    step: '03',
    title: 'Machine Deep Cleaning',
    description:
      'We execute rotary floor scrubbing, wet-foam shampoo extraction, degreasing, and eco-safe sanitization room by room.',
    icon: 'spray',
  },
  {
    step: '04',
    title: 'Quality Check & Handover',
    description:
      'Walk through every room with our supervisor before payment. Pay only once you are fully satisfied with the shine.',
    icon: 'check',
  },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  image: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm1',
    name: 'Rajesh Kumar',
    role: 'Operations Supervisor',
    experience: '8 Years Experience',
    specialty: 'Full Home Deep Cleaning & Quality Checks',
    image: IMAGES.teamRajesh,
  },
  {
    id: 'tm2',
    name: 'Sunita Devi',
    role: 'Senior Cleaning Lead',
    experience: '6 Years Experience',
    specialty: 'Kitchen Degreasing & Bathroom Descaling',
    image: IMAGES.teamSunita,
  },
  {
    id: 'tm3',
    name: 'Arjun Yadav',
    role: 'Machine & Upholstery Expert',
    experience: '5 Years Experience',
    specialty: 'Sofa Shampooing, Carpet & Floor Scrubbing',
    image: IMAGES.teamArjun,
  },
  {
    id: 'tm4',
    name: 'Pooja Kumari',
    role: 'Hygiene Specialist',
    experience: '4 Years Experience',
    specialty: 'Tile Grout Brightening & Glass Detailing',
    image: IMAGES.teamPooja,
  },
];

export type PackageCategory = 'all' | 'full-home' | 'kitchen-bath' | 'upholstery-floor';

export interface PackageItem {
  id: string;
  name: string;
  category: Exclude<PackageCategory, 'all'>;
  subtitle: string;
  marketPrice: number;
  ourPrice: number;
  savings: number;
  duration: string;
  teamSize: string;
  popular?: boolean;
  includes: string[];
  serviceValue: string;
}

export const PACKAGES: PackageItem[] = [
  {
    id: 'pkg-1bhk',
    name: '1 BHK Home Deep Cleaning',
    category: 'full-home',
    subtitle: 'Furnished or vacant apartment complete reset',
    marketPrice: 4299,
    ourPrice: 3799,
    savings: 500,
    duration: '4 – 5 hrs',
    teamSize: '2 – 3 Specialists',
    includes: [
      'Machine floor scrubbing across bedroom, hall & balcony',
      '1 Bathroom descaling & sanitization',
      'Modular kitchen exterior degreasing & sink wash',
      'Fans, lights, window glass, tracks & cobweb dusting',
      'Dry vacuuming of curtains, sofa & mattress',
    ],
    serviceValue: 'Home Deep Cleaning',
  },
  {
    id: 'pkg-2bhk',
    name: '2 BHK Home Deep Cleaning',
    category: 'full-home',
    subtitle: 'Most booked package across Noida & Ghaziabad',
    marketPrice: 4999,
    ourPrice: 4499,
    savings: 500,
    duration: '5 – 6 hrs',
    teamSize: '3 Specialists',
    popular: true,
    includes: [
      'Complete room-to-room machine floor & tile scrubbing',
      '2 Bathrooms hard-water stain removal & disinfection',
      'Kitchen countertop, backsplash, hob & chimney exterior',
      'All windows, sliding tracks, doors, switches & fans',
      'Balcony wash plus dry vacuuming of sofa & carpets',
    ],
    serviceValue: 'Home Deep Cleaning',
  },
  {
    id: 'pkg-3bhk',
    name: '3 BHK Home Deep Cleaning',
    category: 'full-home',
    subtitle: 'Full family residence intensive restoration',
    marketPrice: 5799,
    ourPrice: 5299,
    savings: 500,
    duration: '6 – 7 hrs',
    teamSize: '4 Specialists',
    includes: [
      'Rotary floor scrubbing across all 3 bedrooms & living area',
      '3 Bathrooms tile scrubbing, glass clarity & sanitization',
      'Full kitchen exterior + inner shelf wipe (when emptied)',
      'Windows, grills, wardrobes exterior, fans & AC outer body',
      'Upholstery & carpet dry vacuuming included free',
    ],
    serviceValue: 'Home Deep Cleaning',
  },
  {
    id: 'pkg-4bhk',
    name: '4 BHK / Villa Deep Cleaning',
    category: 'full-home',
    subtitle: 'Large residences, duplexes & move-in cleanups',
    marketPrice: 7899,
    ourPrice: 7399,
    savings: 500,
    duration: '7 – 9 hrs',
    teamSize: '5 Specialists',
    includes: [
      'Complete multi-floor machine scrubbing & grout detailing',
      'Up to 4 Bathrooms deep descaling & glass treatment',
      'Modular kitchen deep degreasing & appliance exteriors',
      'Terrace / balconies, railings, glass doors & ceiling dusting',
      'Complimentary sofa & rug dry vacuum sanitization',
    ],
    serviceValue: 'Home Deep Cleaning',
  },
  {
    id: 'pkg-kitchen',
    name: 'Kitchen Deep Cleaning + Chimney Ext.',
    category: 'kitchen-bath',
    subtitle: 'Heavy oil, grease & stain removal package',
    marketPrice: 1699,
    ourPrice: 1199,
    savings: 500,
    duration: '2.5 – 3.5 hrs',
    teamSize: '2 Specialists',
    popular: true,
    includes: [
      'Countertop, gas hob, burners & sink polishing',
      'Wall backsplash & floor tile oil degreasing',
      'Upper & lower cabinet exterior deep wipe',
      'Exhaust fan & chimney exterior oil film cleaning',
    ],
    serviceValue: 'Kitchen Cleaning',
  },
  {
    id: 'pkg-bath-combo',
    name: 'Bathroom Deep Cleaning (2 Bathrooms)',
    category: 'kitchen-bath',
    subtitle: 'Complete hard-water descaling & sanitization combo',
    marketPrice: 1099,
    ourPrice: 599,
    savings: 500,
    duration: '1.5 – 2.5 hrs',
    teamSize: '1 – 2 Specialists',
    includes: [
      'Tile wall & floor machine scrubbing including corners',
      'Chrome faucet, shower head & mirror shine polish',
      'Glass partition hard-water deposit removal',
      'WC, wash basin & exhaust fan sanitization',
    ],
    serviceValue: 'Bathroom Cleaning',
  },
  {
    id: 'pkg-sofa-5',
    name: 'Sofa Shampoo Cleaning (5-Seater)',
    category: 'upholstery-floor',
    subtitle: 'Deep foam extraction for fabric & cushioned sofas',
    marketPrice: 1499,
    ourPrice: 999,
    savings: 500,
    duration: '1.5 – 2 hrs',
    teamSize: '1 – 2 Specialists',
    popular: true,
    includes: [
      'High-suction dry dust & crumb vacuuming',
      'Fabric-safe foam shampooing & soft brush agitation',
      'Wet extraction pulling deep dirt & stains out',
      'Cushion freshening with fast-dry finish',
    ],
    serviceValue: 'Sofa Cleaning',
  },
  {
    id: 'pkg-carpet-shampoo',
    name: 'Carpet & Carpet Shampoo (150 sq ft)',
    category: 'upholstery-floor',
    subtitle: 'Deep pile wash for large living room carpets',
    marketPrice: 1199,
    ourPrice: 699,
    savings: 500,
    duration: '1.5 – 2 hrs',
    teamSize: '1 – 2 Specialists',
    includes: [
      'Heavy dry vacuuming to pull trapped dust & grit',
      'Spot stain pre-treatment on tea, food & mud marks',
      'Rotary foam shampooing & deep suction extraction',
      'Anti-odor refreshing finish',
    ],
    serviceValue: 'Carpet Shampoo Cleaning',
  },
  {
    id: 'pkg-floor-tile',
    name: 'Tile & Floor Machine Scrubbing',
    category: 'upholstery-floor',
    subtitle: 'Marble, granite & vitrified tile restoration (1,000 sq ft)',
    marketPrice: 2499,
    ourPrice: 1999,
    savings: 500,
    duration: '2.5 – 4 hrs',
    teamSize: '2 Specialists',
    includes: [
      'Complete loose dust vacuuming before wet wash',
      'Single-disc rotary scrubbing across all floors',
      'Dark grout & corner stain detailing',
      'Wet vacuum slurry removal leaving zero sticky film',
    ],
    serviceValue: 'Floor Cleaning',
  },
];

export interface EstimatorAddon {
  id: string;
  label: string;
  unitPrice: number;
  marketAdd: number;
}

export const ESTIMATOR_ADDONS: EstimatorAddon[] = [
  { id: 'sofa-5', label: '5-Seater Sofa Shampoo', unitPrice: 999, marketAdd: 1499 },
  { id: 'carpet-shampoo', label: 'Carpet Shampoo (150 sq ft)', unitPrice: 699, marketAdd: 1199 },
  { id: 'extra-bath', label: 'Extra Bathroom Deep Clean', unitPrice: 349, marketAdd: 549 },
  { id: 'kitchen-deep', label: 'Kitchen Degreasing + Chimney Ext.', unitPrice: 1199, marketAdd: 1699 },
  { id: 'tile-polish', label: 'Tile Grout Brightening (400 sq ft)', unitPrice: 999, marketAdd: 1499 },
];

export interface TestimonialItem {
  id: string;
  name: string;
  locality: string;
  city: 'Noida' | 'Greater Noida' | 'Ghaziabad' | 'Delhi';
  service: string;
  rating: number;
  date: string;
  quote: string;
  outcome: string;
}

export const INITIAL_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Anjali Verma',
    locality: 'Sector 121, Cleo County',
    city: 'Noida',
    service: '2 BHK Home Deep Cleaning',
    rating: 5,
    date: 'November 2026',
    quote:
      'We booked right after shifting flats. The three-person crew arrived promptly at 9 AM with proper rotary scrubbers and wet vacuums. Our bathroom glass and kitchen chimney oil stains came off completely without harsh chemical smell.',
    outcome: 'Saved ₹500 vs app quotes · Done in 5.5 hrs',
  },
  {
    id: 't2',
    name: 'Rajesh Malhotra',
    locality: 'Indirapuram, Ahinsa Khand 2',
    city: 'Ghaziabad',
    service: 'Sofa & Carpet Shampoo Cleaning',
    rating: 5,
    date: 'October 2026',
    quote:
      'Our cream L-shape sofa had tea marks from over two years. Their foam extraction team cleaned every cushion thoroughly and the large drawing-room rug dried soft and odor-free the very same evening.',
    outcome: '2-year-old stains removed · Dried in 3 hrs',
  },
  {
    id: 't3',
    name: 'Priya Sharma',
    locality: 'Techzone 4, Gaur City 2',
    city: 'Greater Noida',
    service: 'Kitchen & Bathroom Cleaning',
    rating: 5,
    date: 'October 2026',
    quote:
      'Hard water had turned both bathroom taps and shower glass cloudy white. After descaling, the chrome fixtures shine like handover day again. Kitchen tiles feel spotless even near the gas stove.',
    outcome: '2 bathrooms + kitchen combo · Zero residue',
  },
  {
    id: 't4',
    name: 'Vikramaditya Nair',
    locality: 'Mayur Vihar Phase 1',
    city: 'Delhi',
    service: 'Floor & Tile Cleaning',
    rating: 5,
    date: 'September 2026',
    quote:
      'Post-renovation paint specks and dull tile grout made our flat look tired. Their single-disc floor scrubbing brought back the original mirror sheen of our vitrified tiles in a single afternoon.',
    outcome: '1,200 sq ft scrubbed · Paint haze cleared',
  },
  {
    id: 't5',
    name: 'Neha Kapoor',
    locality: 'Sector 137, Paras Tierea',
    city: 'Noida',
    service: '3 BHK Home Deep Cleaning',
    rating: 5,
    date: 'August 2026',
    quote:
      'Transparent pricing before work started, polite uniformed staff, and no surprise extra charges at checkout. I have already recommended Home Cleaning Expert to two neighbours in our tower.',
    outcome: 'Full 3 BHK handover clean · On-time crew',
  },
  {
    id: 't6',
    name: 'Sandeep Chaudhary',
    locality: 'Raj Nagar Extension',
    city: 'Ghaziabad',
    service: 'Carpet Shampoo Cleaning',
    rating: 4,
    date: 'August 2026',
    quote:
      'Great deep cleaning on our heavy woollen carpet and dining chairs. Punctual arrival from Sector 123 Noida and very reasonable charges compared to the big booking apps.',
    outcome: 'Woollen rug restored · ₹500 lower than market',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'f1',
    question: 'Which areas do you cover for home cleaning services?',
    answer:
      'We serve all sectors of Noida, Greater Noida (including Gaur City & Pari Chowk), Ghaziabad (Indirapuram, Vaishali, Vasundhara, Raj Nagar Extension), and Delhi NCR — operating daily from our Sector 123, Noida office.',
  },
  {
    id: 'f2',
    question: 'Why are your packages ₹500 cheaper than online cleaning apps?',
    answer:
      'Because you book directly with our local Noida team without paying app commission or middleman fees. We bring the exact same industrial scrubbers, wet/dry vacuums, and professional solutions at ₹500 lower direct rates.',
  },
  {
    id: 'f3',
    question: 'Are the cleaning chemicals safe for children and pets?',
    answer:
      'Yes. We use low-odor, non-acidic, biodegradable solutions designed for residential interiors. They lift grease, hard-water scale, and stains without leaving harsh chemical fumes or damaging marble, glass, or sofa fabrics.',
  },
  {
    id: 'f4',
    question: 'How long does sofa and carpet shampoo cleaning take to dry?',
    answer:
      'After deep foam cleaning, our dual-motor extraction machine pulls out most moisture immediately. Under a normal ceiling fan or cross ventilation, sofas and carpets typically dry in 2 to 4 hours.',
  },
  {
    id: 'f5',
    question: 'Do I need to provide machines, brushes, or water?',
    answer:
      'No cleaning tools or chemicals are required from you — our crew carries all industrial machines, microfiber cloths, ladders, and solutions. We only need basic electricity and running water supply at your home.',
  },
  {
    id: 'f6',
    question: 'How can I book or reschedule a cleaning slot?',
    answer:
      'You can submit the enquiry form on this website, send us a message on WhatsApp, or call us directly at +91 9911603614 between 7:00 AM and 8:00 PM any day of the week.',
  },
];

// Kept strictly concise: ONLY the 8 core services requested
export const SERVICE_OPTIONS = [
  'Home Deep Cleaning',
  'Tile Cleaning',
  'Floor Cleaning',
  'Carpet Cleaning',
  'Carpet Shampoo Cleaning',
  'Kitchen Cleaning',
  'Bathroom Cleaning',
  'Sofa Cleaning',
];
