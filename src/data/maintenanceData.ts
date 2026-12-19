export interface MaintenanceServiceCard {
  id: string;
  bordered?: boolean;
  smallerPhoto?: boolean;
  titleLine1: string;
  titleLine2: string;
  subtitleLine1: string;
  subtitleLine2: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  paragraphTone: 'slate-blue' | 'dark';
  checklistTitle: string;
  bullets: string[];
}

export const MAINTENANCE_INTRO_PARAGRAPHS = [
  "Regular plumbing maintenance helps identify common problems before they become costly repairs. From leaking pipes to drainage issues, timely inspections can help keep your home's plumbing system working properly.",
  'FIXIT PLUMBER provides plumbing maintenance and inspection services in Patna, Bihar, for residential and commercial properties.',
];

export const MAINTENANCE_CARDS: MaintenanceServiceCard[] = [
  {
    id: 'annual-plumbing-checkup',
    bordered: true,
    titleLine1: 'Annual Plumbing',
    titleLine2: 'Checkup',
    subtitleLine1: 'Annual Plumbing Inspection',
    subtitleLine2: 'for Your Property',
    image: '/images/pm-annual-checkup.jpg',
    imageAlt: 'Plumber inspecting a chrome bottle trap below a white wall-mounted wash basin beside a black tool case',
    paragraphs: [
      'A regular plumbing checkup helps identify visible leaks, damaged connections and common drainage problems. Our inspection focuses on important plumbing areas to help you understand the condition of your system.',
    ],
    paragraphTone: 'slate-blue',
    checklistTitle: 'What We Check:',
    bullets: [
      'Visible water pipe connections',
      'Taps and bathroom fittings',
      'Kitchen and bathroom drainage',
      'Toilet and flush connections',
      'Accessible water supply pipes',
    ],
  },
  {
    id: 'preventive-maintenance-plans',
    titleLine1: 'Preventive',
    titleLine2: 'Plumbing Maintenance',
    subtitleLine1: 'Preventive Plumbing',
    subtitleLine2: 'Checks & Care',
    image: '/images/pm-preventive-plans.jpg',
    imageAlt: 'Gloved plumbing technician tightening exposed stainless steel pipe fittings on a wall with a wrench',
    paragraphs: [
      'Small plumbing issues can become bigger problems when left unattended. Preventive plumbing maintenance focuses on checking important plumbing components as needed and identifying concerns that may need attention.',
    ],
    paragraphTone: 'slate-blue',
    checklistTitle: 'Maintenance Includes:',
    bullets: [
      'On-request plumbing inspections',
      'Inspection of common leakage points',
      'Checking water supply connections',
      'Reviewing drainage performance',
      'Recommendations for necessary repairs',
    ],
  },
  {
    id: 'seasonal-maintenance',
    titleLine1: 'Seasonal',
    titleLine2: 'Maintenance',
    subtitleLine1: 'Seasonal Plumbing',
    subtitleLine2: 'Inspection & Maintenance',
    image: '/images/pm-seasonal-maintenance.jpg',
    imageAlt: 'Plumbing inspector holding a clipboard while checking vertical pipeline risers and shutoff valves',
    paragraphs: [
      'Changing weather conditions can affect exposed pipes, drainage connections and water supply systems. Seasonal maintenance helps identify plumbing concerns that may need attention during different times of the year.',
    ],
    paragraphTone: 'dark',
    checklistTitle: 'Seasonal Checks Include:',
    bullets: [
      'Inspection of accessible exposed pipes',
      'Checking drainage outlets',
      'Checking visible leaks and loose connections',
      'Water tank and supply connection checks',
      'Identifying seasonal plumbing concerns',
    ],
  },
  {
    id: 'commercial-maintenance-contracts',
    bordered: true,
    smallerPhoto: true,
    titleLine1: 'Commercial',
    titleLine2: 'Plumbing Maintenance',
    subtitleLine1: 'Plumbing Maintenance for',
    subtitleLine2: 'Shops, Offices & Businesses',
    image: '/images/pm-commercial-contracts.jpg',
    imageAlt: 'Plumber in a blue hard hat adjusting commercial pipes near a yellow toolbox and maintenance sign',
    paragraphs: [
      'Offices, shops and commercial properties depend on properly functioning plumbing systems for their daily operations. Timely plumbing checks and maintenance can help identify issues early and reduce unexpected interruptions.',
      'FIXIT PLUMBER provides commercial plumbing maintenance and inspection visits arranged according to actual customer and property requirements—without fixed annual maintenance contracts (AMC) or maintenance packages.',
    ],
    paragraphTone: 'slate-blue',
    checklistTitle: 'Maintenance Includes:',
    bullets: [
      'On-request plumbing inspections',
      'Water supply connection checks',
      'Washroom and bathroom plumbing checks',
      'Drainage system inspection',
      'Identification of repair requirements',
    ],
  },
];

export interface MaintenanceDetailCard {
  id: string;
  title: string;
  summary: string;
  points: string[];
  linkLabel: string;
  linkHref: string;
}

export const MAINTENANCE_DETAIL_CARDS: MaintenanceDetailCard[] = [
  {
    id: 'residential-inspection-scope',
    title: 'Residential Plumbing Inspection',
    summary:
      'A practical home plumbing inspection in Patna reviews visible and accessible plumbing points so small wear-and-tear issues are noticed before they disrupt daily routines.',
    points: [
      'Checking taps (nal), wall mixers, shower heads and angle valves for dripping or stiffness',
      'Observing water flow strength and drainage runoff speed across bathrooms and kitchen sinks',
      'Inspecting toilet flush tanks, cistern inlet valves and basin bottle traps for visible leaks',
      'Looking over exposed supply pipes, valves and tank risers for rust, damp marks or loose clamps',
    ],
    linkLabel: 'View Tap & Faucet Repair',
    linkHref: '/#service-tap-faucet',
  },
  {
    id: 'preventive-maintenance-areas',
    title: 'Preventive Maintenance for Homes',
    summary:
      'Preventive plumbing care focuses on checking high-use areas periodically rather than waiting for sudden bursts, overflowing tanki lines or choked drains.',
    points: [
      'Bathrooms: watching silicone edges, mixer joints, flush components and floor-trap flow',
      'Kitchens: checking under-sink hoses, drain couplings and grease buildup inside traps',
      'Water tanks (tanki): reviewing inlet/outlet joints, overflow pipes and shutoff valves',
      'Early signs like minor seepage, slow drains or noisy valves addressed before larger repairs grow',
    ],
    linkLabel: 'View Water Tank Installation & Connection',
    linkHref: '/#service-water-tank',
  },
  {
    id: 'water-leakage-inspection',
    title: 'Water Leakage Inspection',
    summary:
      'Visible leaks around exposed fittings are usually quick to locate; concealed seepage inside tiled walls or floors may need closer step-by-step evaluation.',
    points: [
      'Tracing dampness around exposed joints, braided hoses, geyser points and shutoff valves',
      'Checking whether leaking water comes from pressurized supply lines or gravity drain traps',
      'Identifying corroded sections on older GI lines or stressed solvent joints on plastic pipes',
      'Flagging when specialist leak-finding tools or targeted wall/floor inspection may be necessary',
    ],
    linkLabel: 'View Leak Detection & Repair',
    linkHref: '/#service-leak-detection',
  },
  {
    id: 'seasonal-monsoon-checks',
    title: 'Seasonal & Pre-Monsoon Checks',
    summary:
      'Seasonal heat, heavy monsoon rain and changing water demand in Patna place extra strain on exposed pipes, rooftop water tanks and outdoor drainage outlets.',
    points: [
      'Inspecting rooftop water tank overflow pipes, motor lines and exposed terrace connections',
      'Checking rainwater outlets, balcony drains and outdoor drainage flow before heavy rain',
      'Looking for dampness around pipe sleeves, chamber edges and low-lying floor traps',
      'Planning minor valve or drainage repairs before peak monsoon waterlogging makes work harder',
    ],
    linkLabel: 'Explore Drain & Sewer Services',
    linkHref: '/drain-sewer-services',
  },
];

export const COMMERCIAL_MAINTENANCE_POINTS: string[] = [
  'Plumbing checks for office washrooms, shop sinks and shared utility water lines as needed',
  'Checking flush tanks, urinal/basin fittings, stop valves and drain flow in high-use areas',
  'Maintenance visits arranged according to actual customer and property requirements—no fixed annual maintenance contracts (AMC), packages or guaranteed visit schedules',
];

export { MAINTENANCE_FAQS, type ServiceFaqItem } from './maintenanceFaqs';
