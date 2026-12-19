export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export const INSTALLATION_FAQS: ServiceFaqItem[] = [
  {
    question: 'When should damaged water pipes be replaced instead of repaired?',
    answer:
      'A single cracked joint or minor coupling leak can often be repaired directly. Replacement is worth considering when pipes show repeated leaks at multiple points, visible rust or internal corrosion (common in older GI lines), brittle sections, or persistently reduced water flow across the home.',
  },
  {
    question: 'What is included in geyser installation, and do you handle electrical work?',
    answer:
      'FIXIT PLUMBER provides geyser installation along with cold-water inlet and hot-water outlet plumbing connections, angle valves, braided connector hoses and mounting alignment so joints remain secure and leak-free. We do not provide electrical wiring, MCB installation, electrical circuit work, electrical socket work, or AC installation, repair or servicing—any electrical work must be handled by a separate qualified electrician.',
  },
  {
    question: 'What is checked during overhead water tank (tanki) installation?',
    answer:
      'Tank plumbing setup covers the inlet line from the water motor or supply riser, the outlet distribution line to the home, the overflow pipe routing, shutoff valves for easier maintenance, and checking tank connectors for visible leakage and steady water flow.',
  },
  {
    question: 'Which pipe material should I choose—CPVC, UPVC, PVC or GI?',
    answer:
      'FIXIT PLUMBER installs GI, CPVC, UPVC and PVC pipes depending on the line requirement. CPVC is commonly used for hot and cold water supply, UPVC for cold-water distribution and risers, PVC for non-pressurized waste and drainage lines, and GI where durable threaded or exposed metal piping is specifically needed.',
  },
  {
    question: 'Do you test pipe joints for leakage after installation or replacement?',
    answer:
      'Yes. Completed connections are checked for visible leakage and proper water flow before finishing. Depending on the job, installation type and building requirements, formal pressure-gauge or pump testing can also be arranged or performed where required.',
  },
];
