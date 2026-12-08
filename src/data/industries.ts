export interface IndustryData {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  challenges: string[];
  solutions: string[];
  applicableFrameworks: string[];
  iconName: 'Activity' | 'Microscope' | 'Rocket' | 'Cpu';
}

export const industries: IndustryData[] = [
  {
    id: 'medical-devices',
    title: 'Medical Devices',
    shortTitle: 'Medical Devices',
    description:
      'Comprehensive regulatory strategy, ISO 13485 quality systems, and technical documentation support for Class I/A through Class III/D active, non-active, and implantable medical devices.',
    image: '/images/validation-lab.jpg',
    imageAlt: 'ISO-classified medical device cleanroom and precision equipment qualification',
    challenges: [
      'Navigating risk-based device classification across CDSCO, EU MDR, and US FDA.',
      'Maintaining complete Design History Files (DHF) and Device Master Files (DMF).',
      'Validating special manufacturing and sterilization processes.',
    ],
    solutions: [
      'End-to-end Technical Documentation and GSPR/Essential Principles mapping',
      'ISO 13485:2016 QMS implementation and internal audit readiness',
      'Process, cleaning, and sterilization validation documentation',
    ],
    applicableFrameworks: ['CDSCO MDR 2017', 'EU MDR 2017/745', 'US FDA 510(k)', 'ISO 13485', 'ISO 14971'],
    iconName: 'Activity',
  },
  {
    id: 'ivd',
    title: 'In Vitro Diagnostics (IVD)',
    shortTitle: 'In Vitro Diagnostics (IVD)',
    description:
      'Specialized regulatory and quality consulting for diagnostic reagents, analyzers, point-of-care tests, and companion diagnostics navigating heightened global IVD scrutiny.',
    image: '/images/industry-ivd.jpg',
    imageAlt: 'Automated in vitro diagnostic analyzer and microfluidic test cartridges in clinical laboratory',
    challenges: [
      'Transitioning to risk-based classification and stricter conformity assessment under EU IVDR.',
      'Structuring Analytical and Clinical Performance Evaluation documentation.',
      'Managing reagent lot traceability, stability documentation, and QMS controls.',
    ],
    solutions: [
      'EU IVDR and CDSCO IVD classification and pathway assessments',
      'Performance Evaluation Plan (PEP) and Report (PER) structuring',
      'ISO 13485 QMS tailored to diagnostic manufacturing and QC',
    ],
    applicableFrameworks: ['EU IVDR 2017/746', 'CDSCO MDR 2017', 'ISO 13485', 'ISO 14971'],
    iconName: 'Microscope',
  },
  {
    id: 'medtech-startups',
    title: 'Medical Technology Startups',
    shortTitle: 'MedTech Startups',
    description:
      'Right-sized regulatory roadmaps and lean quality management systems designed to help emerging MedTech innovators move from prototype to market readiness without unnecessary overhead.',
    image: '/images/about-qms.jpg',
    imageAlt: 'MedTech regulatory specialists reviewing CAD schematics and technical documentation',
    challenges: [
      'Understanding regulatory requirements early enough to avoid costly redesigns.',
      'Building a compliant QMS with a lean engineering and operations team.',
      'Preparing credible regulatory documentation for commercial and clinical milestones.',
    ],
    solutions: [
      'Early-stage regulatory pathway & classification roadmapping',
      'Lean, scalable ISO 13485 QMS implementation',
      'Design control & ISO 14971 risk management setup',
    ],
    applicableFrameworks: ['ISO 13485', 'ISO 14971', 'CDSCO', 'US FDA Pre-Sub', 'EU MDR'],
    iconName: 'Rocket',
  },
  {
    id: 'healthcare-tech',
    title: 'Healthcare Technology Manufacturers',
    shortTitle: 'Healthcare Tech Manufacturers',
    description:
      'Quality and regulatory guidance for connected medical systems, Software as a Medical Device (SaMD), OEMs, and digital health hardware-software platforms.',
    image: '/images/hero-medtech.jpg',
    imageAlt: 'Quality engineer inspecting connected healthcare hardware in testing laboratory',
    challenges: [
      'Determining when healthcare software qualifies as a regulated medical device (SaMD).',
      'Aligning agile software development lifecycles with IEC 62304 and ISO 13485.',
      'Addressing cybersecurity, usability, and QMS software validation expectations.',
    ],
    solutions: [
      'SaMD regulatory qualification and classification assessments',
      'Software lifecycle & Computer Software Validation (CSV) documentation',
      'Integrated QMS and risk management for connected devices',
    ],
    applicableFrameworks: ['IEC 62304', 'ISO 13485', 'ISO 14971', 'EU MDR', 'US FDA'],
    iconName: 'Cpu',
  },
];
