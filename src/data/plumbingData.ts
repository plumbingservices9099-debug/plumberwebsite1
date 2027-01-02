import { EXPERIENCE_BASELINE_YEARS } from '../utils/experience';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
}

export interface CategoryCardItem {
  id: string;
  title: string;
  description: string;
  targetServiceId: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BUSINESS_PHONE_DISPLAY = '9507611252';
export const BUSINESS_PHONE_TEL = 'tel:+919507611252';
export const BUSINESS_WHATSAPP_URL = 'https://wa.me/919507611252';
export const BUSINESS_WHATSAPP_DEFAULT_MESSAGE =
  'Hello FIXIT PLUMBER, I need plumbing service. Please contact me.';
export const BUSINESS_WHATSAPP_LINK = `${BUSINESS_WHATSAPP_URL}?text=${encodeURIComponent(
  BUSINESS_WHATSAPP_DEFAULT_MESSAGE
)}`;
export const BUSINESS_EMAIL = 'plumbingservices9099@gmail.com';
export const BUSINESS_EMAIL_LINK = 'mailto:plumbingservices9099@gmail.com';
export const GOOGLE_BUSINESS_PROFILE_URL = 'https://share.google/PXa6Rzv0qBblVUmGO';
export const GOOGLE_REVIEW_URL = 'https://g.page/r/CVp7czNyD30rEBM/review';
export const JUSTDIAL_REVIEW_URL =
  'https://www.justdial.com/Patna/Fixit-Plumber-Beur/0612PX612-X612-261124175915-R6R5_BZDET/writereview?&utm_campaign=LBQR&utm_medium=referral&utm_source=QR_Code&via=scode';

export const WHATSAPP_REQUEST_SERVICES = [
  'General Plumbing Service',
  'Installation & Replacement',
  'Drain & Sewer Services',
  'New Construction & Remodeling',
  'Plumbing Maintenance & Inspection',
] as const;

export const HERO_FEATURES = [
  'Professional and careful workmanship',
  'Practical solutions for plumbing problems',
  'Attention to quality and proper pipe connections',
  'Clear communication with customers',
  'Customer-focused plumbing services',
];

export const STATS_CARDS = [
  { id: 'experience', value: `${EXPERIENCE_BASELINE_YEARS}+`, label: 'Years of Experience' },
  { id: 'customers', value: '445+', label: 'Happy Customers' },
  { id: 'projects', value: '250+', label: 'Projects Completed' },
  { id: 'support', value: '24/7', label: 'Emergency Support' },
] as const;

export const WHY_CHOOSE_CARDS = [
  {
    id: 'experienced',
    title: 'Experienced Plumbing Service',
    description: 'Practical experience in handling everyday household plumbing problems.',
  },
  {
    id: 'workmanship',
    title: 'Quality Workmanship',
    description: 'Careful installation and repair work with attention to detail.',
  },
  {
    id: 'support',
    title: 'Reliable Customer Support',
    description: 'Clear communication and assistance throughout your service request.',
  },
  {
    id: 'satisfaction',
    title: 'Customer Satisfaction',
    description: 'Our priority is to provide a smooth and professional service experience.',
  },
] as const;

export const PLUMBING_SERVICES: ServiceItem[] = [
  {
    id: 'leak-detection',
    title: 'Leak Detection & Repair',
    description: 'Pipe leakage repair in Patna for visible dripping joints, couplings and suspected hidden water leaks.',
    image: '/images/service-1-leak-detection.jpg',
    imageAlt: 'Plumber holding a handheld leak detection meter against a white tiled bathroom wall',
    width: 525,
    height: 349,
  },
  {
    id: 'water-pipe',
    title: 'Water Pipe Repair & Replacement',
    description: 'Fixing or replacing damaged, rusted and burst water pipes quickly.',
    image: '/images/service-2-water-pipe.jpg',
    imageAlt: 'Plumber using an adjustable wrench to tighten a leaking white water pipe coupling',
    width: 525,
    height: 349,
  },
  {
    id: 'new-pipeline',
    title: 'New Water Pipeline Installation',
    description: 'CPVC, UPVC, PVC and GI water supply pipe installation for homes, shops and offices.',
    image: '/images/service-3-new-pipeline.jpg',
    imageAlt: 'Plumber fitting white PVC water supply pipes and shutoff valves recessed in a cement wall',
    width: 525,
    height: 349,
  },
  {
    id: 'tap-faucet',
    title: 'Tap & Faucet Repair',
    description: 'Stop dripping taps and replace worn cartridges, washers and faucets.',
    image: '/images/service-4-tap-faucet.jpg',
    imageAlt: 'Plumber adjusting a chrome gooseneck sink faucet aerator with a wrench',
    width: 525,
    height: 349,
  },
  {
    id: 'bathroom-fittings',
    title: 'Bathroom Plumbing & Fittings',
    description: 'Professional installation of bathroom fittings, mixers and accessories.',
    image: '/images/service-5-bathroom-fittings.jpg',
    imageAlt: 'Chrome wall-mounted bathroom taps and three-bar towel rail installed on white tiles',
    width: 525,
    height: 349,
  },
  {
    id: 'kitchen-sink',
    title: 'Kitchen Plumbing & Sink Services',
    description: 'Sink installation, under-sink pipe work and kitchen drain repairs.',
    image: '/images/service-6-kitchen-sink.jpg',
    imageAlt: 'Plumber connecting waste drain pipes underneath a stainless steel kitchen sink',
    width: 525,
    height: 349,
  },
  {
    id: 'toilet-flush',
    title: 'Toilet & Flush Tank Services',
    description: 'Toilet installation, flush tank repair and leak-free seat fitting.',
    image: '/images/service-7-toilet-flush.jpg',
    imageAlt: 'Plumber hands adjusting a chrome flush valve assembly inside a white toilet bowl',
    width: 525,
    height: 348,
  },
  {
    id: 'wash-basin',
    title: 'Wash Basin Installation & Repair',
    description: 'Secure basin mounting, waste connections and leak repairs.',
    image: '/images/service-8-wash-basin.jpg',
    imageAlt: 'Two plumbers tightening drain trap fittings below a white wall-mounted wash basin',
    width: 525,
    height: 348,
  },
  {
    id: 'shower',
    title: 'Shower Installation & Repair',
    description: 'New shower fitting, mixer setup and low-pressure fixes.',
    image: '/images/service-9-shower.jpg',
    imageAlt: 'Plumber installing a chrome overhead rain shower and hand shower mixer on a bathroom wall',
    width: 525,
    height: 348,
  },
  {
    id: 'water-tank',
    title: 'Water Tank Installation & Connection',
    description: 'Overhead and underground tank setup with proper pipe connections.',
    image: '/images/service-10-water-tank.jpg',
    imageAlt: 'Plumber checking a metal supply pipe valve near a grey rooftop water storage tank',
    width: 525,
    height: 348,
  },
  {
    id: 'water-motor',
    title: 'Water Motor & Pump Services',
    description: 'Plumbing installation, repair and water pipe connections for domestic water motors and pumps.',
    image: '/images/service-11-water-motor.jpg',
    imageAlt: 'Technician repairing a blue electric domestic water motor pump with a screwdriver',
    width: 525,
    height: 348,
  },
  {
    id: 'drainage',
    title: 'Drainage & Blockage Cleaning',
    description: 'Drain and sewer cleaning for clogged sinks, floor traps, bathroom drains and sewer lines.',
    image: '/images/service-12-drainage.jpg',
    imageAlt: 'Plumber feeding a steel drain auger rod into an open concrete floor drain',
    width: 525,
    height: 348,
  },
  {
    id: 'geyser',
    title: 'Geyser & Water Heater Services',
    description: 'Geyser installation in Patna with water inlet and outlet plumbing connections (electrical work excluded).',
    image: '/images/service-13-geyser.jpg',
    imageAlt: 'Plumber tightening brass and chrome inlet-outlet pipe fittings below a white wall-mounted geyser',
    width: 525,
    height: 349,
  },
  {
    id: 'emergency',
    title: 'Emergency Plumbing Services',
    description: '24/7 emergency plumbing support for burst pipes, leaks, and urgent issues.',
    image: '/images/service-14-emergency.jpg',
    imageAlt: 'Plumber in an orange vest shutting off a spraying burst pipe valve beside a toolbox at night',
    width: 525,
    height: 349,
  },
];

export const CATEGORY_CARDS: CategoryCardItem[] = [
  {
    id: 'installation',
    title: 'Installation & Replacement',
    description:
      'Need new plumbing installation or replacement? We provide reliable solutions for water pipes, fittings, water heaters and pump installations. Our focus is on proper connections, quality workmanship and a clean, professional finish.',
    targetServiceId: 'new-pipeline',
  },
  {
    id: 'drain-sewer',
    title: 'Drain & Sewer Services',
    description:
      'Having drainage or sewer problems? We provide reliable drainage installation, sewer line repairs and replacement solutions to help keep your plumbing system working smoothly.',
    targetServiceId: 'drainage',
  },
  {
    id: 'new-construction',
    title: 'New Construction & Remodeling',
    description:
      'Building a new home or renovating your bathroom or kitchen? We provide reliable plumbing installation, complete home re-piping and remodeling plumbing solutions to meet your needs.',
    targetServiceId: 'bathroom-fittings',
  },
  {
    id: 'maintenance',
    title: 'Plumbing Maintenance & Inspection Services',
    description:
      'On-request plumbing inspections and preventive maintenance for homes, shops and offices in Patna—helping spot leaks and drainage issues early without fixed annual contracts or maintenance packages.',
    targetServiceId: 'leak-detection',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Contact Us',
    description: 'Call or WhatsApp us and explain your plumbing problem.',
  },
  {
    number: '02',
    title: 'Understand Your Problem',
    description: 'We discuss your requirements and identify the service you need.',
  },
  {
    number: '03',
    title: 'Service Estimate',
    description: 'Get information about the required work and applicable charges before proceeding.',
  },
  {
    number: '04',
    title: 'Professional Plumbing Work',
    description: 'Get your plumbing work completed with proper attention and care.',
  },
  {
    number: '05',
    title: 'Final Inspection',
    description:
      'Completed connections are checked for visible leakage and flow. Formal pressure testing is performed only when required, depending on the job.',
  },
];

export interface QuickAnswerItem {
  id: string;
  question: string;
  answer: string;
}

export const HOME_QUICK_ANSWERS: QuickAnswerItem[] = [
  {
    id: 'who-is-fixit-plumber',
    question: 'Who is FIXIT PLUMBER in Patna?',
    answer:
      `FIXIT PLUMBER is a service-area plumbing business in Patna, Bihar, India, led by Rishav Kumar. With ${EXPERIENCE_BASELINE_YEARS}+ years of practical experience, 445+ happy customers and 250+ completed projects, we visit homes, shops and offices for reliable plumbing repair, installation and 24/7 emergency plumbing assistance.`,
  },
  {
    id: 'what-services-offered',
    question: 'What plumbing services do we offer in Patna?',
    answer:
      'We provide pipe leakage repair, new pipe installation and replacement using CPVC, UPVC, PVC and GI pipes, geyser installation plumbing connections, water tank and pump plumbing, bathroom and kitchen fittings, drain and sewer services, plumbing maintenance and inspection, and new construction and remodeling plumbing.',
  },
  {
    id: 'who-and-where',
    question: 'Which customers and areas do we serve?',
    answer:
      'We serve both residential and commercial customers, including houses, flats, shops and offices. Operating as a service-area business without a customer-facing office, we visit properties across 32 localities in Patna, Bihar, India—including Boring Road, Kankarbagh, Bailey Road, Danapur, Beur, Anisabad and nearby areas.',
  },
  {
    id: 'service-exclusions',
    question: 'What work is outside our plumbing service scope?',
    answer:
      'FIXIT PLUMBER handles plumbing work only. We do not provide electrical wiring, MCB installation, electrical circuit or socket work, or AC installation, repair or servicing. We also do not offer fixed annual maintenance contracts (AMC) or fixed maintenance packages; electrical work requires a separate qualified electrician.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What plumbing services does FIXIT PLUMBER provide in Patna?',
    answer:
      'FIXIT PLUMBER provides pipe leakage repair, tap and bathroom fitting repair, new pipe installation and replacement, geyser installation plumbing connections, water tank and pump plumbing, drain and sewer services, plumbing maintenance and inspection, and new construction and remodeling plumbing in Patna, Bihar, India.',
  },
  {
    question: 'Which areas in Patna do you serve?',
    answer:
      'We serve 32 localities across Patna, Bihar, India—including Khajpura, Jagdeo Path, Bailey Road, Boring Road, Kankarbagh, Raja Bazar, Danapur, Ashiana Nagar, Anisabad, Rajendra Nagar, Beur, Phulwari Sharif, Gardanibagh, Mithapur, Sipara, Chitkohra Chawal Bazar, Bitaura, Tej Pratap Nagar and nearby Patna areas.',
  },
  {
    question: 'Do you provide emergency plumber service in Patna?',
    answer:
      'Yes. FIXIT PLUMBER offers 24/7 emergency plumbing support in Patna for urgent issues such as burst pipes, active water leaks, overflowing tanks, blocked drains and pump connection failures. Call +91 9507611252 or send a WhatsApp message anytime to discuss urgent plumbing assistance.',
  },
  {
    question: 'What is included in geyser installation, and what work is excluded?',
    answer:
      'Geyser installation includes mounting alignment and cold-water inlet and hot-water outlet plumbing connections, angle valves and braided hoses. We do not provide electrical wiring, MCB installation, electrical circuit or socket work, or AC installation, repair or servicing. Electrical work must be done by a separate qualified electrician.',
  },
  {
    question: 'Which pipe materials do you install, and do you perform pressure testing?',
    answer:
      'We install CPVC, UPVC, PVC and GI pipes suited to hot-water supply, cold-water lines, drainage or exposed lines. Completed connections are checked for visible leakage and steady flow. Formal pressure testing is performed only when required, depending on the job and installation plan.',
  },
  {
    question: 'Do you offer fixed annual maintenance contracts (AMC) or packages?',
    answer:
      'No. FIXIT PLUMBER does not provide fixed annual maintenance contracts (AMC) or fixed maintenance packages. Plumbing maintenance and inspection visits for homes, shops and offices in Patna are arranged according to your actual requirements whenever you need a checkup or repair.',
  },
  {
    question: 'Do you serve commercial properties as well as homes in Patna?',
    answer:
      'Yes. We serve both residential and commercial customers across Patna, Bihar, India—including houses, apartments, shops and offices. Whether you need a leak repaired, washroom fittings replaced, drainage cleared or new pipelines installed, our plumber visits your location directly.',
  },
  {
    question: 'How can I request plumbing service or discuss an estimate?',
    answer:
      'Call +91 9507611252, message us on WhatsApp or use the WhatsApp request form on our website. Share your locality in Patna and the plumbing problem or installation you need. We will discuss the required scope and service estimate before work begins.',
  },
  {
    question: 'How can I contact FIXIT PLUMBER in Patna, Bihar?',
    answer:
      'FIXIT PLUMBER is a service-area business in Patna, Bihar, India—we visit customers directly rather than operating a public office. Reach us by phone or WhatsApp at +91 9507611252, or email plumbingservices9099@gmail.com. Emergency plumbing support is available 24/7.',
  },
];

export const CONTACT_BULLETS = [
  `${EXPERIENCE_BASELINE_YEARS}+ Years of Practical Experience`,
  'Professional Plumbing Services',
  'Reliable Repair Solutions',
  'Quality Workmanship',
  'Customer Satisfaction',
  'Easy WhatsApp Service Request',
  '24/7 Emergency Plumbing Support',
];

export const HOME_SERVICE_AREAS = [
  'Khajpura',
  'Jagdeo Path',
  'Bailey Road',
  'Boring Road',
  'Kankarbagh',
  'Raja Bazar',
  'Danapur',
  'Ashiana Nagar',
  'Anisabad',
  'Rajendra Nagar',
  'Patna',
  'Beur',
  'Phulwari Sharif',
  'Gardanibagh',
  'Mithapur',
  'Sipara',
  'Gola Road',
  'Saguna More',
  'Digha',
  'Boring Canal Road',
  'Jakkanpur',
  'Sheikhpura',
  'Gandhi Maidan',
  'Rupaspur',
  'Chitkohra Chawal Bazar',
  'Khagaul',
  'Rukanpura',
  'Tej Pratap Nagar',
  'Bitaura',
  'Hasanpura',
  'Dasratha',
  'Lohia Nagar',
] as const;

export const FOOTER_SERVICES = [
  { label: 'Leak Detection & Repair', id: 'leak-detection' },
  { label: 'Water Pipe Repair', id: 'water-pipe' },
  { label: 'New Water Pipeline Installation', id: 'new-pipeline' },
  { label: 'Tap & Faucet Repair', id: 'tap-faucet' },
  { label: 'Bathroom Plumbing', id: 'bathroom-fittings' },
  { label: 'Kitchen Plumbing', id: 'kitchen-sink' },
  { label: 'Toilet & Flush Tank Services', id: 'toilet-flush' },
  { label: 'Wash Basin Installation & Repair', id: 'wash-basin' },
  { label: 'Shower Installation & Repair', id: 'shower' },
  { label: 'Water Tank Installation & Connection', id: 'water-tank' },
  { label: 'Water Motor & Pump Services', id: 'water-motor' },
  { label: 'Drainage & Blockage Cleaning', id: 'drainage' },
  { label: 'Geyser & Water Heater Services', id: 'geyser' },
  { label: 'Emergency Plumbing Services', id: 'emergency' },
];

export interface SocialMediaProfile {
  id: 'facebook' | 'instagram' | 'youtube' | 'reddit';
  name: string;
  url: string;
  ariaLabel: string;
}

/**
 * Centralized social media profile links for the global footer.
 * Keep url empty ('') until a verified official profile URL is provided.
 */
export const SOCIAL_MEDIA_PROFILES: readonly SocialMediaProfile[] = [
  {
    id: 'facebook',
    name: 'Facebook',
    url: 'https://www.facebook.com/profile.php?id=61597226772940',
    ariaLabel: 'Follow FIXIT PLUMBER on Facebook',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com/fixit.plumber/?hl=en',
    ariaLabel: 'Follow FIXIT PLUMBER on Instagram',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    url: '',
    ariaLabel: 'Follow FIXIT PLUMBER on YouTube',
  },
  {
    id: 'reddit',
    name: 'Reddit',
    url: 'https://www.reddit.com/user/FixitPlumber/',
    ariaLabel: 'Follow FIXIT PLUMBER on Reddit',
  },
] as const;

