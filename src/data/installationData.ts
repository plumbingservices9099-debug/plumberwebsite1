export interface InstallationServiceSection {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  bullets: string[];
  caption: string;
}

export interface ExpertTipCard {
  id: string;
  image: string;
  imageAlt: string;
  title: string;
  description: string;
}

export interface ExpertApproachCard {
  id: 'approach' | 'inspection' | 'workmanship' | 'communication' | 'customer' | 'reliable';
  title: string;
  description: string;
}

export interface InstallationProcessStep {
  number: string;
  icon: 'phone' | 'search' | 'wrench' | 'check';
  title: string;
  description: string;
}

export const INSTALLATION_SERVICES: InstallationServiceSection[] = [
  {
    id: 'pipe-installation',
    title: 'Pipe Installation & Replacement',
    subtitle: 'Water Pipe Installation & Pipeline Replacement',
    image: '/images/ir-pipe-installation.jpg',
    imageAlt: 'Plumber in blue overalls tightening a valve fitting on copper water supply pipes',
    paragraphs: [
      "Damaged, leaking or outdated water pipes can affect your home's water supply and cause unnecessary water wastage. FIXIT PLUMBER provides water pipe installation and replacement services to help maintain reliable plumbing connections.",
      "Whether you need a new pipeline for a home renovation, a replacement for damaged pipes or additional water connections, we work according to your property's plumbing requirements.",
    ],
    bullets: [
      'New water pipeline installation',
      'Replacement of damaged or leaking pipes',
      'Proper pipe fitting and connections',
      'Improved water distribution',
      'Suitable plumbing solutions for residential properties',
    ],
    caption:
      'Professional water pipe installation, replacement of damaged and leaking pipes, and residential water pipeline solutions.',
  },
  {
    id: 'water-heater-services',
    title: 'Water Heater Services',
    subtitle: 'Water Heater Setup & Pipe Connections',
    image: '/images/ir-water-heater.jpg',
    imageAlt: 'Technician connecting braided steel inlet and outlet pipes under a wall-mounted digital water heater',
    paragraphs: [
      'A properly installed geyser helps provide convenient hot water for everyday household needs. FIXIT PLUMBER provides geyser installation and replacement, focusing on secure water inlet and outlet plumbing connections and the requirements of your space.',
      'Whether you are installing a new geyser or replacing an existing unit, proper inlet and outlet plumbing connections are important for dependable operation. FIXIT PLUMBER handles plumbing work only—we do not provide electrical wiring, MCB installation, electrical circuit work, electrical socket work, or AC installation, repair or servicing. Any electrical work must be handled by a separate qualified electrician.',
    ],
    bullets: [
      'Geyser installation and replacement (plumbing scope)',
      'Water inlet and outlet pipe fitting',
      'Angle-valve and braided connector hose connections',
      'Careful checking of water connections for visible leakage',
      'Neat and organised installation',
    ],
    caption:
      'Geyser installation and replacement, including water inlet and outlet plumbing connections (electrical work must be handled by a separate qualified electrician).',
  },
  {
    id: 'sump-pump-installation',
    title: 'Sump Pump Installation',
    subtitle: 'Sump Pump Setup & Drainage Connections',
    image: '/images/ir-sump-pump.jpg',
    imageAlt: 'Technician adjusting a valve on a floor-mounted pump connected to stainless steel manifold pipes',
    paragraphs: [
      'Unwanted water accumulation in basements and low-lying areas can create problems for a property. A suitable sump pump system helps collect and remove accumulated water through a connected drainage arrangement.',
      'FIXIT PLUMBER provides sump pump installation, replacement, and pipe connection services based on site conditions, drainage requirements and the plumbing setup needed for your property.',
    ],
    bullets: [
      'Sump pump installation and replacement services',
      'Suitable drainage pipe connections',
      'Solutions for water accumulation areas',
      'Proper positioning and plumbing connections',
      'Setup and servicing based on site requirements',
    ],
    caption:
      'Sump pump installation, pump pipe connection and plumbing services, and replacement of existing sump pumps.',
  },
  {
    id: 'heat-pump-installation',
    title: 'Heat Pump Installation & Replacement',
    subtitle: 'Heat Pump Plumbing & Water Line Connections',
    image: '/images/ir-heat-pump.jpg',
    imageAlt: 'Copper pipes and brass valve fittings connected beneath a wall-mounted heat pump unit',
    paragraphs: [
      'Heat pump systems require suitable planning and correctly arranged plumbing connections. FIXIT PLUMBER can assist with the plumbing aspects of heat pump installation or replacement, depending on the system type and service requirements.',
      'Our focus is on appropriate water connections, pipe fitting and an organised installation process. Specialised electrical work and technical heat pump servicing should be completed by qualified professionals.',
    ],
    bullets: [
      'Plumbing connection assistance',
      'Suitable water pipe fitting',
      'Installation support based on system requirements',
      'Careful checking of plumbing connections',
      'Organised installation and replacement work',
    ],
    caption:
      'Plumbing support for heat pump installation and replacement, covering the related water connections and setup.',
  },
];

export const EXPERT_TIPS: ExpertTipCard[] = [
  {
    id: 'pipes-tip',
    image: '/images/ir-tip-pipes.jpg',
    imageAlt: 'Corroded galvanized metal water pipe flange with visible rust streaks',
    title: 'Signs That Your Water Pipes Need Replacement',
    description:
      'Frequent leaks, visible corrosion, cracked or damaged sections and a noticeable drop in water flow are common signs that pipes are wearing out. Addressing them early helps avoid water damage and repeated repair costs.',
  },
  {
    id: 'heater-tip',
    image: '/images/ir-tip-heater.jpg',
    imageAlt: 'White cylindrical wall-mounted storage water heater with copper inlet and outlet pipes',
    title: 'What to Consider Before Installing a Water Heater',
    description:
      'Choosing the right capacity for your household, planning a suitable location and ensuring proper plumbing connections all affect performance. Professional installation helps the unit run safely and efficiently.',
  },
  {
    id: 'sump-tip',
    image: '/images/ir-tip-sump.jpg',
    imageAlt: 'Submersible sump pump inside a concrete pit connected to white PVC discharge pipes',
    title: 'Why Proper Sump Pump Installation Is Important',
    description:
      'A correctly installed sump pump with secure drainage connections moves unwanted water away from your property. This helps reduce the risk of water accumulation in basements and low-lying areas.',
  },
];

export const EXPERT_APPROACH_CARDS: ExpertApproachCard[] = [
  {
    id: 'approach',
    title: 'PROFESSIONAL APPROACH',
    description:
      'Every job is planned and carried out in an organized, respectful way, from arrival to cleanup.',
  },
  {
    id: 'inspection',
    title: 'CAREFUL INSPECTION',
    description:
      'We check connections, fittings and flow before and after installation to catch issues early.',
  },
  {
    id: 'workmanship',
    title: 'QUALITY WORKMANSHIP',
    description:
      'Secure fittings and neat, precise pipework built to perform well day after day.',
  },
  {
    id: 'communication',
    title: 'CLEAR COMMUNICATION',
    description:
      'We explain the work, your options and next steps in plain language, so you always know what to expect.',
  },
  {
    id: 'customer',
    title: 'CUSTOMER-FOCUSED SERVICE',
    description:
      'Solutions are tailored to your home, your needs and your schedule, with care for your space.',
  },
  {
    id: 'reliable',
    title: 'RELIABLE PLUMBING SOLUTIONS',
    description:
      'Dependable installations and replacements designed to keep water flowing as it should.',
  },
];

export const SERVICE_APPROACH_STEPS = [
  'Understand Your Requirements: We discuss the plumbing work and identify the installation or replacement needs.',
  'Check the Site: We consider the existing plumbing arrangement and available space.',
  'Plan the Work: We identify suitable pipe connections and installation requirements.',
  'Complete the Installation: We carry out the agreed plumbing work with attention to fitting and connections.',
  'Final Checking: We check the completed plumbing connections for visible leakage and proper water flow, where applicable.',
];

export const INSTALLATION_PROCESS_STEPS: InstallationProcessStep[] = [
  {
    number: '01',
    icon: 'phone',
    title: 'Initial Discussion',
    description:
      'Call or WhatsApp FIXIT PLUMBER to describe the pipe fitting, leakage, geyser, water tank (tanki) or pump connection work you need in Patna.',
  },
  {
    number: '02',
    icon: 'search',
    title: 'Site Inspection Where Required',
    description:
      'We inspect the existing pipeline, fittings, wall space or tank layout when needed to understand site conditions accurately.',
  },
  {
    number: '03',
    icon: 'wrench',
    title: 'Material & Work-Scope Discussion',
    description:
      'Before work starts, we discuss suitable pipe options (such as GI, CPVC, UPVC or PVC), fittings and the agreed plumbing scope.',
  },
  {
    number: '04',
    icon: 'wrench',
    title: 'Installation or Replacement',
    description:
      'Pipes, valves, geyser connectors, tank lines or pumps are fitted neatly with proper alignment and secure joints.',
  },
  {
    number: '05',
    icon: 'check',
    title: 'Final Water-Flow & Leakage Checks',
    description:
      'After fitting, connections are checked for visible leakage and steady water flow. Formal pressure-gauge or pump testing can also be arranged where job requirements call for it.',
  },
];

export interface InstallationDetailCard {
  id: string;
  title: string;
  summary: string;
  points: string[];
  linkLabel: string;
  linkHref: string;
}

export const INSTALLATION_DETAIL_CARDS: InstallationDetailCard[] = [
  {
    id: 'water-pipe-details',
    title: 'Water Pipe Installation & Replacement',
    summary:
      'Whether laying a new residential supply line or replacing corroded, leaking pipes, proper pipe sizing and neatly fitted joints keep daily water supply dependable in Patna homes.',
    points: [
      'New cold and hot water pipelines for extensions, floors and utility areas',
      'Targeted replacement of cracked, leaking or rusted supply-line sections',
      'Secure jointing, valve placement and clean wall-point alignment for taps (nal)',
      'Careful checking of existing risers and transitions to reduce future joint seepage',
    ],
    linkLabel: 'View Water Pipe Repair & Replacement',
    linkHref: '/#service-water-pipe',
  },
  {
    id: 'geyser-connection-details',
    title: 'Geyser & Water Heater Connections',
    summary:
      'Reliable geyser installation in Patna depends on leak-free inlet and outlet plumbing, secure mounting and accessible shutoff valves for safe everyday hot-water use.',
    points: [
      'Cold-water inlet and hot-water outlet pipe fitting with braided connector hoses',
      'Angle-valve installation so the geyser can be isolated easily during servicing',
      'Leakage checks across wall unions, washers and threaded inlet/outlet connections',
      'Plumbing scope only—electrical wiring, MCB installation, electrical circuit work, electrical socket work, and AC installation, repair or servicing are not provided; electrical work must be handled by a separate qualified electrician',
    ],
    linkLabel: 'View Geyser & Water Heater Services',
    linkHref: '/#service-geyser',
  },
  {
    id: 'water-tank-details',
    title: 'Water Tank (Tanki) Installation & Connections',
    summary:
      'Proper rooftop tanki connections prevent overflow wastage, low outlet pressure and dampness on terrace slabs.',
    points: [
      'Overhead water tank inlet line connections from domestic water motors or risers',
      'Outlet distribution lines connected cleanly to bathroom and kitchen supply headers',
      'Overflow pipe routing and accessible gate/ball valves for tank cleaning and isolation',
      'Water-flow and joint leakage checks across tank nipples, unions and flanges',
    ],
    linkLabel: 'View Water Tank Installation & Connection',
    linkHref: '/#service-water-tank',
  },
  {
    id: 'leak-fitting-details',
    title: 'Pipe Leakage Repair & Fitting Replacement',
    summary:
      'Small dripping joints, worn tap cartridges and loose connectors waste water and can cause wall dampness over time. Prompt fitting replacement helps protect surrounding finishes.',
    points: [
      'Repairing visible pipe leakage at joints, elbows, unions and wall couplings',
      'Replacing dripping taps (nal), angle valves, flexible hoses and shower connections',
      'Aligning wash basin, sink and toilet inlet connectors for steady, drip-free supply',
      'Advising when repeated leaks indicate a section needs pipeline replacement instead of patching',
    ],
    linkLabel: 'View Leak Detection & Repair',
    linkHref: '/#service-leak-detection',
  },
];

export interface InstallationPipeMaterial {
  code: string;
  fullName: string;
  useCase: string;
  detail: string;
}

export const INSTALLATION_PIPE_MATERIALS: InstallationPipeMaterial[] = [
  {
    code: 'CPVC',
    fullName: 'Chlorinated Polyvinyl Chloride',
    useCase: 'Hot and cold potable water lines, geyser points and concealed bathroom or kitchen supply.',
    detail:
      'Handles typical residential hot-water temperatures well and resists internal scaling and corrosion.',
  },
  {
    code: 'UPVC',
    fullName: 'Unplasticized Polyvinyl Chloride',
    useCase: 'Cold-water distribution lines, rooftop tanki risers, headers and outdoor cold supply.',
    detail:
      'A practical choice for cold-water piping where hot water is not carried; shield exposed outdoor sections from harsh sunlight where needed.',
  },
  {
    code: 'PVC',
    fullName: 'Polyvinyl Chloride',
    useCase: 'Drainage, wastewater, kitchen sink outlets, floor traps and rainwater discharge pipes.',
    detail:
      'Designed for non-pressurized drainage rather than drinking-water supply, installed with consistent downward slope.',
  },
  {
    code: 'GI',
    fullName: 'Galvanized Iron',
    useCase: 'Exposed high-impact lines, threaded mechanical transitions and matching existing GI systems.',
    detail:
      'FIXIT PLUMBER installs GI pipes where required alongside modern CPVC, UPVC and PVC systems, and also replaces corroded legacy GI lines.',
  },
];

export { INSTALLATION_FAQS, type ServiceFaqItem } from './installationFaqs';
