export interface NewConstructionServiceCard {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface NewConstructionFeatureCard {
  id: 'planning' | 'reliable' | 'careful' | 'remodeling' | 'inspection';
  title: string;
  description: string;
}

export const NEW_CONSTRUCTION_SERVICES: NewConstructionServiceCard[] = [
  {
    id: 'new-construction-plumbing',
    title: 'New Construction Plumbing',
    description:
      'Professional plumbing installation for new residential construction, including water supply pipelines, drainage connections and complete plumbing setup.',
    image: '/images/nc-new-construction.jpg',
    imageAlt: 'White PVC plumbing pipelines mounted vertically and horizontally along an exposed brick construction wall',
  },
  {
    id: 'full-home-re-piping',
    title: 'Full Home Re-Piping',
    description:
      'Replacement of old, damaged or outdated water pipelines throughout the home with properly installed new plumbing pipes.',
    image: '/images/nc-full-repipe.jpg',
    imageAlt: 'White water supply pipes chased into a grey plastered wall alongside grey vertical drainage pipes',
  },
  {
    id: 'remodeling-plumbing',
    title: 'Remodeling Plumbing',
    description:
      'Plumbing installation, modifications and replacement work for bathroom and kitchen remodeling projects.',
    image: '/images/nc-remodeling.jpg',
    imageAlt: 'Plumber in navy overalls aligning a white ceramic bathroom wash basin and chrome faucet',
  },
];

export const NEW_CONSTRUCTION_WHY_CARDS: NewConstructionFeatureCard[] = [
  {
    id: 'planning',
    title: 'Proper Planning for New Construction',
    description:
      'We plan pipe routes, water supply and drainage layouts carefully before installation begins.',
  },
  {
    id: 'reliable',
    title: 'Reliable Water Pipeline Installation',
    description:
      'Water supply lines are installed neatly with secure fittings for steady, dependable flow.',
  },
  {
    id: 'careful',
    title: 'Careful Pipe Replacement & Connections',
    description:
      'Old pipes are removed with care and new lines are connected properly throughout the home.',
  },
  {
    id: 'remodeling',
    title: 'Bathroom & Kitchen Remodeling Solutions',
    description:
      'We install, modify and replace plumbing to suit your new bathroom or kitchen layout.',
  },
  {
    id: 'inspection',
    title: 'Quality Workmanship & Final Inspection',
    description:
      'Every job is completed with attention to detail and checked thoroughly before handover.',
  },
];

export interface NewConstructionScopeItem {
  id: string;
  title: string;
  summary: string;
  points: string[];
  linkLabel: string;
  linkHref: string;
}

export const NEW_CONSTRUCTION_SCOPE_SECTIONS: NewConstructionScopeItem[] = [
  {
    id: 'new-home-layout',
    title: 'New Home Plumbing Layout & Installation',
    summary:
      'For residential builds in Patna, planning pipe routes before plastering and tiling helps prevent awkward bends, seepage and future maintenance difficulties.',
    points: [
      'Hot and cold water supply line routing from overhead tanks to bathrooms, kitchen and utility points',
      'Proper slope planning for floor traps, waste water outlets and soil pipes before flooring is completed',
      'Clear spacing of concealed wall points for mixers, geysers, wash basins and flush tanks',
      'Coordination of rooftop tank risers, bypass lines and domestic water motor connections',
    ],
    linkLabel: 'View New Water Pipeline Installation',
    linkHref: '/#service-new-pipeline',
  },
  {
    id: 'bathroom-remodeling',
    title: 'Bathroom Plumbing Installation & Remodeling',
    summary:
      'Whether fitting a newly built bathroom or upgrading an older one, bathroom plumbing remodeling aligns concealed pipes and drain outlets with your chosen fittings.',
    points: [
      'Shifting or extending concealed water points for showers, wall mixers, health faucets and geysers',
      'Installing or relocating toilet outlets, cisterns, flush tanks and wash basin waste lines',
      'Setting proper floor-trap alignment and drainage slope for smooth water runoff',
      'Connecting taps, angle valves, diverters and overhead or hand showers with neat wall finishes',
    ],
    linkLabel: 'View Bathroom Plumbing & Fittings',
    linkHref: '/#service-bathroom-fittings',
  },
  {
    id: 'kitchen-plumbing',
    title: 'Kitchen Plumbing Layout & Connections',
    summary:
      'Practical kitchen plumbing in Patna keeps water supply convenient and waste drainage easy to clean behind cabinets and countertops.',
    points: [
      'Cold and hot water supply points positioned for sink mixers, water purifiers and utility taps',
      'Sink waste pipe, bottle trap and floor-drain routing aligned with modular or masonry counters',
      'Accessible angle valves under the sink so individual taps or appliances can be shut off easily',
      'Careful sealing at wall joints and sink couplings to reduce hidden cabinet seepage',
    ],
    linkLabel: 'View Kitchen Plumbing & Sink Services',
    linkHref: '/#service-kitchen-sink',
  },
  {
    id: 'full-home-repiping',
    title: 'Full Home Pipe Replacement & Re-Piping',
    summary:
      'Older properties with frequent leaks, rusted pipes or weak water pressure may benefit from full home re-piping in Patna instead of repeated patch repairs.',
    points: [
      'Replacing corroded, leaking or clogged supply lines across bathrooms, kitchen and tank risers',
      'Upgrading outdated GI or worn piping to suitable modern residential supply pipes',
      'Adding practical shutoff valves so individual zones can be isolated during future servicing',
      'Reconnecting existing tanks, pumps, geysers and sanitary fixtures to the new pipeline layout',
    ],
    linkLabel: 'View Water Pipe Repair & Replacement',
    linkHref: '/#service-water-pipe',
  },
];

export interface PipeMaterialItem {
  code: string;
  fullName: string;
  typicalUse: string;
  notes: string;
}

export const PIPE_MATERIAL_APPLICATIONS: PipeMaterialItem[] = [
  {
    code: 'CPVC',
    fullName: 'Chlorinated Polyvinyl Chloride',
    typicalUse: 'Hot and cold potable water supply lines inside walls, bathrooms, kitchens and geyser connections.',
    notes:
      'Widely used for concealed residential supply lines because it tolerates typical domestic hot-water temperatures and resists scaling and corrosion.',
  },
  {
    code: 'UPVC',
    fullName: 'Unplasticized Polyvinyl Chloride',
    typicalUse: 'Cold-water distribution lines, overhead tank risers, terrace headers and outdoor supply runs.',
    notes:
      'Well suited for cold-water plumbing where hot water is not carried. Pipe routing exposed to direct sunlight should be checked for appropriate UV protection or shielding.',
  },
  {
    code: 'PVC',
    fullName: 'Polyvinyl Chloride',
    typicalUse: 'Soil, waste and rainwater drainage pipelines, floor traps, kitchen sink drains and vent stacks.',
    notes:
      'Used for non-pressurized drainage rather than pressurized drinking-water supply, with proper jointing and downward slope to avoid stagnant water and blockages.',
  },
  {
    code: 'GI',
    fullName: 'Galvanized Iron',
    typicalUse: 'Legacy water lines in older Patna homes, exposed high-impact sections or specific threaded riser transitions.',
    notes:
      'Durable against physical impact, though older GI pipes can corrode and build up rust internally over time—one of the common reasons homeowners plan partial or full re-piping.',
  },
];

export const CONCEALED_INSPECTION_POINTS: string[] = [
  'Check pipe alignment, hot/cold line orientation and fixture heights against the final tile and sanitary plan before wall chasing is closed.',
  'Confirm every joint, elbow, tee and threaded transition is seated properly and given adequate drying or setting time before water is run.',
  'Run a water flow and leak inspection across all open joints and valves before plastering or tiling over concealed lines; formal pressure-gauge or pump testing can be arranged or performed where required, depending on the installation and building plan.',
  'Verify drainage pipes maintain consistent downward slope toward floor traps and outlet chambers so water drains cleanly without backflow.',
  'Take clear photos of concealed pipe routes after fitting and before plastering so future drilling for mirrors, cabinets or shelves avoids hitting live pipes.',
];

export const FIXTURE_CONNECTION_POINTS: string[] = [
  'Install angle valves, braided hoses, washers and threaded connectors carefully so individual taps, flush tanks and geysers can be serviced safely.',
  'Fit wash basins, toilets, flush cisterns, shower arms, mixers and kitchen sinks level with secure mounting hardware and neat sealing around contact edges.',
  'Check water-heater inlet/outlet connections, overhead tank inlet/outlet lines and domestic water motor junctions for steady flow and zero dripping.',
  'Ensure access to traps, cleanouts and main shutoff valves stays unobstructed once bathroom tiles, false ceilings or kitchen cabinets are installed.',
];

export interface NewConstructionProcessStep {
  number: string;
  title: string;
  description: string;
}

export const NEW_CONSTRUCTION_PROCESS_STEPS: NewConstructionProcessStep[] = [
  {
    number: '01',
    title: 'Initial Discussion',
    description:
      'Call or message FIXIT PLUMBER to share whether your project is a new build, bathroom or kitchen remodel, or full home re-piping in Patna.',
  },
  {
    number: '02',
    title: 'Site Visit & Layout Review',
    description:
      'We inspect the site conditions, review existing pipelines if renovating, and align fixture positions and pipe routes with your plan.',
  },
  {
    number: '03',
    title: 'Work Scope & Material Discussion',
    description:
      'We discuss the required supply lines, drainage routing, suitable pipe types (such as CPVC, UPVC or PVC) and fixture connections before work starts.',
  },
  {
    number: '04',
    title: 'Pipeline & Fixture Installation',
    description:
      'Supply lines, drainage pipes, valves and fittings are installed neatly according to the agreed layout, coordinating with masonry and tiling stages.',
  },
  {
    number: '05',
    title: 'Final Flow & Leak Checks',
    description:
      'Before handover, fitted lines, joints, drains and installed fixtures are checked for proper water flow, drainage and visible leaks.',
  },
];

export { NEW_CONSTRUCTION_FAQS, type NewConstructionFaqItem } from './newConstructionFaqs';
