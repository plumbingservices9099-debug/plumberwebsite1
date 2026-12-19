export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export const DRAIN_SEWER_FAQS: ServiceFaqItem[] = [
  {
    question: 'What causes blocked kitchen and bathroom drains?',
    answer:
      'Kitchen sinks commonly choke from cooking grease, oil, food particles and soap residue building up inside the bottle trap or waste pipe. Bathroom floor drains and washbasins usually clog from hair, soap scum, mineral deposits, lint and small debris collecting near the trap or bend.',
  },
  {
    question: 'Why do drain chokes keep coming back in the same line?',
    answer:
      'Recurring blockages often point to an underlying issue beyond surface debris—such as grease buildup deeper inside the pipe, inadequate downward slope causing stagnant water, cracked or sagging joints, or a partial restriction in the connected outdoor chamber or sewer line.',
  },
  {
    question: 'How is routine drain cleaning different from sewer line repair?',
    answer:
      'Routine drain cleaning clears localized chokes inside sinks, washbasins, floor traps or short branch pipes to restore normal flow. Sewer line repair or replacement addresses structural problems such as damaged, leaking, collapsed or severely misaligned main drainage pipes and usually requires deeper inspection and excavation or pipe replacement.',
  },
  {
    question: 'What should be checked when installing a new drainage pipeline?',
    answer:
      'A reliable drainage installation requires correct pipe sizing (commonly PVC for waste and soil lines), consistent downward slope toward the outlet, accessible floor traps or cleanouts for future clearing, properly sealed joints, and a water-flow check before lines are covered.',
  },
  {
    question: 'How can Patna homeowners reduce drainage backflow during monsoon?',
    answer:
      'Before heavy rains arrive, check that terrace rainwater outlets and balcony drains are free of leaves and silt, keep floor-trap grates clear, inspect outdoor chamber covers and visible pipe joints, and investigate slow drainage early so minor restrictions do not turn into overflow or backflow during waterlogging.',
  },
];
