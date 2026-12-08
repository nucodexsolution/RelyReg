export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceComponentItem {
  title: string;
  description: string;
}

export interface ServiceData {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  shortDescription: string;
  highlights: string[];
  topics: string[];
  iconName: 'FileCheck2' | 'ShieldCheck' | 'FlaskConical' | 'ClipboardCheck' | 'RefreshCw';
  heroSubtitle: string;
  introduction: string;
  challenge: {
    heading: string;
    description: string;
    points: string[];
  };
  howRelyRegSupports: {
    heading: string;
    description: string;
    pillars: { title: string; detail: string }[];
  };
  components: ServiceComponentItem[];
  standards: { code: string; name: string; scope: string }[];
  faqs: ServiceFAQ[];
  relatedSlugs: string[];
  seo: {
    title: string;
    description: string;
  };
}

export const services: ServiceData[] = [
  {
    id: 'regulatory-affairs',
    slug: 'regulatory-affairs',
    title: 'Regulatory Affairs',
    shortTitle: 'Regulatory Affairs',
    tagline: 'Strategic pathways, technical documentation, and global submission readiness.',
    shortDescription:
      'Strategic regulatory support to help medical device and IVD manufacturers understand regulatory pathways, prepare documentation and navigate applicable approval requirements.',
    highlights: [
      'CDSCO Regulatory Support',
      'EU MDR & EU IVDR Compliance',
      'US FDA Regulatory Pathways',
      'Technical Documentation & Dossiers',
      'Regulatory Strategy & Classification',
    ],
    topics: [
      'CDSCO Regulatory Support',
      'EU MDR Compliance',
      'EU IVDR Compliance',
      'US FDA Regulatory Pathways',
      'Regulatory Strategy',
      'Technical Documentation',
      'Regulatory Submission Support',
    ],
    iconName: 'FileCheck2',
    heroSubtitle:
      'Structured regulatory strategy and technical documentation support across India (CDSCO), Europe (EU MDR / IVDR), and the United States (US FDA).',
    introduction:
      'Bringing a medical device or in vitro diagnostic (IVD) to market requires aligning product design, clinical or performance evidence, and technical documentation with jurisdiction-specific regulatory frameworks. RelyReg works alongside regulatory, R&D, and quality teams to map applicable requirements and prepare clear, well-structured submissions.',
    challenge: {
      heading: 'Navigating Evolving Global Regulatory Expectations',
      description:
        'Manufacturers frequently face shifting regulatory rules, overlapping technical documentation standards, and heightened scrutiny from competent authorities and notified bodies. Incomplete classification rationales or fragmented technical files can delay market entry.',
      points: [
        'Determining accurate device classification and applicable conformity assessment routes across target markets.',
        'Structuring Technical Documentation (Annex II & III under EU MDR/IVDR, Device Master Files, or 510(k) packages) for reviewer clarity.',
        'Aligning clinical evaluation, performance evaluation, and post-market surveillance documentation with current regulatory expectations.',
        'Managing regulatory updates and dossier revisions without overwhelming internal engineering teams.',
      ],
    },
    howRelyRegSupports: {
      heading: 'How RelyReg Supports Manufacturers',
      description:
        'We provide practical, documentation-ready regulatory consulting tailored to your device type, risk class, and target market.',
      pillars: [
        {
          title: 'Regulatory Pathway & Classification Assessment',
          detail:
            'Evaluate intended purpose, technology, and target jurisdictions to outline applicable regulatory pathways and submission prerequisites.',
        },
        {
          title: 'Technical File & Dossier Authoring',
          detail:
            'Organize and review Device Master Files, Essential Principles / GSPR checklists, risk-benefit analyses, and labeling specifications.',
        },
        {
          title: 'Submission Readiness & Deficiency Support',
          detail:
            'Support preparation of CDSCO applications (such as MD-5, MD-9, MD-14/MD-15 pathways where applicable), EU technical documentation, and US FDA pre-submission/510(k) packages, as well as structured responses to regulator queries.',
        },
      ],
    },
    components: [
      {
        title: 'CDSCO Regulatory Support',
        description:
          'Guidance on Indian Medical Devices Rules, 2017 classification, Sugam portal dossier preparation, and licensing/registration documentation workflows.',
      },
      {
        title: 'EU MDR (2017/745) Compliance',
        description:
          'Gap assessments, General Safety and Performance Requirements (GSPR) mapping, and Annex II/III technical documentation structuring.',
      },
      {
        title: 'EU IVDR (2017/746) Compliance',
        description:
          'IVD classification review, performance evaluation documentation planning, and technical file alignment for diagnostic manufacturers.',
      },
      {
        title: 'US FDA Regulatory Pathways',
        description:
          'Support for product code identification, predicate device comparisons, 510(k) submission organization, and Q-Sub briefing preparation.',
      },
      {
        title: 'Regulatory Strategy & Roadmapping',
        description:
          'Phased market-entry planning that sequences testing, QMS readiness, and submission milestones.',
      },
      {
        title: 'Post-Market Regulatory Documentation',
        description:
          'Structuring PMS plans, PSUR/PMSR documentation, and vigilance reporting procedures aligned with applicable regulations.',
      },
    ],
    standards: [
      { code: 'MDR (EU) 2017/745', name: 'European Medical Device Regulation', scope: 'CE marking & technical documentation for medical devices' },
      { code: 'IVDR (EU) 2017/746', name: 'In Vitro Diagnostic Regulation', scope: 'CE marking & performance evaluation for IVDs' },
      { code: 'CDSCO MDR 2017', name: 'Medical Devices Rules, 2017 (India)', scope: 'Manufacturing, import, and registration pathways in India' },
      { code: '21 CFR Part 807 / 820', name: 'US FDA Medical Device Regulations', scope: 'Premarket notification & quality system requirements' },
    ],
    faqs: [
      {
        question: 'Does RelyReg issue regulatory approvals or CE certificates?',
        answer:
          'No. RelyReg is an independent regulatory consulting firm, not a government regulator or Notified Body. We assist manufacturers in preparing documentation, strategies, and compliance readiness for review by the relevant authorities or Notified Bodies.',
      },
      {
        question: 'Can you help determine which regulatory pathway applies to a new device?',
        answer:
          'Yes. Regulatory requirements depend on intended use, device classification, technology, and target market. We conduct structured regulatory assessments to map applicable pathways before submission work begins.',
      },
      {
        question: 'Do you support both medical devices and IVDs?',
        answer:
          'Yes. We support active and non-active medical devices, software as a medical device (SaMD), and in vitro diagnostic (IVD) products.',
      },
    ],
    relatedSlugs: ['quality-management-systems', 'audit-compliance', 'validation-services'],
    seo: {
      title: 'Regulatory Affairs Consulting | RelyReg',
      description:
        'Medical device and IVD regulatory affairs consulting for CDSCO, EU MDR, EU IVDR, and US FDA pathways, technical documentation, and submission readiness.',
    },
  },
  {
    id: 'quality-management-systems',
    slug: 'quality-management-systems',
    title: 'Quality Management Systems',
    shortTitle: 'Quality Management Systems',
    tagline: 'Practical, audit-ready QMS architecture aligned with ISO 13485 and MDSAP.',
    shortDescription:
      'Supporting manufacturers in establishing, implementing and maintaining effective quality management systems aligned with applicable medical device standards.',
    highlights: [
      'ISO 13485:2016 Implementation',
      'QMS Documentation & SOPs',
      'MDSAP Readiness',
      'Risk Management (ISO 14971)',
      'Quality System Improvement',
    ],
    topics: [
      'ISO 13485 Implementation',
      'QMS Documentation',
      'MDSAP Readiness',
      'Quality System Improvement',
      'SOP Development',
      'Internal Audit Support',
      'QMS Maintenance',
    ],
    iconName: 'ShieldCheck',
    heroSubtitle:
      'Establish, document, and maintain a right-sized Quality Management System built around ISO 13485:2016 and international regulatory expectations.',
    introduction:
      'An effective Quality Management System (QMS) is the backbone of medical device safety, traceability, and regulatory compliance. RelyReg helps manufacturers build lean, practical QMS frameworks that satisfy ISO 13485:2016 and applicable regulatory requirements without unnecessary administrative bloat.',
    challenge: {
      heading: 'Balancing Compliance Rigor with Operational Practicality',
      description:
        'Many organizations either adopt generic templates that do not reflect their actual workflows or struggle with fragmented procedures across design, manufacturing, and post-market teams.',
      points: [
        'Translating ISO 13485 clauses into clear, actionable Standard Operating Procedures (SOPs) and forms.',
        'Integrating Design Controls, Purchasing Controls, and Risk Management (ISO 14971) into daily operations.',
        'Preparing multi-market QMS documentation for MDSAP or regional regulatory inspections.',
        'Ensuring personnel understand and consistently follow documented quality processes.',
      ],
    },
    howRelyRegSupports: {
      heading: 'How RelyReg Supports QMS Implementation',
      description:
        'We partner with quality leaders and operational teams to design and embed a QMS tailored to your organization’s size, product risk, and manufacturing model.',
      pillars: [
        {
          title: 'Gap Assessment & QMS Architecture',
          detail:
            'Evaluate existing quality practices against ISO 13485:2016 and applicable regulatory requirements to define a clear implementation roadmap.',
        },
        {
          title: 'Tailored Documentation & SOPs',
          detail:
            'Develop Quality Manuals, procedures, work instructions, and records that mirror how your team actually operates.',
        },
        {
          title: 'Implementation & Audit Readiness',
          detail:
            'Support team training, management review setup, internal audit preparation, and pre-certification readiness checks.',
        },
      ],
    },
    components: [
      {
        title: 'ISO 13485:2016 Implementation',
        description:
          'End-to-end QMS setup covering Quality Manual, document control, design & development, production, CAPA, and management review.',
      },
      {
        title: 'QMS Documentation & SOP Development',
        description:
          'Clear, concise procedures and record templates designed for traceability and ease of use during audits.',
      },
      {
        title: 'MDSAP Readiness Support',
        description:
          'Aligning QMS processes with Medical Device Single Audit Program country-specific regulatory requirements where applicable.',
      },
      {
        title: 'ISO 14971 Risk Management Integration',
        description:
          'Embedding risk management plans, FMEA/hazard analyses, and risk-benefit documentation into product lifecycle workflows.',
      },
      {
        title: 'Quality System Remediation & Improvement',
        description:
          'Streamlining legacy or overly complex QMS documentation to improve efficiency and close compliance gaps.',
      },
      {
        title: 'Internal Audit & Management Review Setup',
        description:
          'Establishing structured internal audit schedules, checklists, and KPI-driven management review packages.',
      },
    ],
    standards: [
      { code: 'ISO 13485:2016', name: 'Medical Devices – Quality Management Systems', scope: 'Requirements for regulatory purposes' },
      { code: 'ISO 14971:2019', name: 'Application of Risk Management to Medical Devices', scope: 'Product lifecycle risk management' },
      { code: 'MDSAP', name: 'Medical Device Single Audit Program', scope: 'Multi-jurisdiction QMS audit model' },
      { code: 'ICMED', name: 'Indian Certification for Medical Devices', scope: 'Voluntary Indian quality certification framework' },
    ],
    faqs: [
      {
        question: 'Who needs an ISO 13485 Quality Management System?',
        answer:
          'Medical device and IVD manufacturers, OEMs, and key suppliers or contract manufacturers often require an ISO 13485-aligned QMS to meet regulatory expectations in India, Europe, and other international markets.',
      },
      {
        question: 'How long does ISO 13485 QMS implementation typically take?',
        answer:
          'Timelines depend on company size, product complexity, existing documentation maturity, and team availability. We establish a realistic, phased schedule after an initial gap assessment.',
      },
      {
        question: 'Can RelyReg work with our existing eQMS or paper-based system?',
        answer:
          'Yes. We structure QMS documentation to work cleanly within either electronic QMS platforms or controlled document repositories.',
      },
    ],
    relatedSlugs: ['audit-compliance', 'ongoing-qms-support', 'regulatory-affairs'],
    seo: {
      title: 'Quality Management Systems (ISO 13485) Consulting | RelyReg',
      description:
        'ISO 13485:2016 implementation, QMS documentation, SOP development, and MDSAP readiness consulting for medical device and IVD manufacturers.',
    },
  },
  {
    id: 'validation-services',
    slug: 'validation-services',
    title: 'Validation Services',
    shortTitle: 'Validation Services',
    tagline: 'Documented objective evidence for processes, sterilization, cleaning, and software.',
    shortDescription:
      'Supporting validation activities to establish documented evidence that relevant processes and systems meet their intended requirements.',
    highlights: [
      'Process Validation (IQ / OQ / PQ)',
      'Cleaning Validation',
      'Sterilization Validation',
      'Software Validation (CSV / QMS)',
      'Validation Protocols & Reports',
    ],
    topics: [
      'Process Validation',
      'Cleaning Validation',
      'Sterilization Validation',
      'Software Validation',
      'Validation Protocols',
      'Validation Reports',
    ],
    iconName: 'FlaskConical',
    heroSubtitle:
      'Structured validation planning, protocol authoring, and technical report review to establish objective evidence of process and system performance.',
    introduction:
      'Regulatory standards require manufacturers to validate processes whose outputs cannot be fully verified by subsequent inspection or testing, as well as software used within the QMS or production. RelyReg supports engineering and quality teams with disciplined, defensible validation documentation.',
    challenge: {
      heading: 'Proving Consistent Process & System Control',
      description:
        'Validation gaps are among the most common findings in medical device audits. Ambiguous acceptance criteria, missing worst-case rationales, or incomplete traceability can invalidate otherwise sound engineering work.',
      points: [
        'Defining statistically sound sampling plans and clear, measurable acceptance criteria.',
        'Structuring Installation, Operational, and Performance Qualification (IQ/OQ/PQ) protocols.',
        'Documenting risk-based Computer Software Validation (CSV) for QMS and manufacturing software.',
        'Coordinating sterilization and cleaning validation documentation with accredited test laboratories.',
      ],
    },
    howRelyRegSupports: {
      heading: 'How RelyReg Supports Validation Excellence',
      description:
        'We bring technical structure to your validation lifecycle—from Master Validation Plans to final summary reports.',
      pillars: [
        {
          title: 'Validation Master Planning',
          detail:
            'Identify which processes, equipment, test methods, and software systems require validation based on risk and regulatory expectations.',
        },
        {
          title: 'Protocol & Acceptance Criteria Design',
          detail:
            'Draft clear IQ, OQ, and PQ protocols with well-defined parameters, test methods, and deviation handling procedures.',
        },
        {
          title: 'Report Review & Traceability',
          detail:
            'Compile and review execution data, deviations, and final validation reports to ensure audit-ready traceability.',
        },
      ],
    },
    components: [
      {
        title: 'Process Validation (IQ / OQ / PQ)',
        description:
          'Protocol and report development for molding, sealing, assembly, packaging, and other special manufacturing processes.',
      },
      {
        title: 'Cleaning Validation',
        description:
          'Support for cleaning process validation protocols, residue/bioburden acceptance rationales, and laboratory coordination.',
      },
      {
        title: 'Sterilization Validation Support',
        description:
          'Documentation and technical coordination for EO, gamma/e-beam irradiation, or steam sterilization validation frameworks.',
      },
      {
        title: 'Software Validation (CSV)',
        description:
          'Risk-based validation of QMS software, ERP/MES tools, and automated test systems per ISO 13485 and IEC 62304 / ISO/TR 80002-2.',
      },
      {
        title: 'Cleanroom & Environmental Qualification',
        description:
          'Support for controlled environment qualification documentation and ongoing monitoring protocols.',
      },
      {
        title: 'Test Method Validation (TMV)',
        description:
          'Establishing repeatability, reproducibility, and accuracy evidence for critical inspection and test methods.',
      },
    ],
    standards: [
      { code: 'ISO 13485 Clause 7.5.6', name: 'Validation of Processes', scope: 'Process & software validation requirements' },
      { code: 'ISO 11135 / 11137', name: 'Sterilization Standards', scope: 'EO and radiation sterilization validation frameworks' },
      { code: 'ISO 11607', name: 'Packaging for Terminally Sterilized Devices', scope: 'Packaging & sealing process validation' },
      { code: 'ISO/TR 80002-2', name: 'Validation of Software for QMS', scope: 'Risk-based software validation guidance' },
    ],
    faqs: [
      {
        question: 'Does RelyReg perform physical laboratory testing?',
        answer:
          'RelyReg provides validation consulting, protocol authoring, risk assessment, and technical report review. Physical microbiological or analytical testing is conducted by accredited external laboratories, with whom we can help coordinate documentation.',
      },
      {
        question: 'When is process validation required under ISO 13485?',
        answer:
          'Process validation is required whenever the resulting output cannot be or is not verified by subsequent monitoring or measurement, and as a consequence deficiencies become apparent only after the product is in use.',
      },
      {
        question: 'What is included in a typical IQ/OQ/PQ engagement?',
        answer:
          'We help define the Validation Master Plan, author IQ/OQ/PQ protocols with clear acceptance criteria, guide deviation documentation during execution, and review final summary reports.',
      },
    ],
    relatedSlugs: ['quality-management-systems', 'audit-compliance', 'regulatory-affairs'],
    seo: {
      title: 'Medical Device Validation Services | RelyReg',
      description:
        'Process validation (IQ/OQ/PQ), cleaning validation, sterilization validation support, and QMS software validation consulting for medical device manufacturers.',
    },
  },
  {
    id: 'audit-compliance',
    slug: 'audit-compliance',
    title: 'Audit & Compliance',
    shortTitle: 'Audit & Compliance',
    tagline: 'Objective gap assessments, internal audits, and CAPA remediation support.',
    shortDescription:
      'Helping medical device manufacturers prepare for regulatory inspections, certification audits and internal quality reviews.',
    highlights: [
      'Internal Quality Audits',
      'Supplier Audits',
      'Regulatory Gap Assessments',
      'Audit Readiness & Mock Audits',
      'CAPA & Nonconformity Support',
    ],
    topics: [
      'Internal Audits',
      'Supplier Audits',
      'Gap Assessments',
      'Audit Readiness',
      'CAPA Support',
      'Compliance Remediation',
    ],
    iconName: 'ClipboardCheck',
    heroSubtitle:
      'Independent internal audits, supplier evaluations, and structured remediation to keep your quality system and technical files audit-ready.',
    introduction:
      'Whether preparing for an initial ISO 13485 certification audit, a CDSCO inspection, or an unannounced notified body review, objective internal auditing is essential. RelyReg conducts thorough, constructive audits and helps teams resolve findings through disciplined root-cause analysis and CAPA.',
    challenge: {
      heading: 'Identifying Compliance Gaps Before External Auditors Do',
      description:
        'Internal teams are often too close to daily operations to spot systemic documentation drifts, overdue CAPAs, or supplier control weaknesses.',
      points: [
        'Maintaining impartial internal audits when internal QA resources are limited.',
        'Evaluating critical suppliers and contract manufacturers against medical device quality expectations.',
        'Responding to audit nonconformities with thorough root-cause analysis rather than superficial fixes.',
        'Preparing operational staff for auditor interviews and document retrieval.',
      ],
    },
    howRelyRegSupports: {
      heading: 'How RelyReg Supports Audit Readiness',
      description:
        'We act as an objective technical partner—identifying gaps clearly and helping you close them systematically.',
      pillars: [
        {
          title: 'Impartial Internal & Mock Audits',
          detail:
            'Conduct clause-by-clause QMS and technical documentation audits modeled on real certification and regulatory inspections.',
        },
        {
          title: 'Root-Cause & CAPA Support',
          detail:
            'Guide teams through structured root-cause investigation, corrective action planning, and effectiveness verification.',
        },
        {
          title: 'Supplier Quality Assessments',
          detail:
            'Evaluate critical suppliers’ quality controls, traceability, and documentation to strengthen your purchasing controls.',
        },
      ],
    },
    components: [
      {
        title: 'Internal QMS Audits',
        description:
          'Scheduled or pre-certification internal audits against ISO 13485:2016 and applicable regulatory requirements.',
      },
      {
        title: 'Gap Assessments',
        description:
          'Baseline evaluations of existing quality systems or technical files against target standards such as EU MDR, IVDR, or CDSCO rules.',
      },
      {
        title: 'Supplier Audits',
        description:
          'On-site or remote supplier quality audits and risk-based supplier qualification documentation.',
      },
      {
        title: 'Audit Readiness & Mock Inspections',
        description:
          'Simulating external audit workflows, preparing back-room/front-room logistics, and coaching subject-matter experts.',
      },
      {
        title: 'CAPA & Nonconformity Remediation',
        description:
          'Structured support for addressing major or minor nonconformities with verifiable evidence of closure.',
      },
      {
        title: 'Technical File Compliance Reviews',
        description:
          'Detailed cross-checking of risk files, labeling, IFUs, and test reports for consistency.',
      },
    ],
    standards: [
      { code: 'ISO 19011:2018', name: 'Guidelines for Auditing Management Systems', scope: 'Audit planning, execution, and reporting' },
      { code: 'ISO 13485:2016', name: 'Medical Devices – QMS', scope: 'Internal audit, CAPA, and supplier control clauses' },
      { code: 'MDSAP Audit Model', name: 'MDSAP Process Approach', scope: 'Structured audit sequence across QMS processes' },
    ],
    faqs: [
      {
        question: 'Can RelyReg act as our independent internal auditor?',
        answer:
          'Yes. ISO 13485 requires that internal auditors do not audit their own work. Engaging RelyReg provides an objective, qualified external perspective for your internal audit program.',
      },
      {
        question: 'Do you help respond to audit findings from a Notified Body or regulator?',
        answer:
          'Yes. We support manufacturers in analyzing findings, drafting root-cause investigations, defining corrective action plans, and compiling objective closure evidence.',
      },
    ],
    relatedSlugs: ['quality-management-systems', 'ongoing-qms-support', 'validation-services'],
    seo: {
      title: 'Medical Device Audit & Compliance Consulting | RelyReg',
      description:
        'Internal quality audits, supplier audits, regulatory gap assessments, mock inspections, and CAPA remediation support for medical device manufacturers.',
    },
  },
  {
    id: 'ongoing-qms-support',
    slug: 'ongoing-qms-support',
    title: 'Ongoing QMS Support',
    shortTitle: 'Ongoing QMS Support',
    tagline: 'Continuous quality stewardship, regulatory monitoring, and QMS maintenance.',
    shortDescription:
      'Providing continuing quality and regulatory support to help manufacturers maintain their quality systems and respond to evolving requirements.',
    highlights: [
      'QMS Maintenance & Reviews',
      'SOP & Documentation Updates',
      'Regulatory Change Monitoring',
      'CAPA & Change Control Support',
      'Continuous Improvement',
    ],
    topics: [
      'QMS Maintenance',
      'Documentation Updates',
      'Quality Reviews',
      'Regulatory Updates',
      'Continuous Improvement',
    ],
    iconName: 'RefreshCw',
    heroSubtitle:
      'Dedicated, ongoing regulatory and quality partnership to keep your QMS active, compliant, and responsive to change.',
    introduction:
      'Achieving certification or initial market clearance is only the beginning. Maintaining compliance requires consistent change control, periodic management reviews, post-market surveillance updates, and adaptation to evolving standards. RelyReg provides structured ongoing support for lean quality teams.',
    challenge: {
      heading: 'Preventing Compliance Drift After Initial Certification',
      description:
        'Without dedicated bandwidth, QMS records fall behind, engineering changes bypass formal impact assessments, and new regulatory updates go unaddressed until the next surveillance audit.',
      points: [
        'Keeping SOPs, risk files, and technical documentation synchronized with product and supplier changes.',
        'Managing recurring quality obligations such as management reviews, internal audits, and supplier re-evaluations.',
        'Monitoring evolving regulatory guidance across India, Europe, and the US.',
        'Supporting growing MedTech startups before they hire a full-time internal QA/RA department.',
      ],
    },
    howRelyRegSupports: {
      heading: 'How RelyReg Supports Ongoing Compliance',
      description:
        'We serve as an extension of your quality and regulatory function on a structured, predictable cadence.',
      pillars: [
        {
          title: 'Scheduled QMS Maintenance',
          detail:
            'Regular quality reviews, document control support, and tracking of open CAPAs, deviations, and training records.',
        },
        {
          title: 'Change Control & Impact Assessments',
          detail:
            'Evaluate design, material, supplier, or labeling changes for regulatory and QMS impact before implementation.',
        },
        {
          title: 'Regulatory Intelligence & Updates',
          detail:
            'Monitor relevant standards and regulatory updates so your documentation evolves proactively.',
        },
      ],
    },
    components: [
      {
        title: 'QMS Maintenance & Health Checks',
        description:
          'Periodic reviews of quality records, KPIs, and operational adherence to prevent audit surprises.',
      },
      {
        title: 'Documentation & Technical File Updates',
        description:
          'Updating SOPs, risk management files, and technical documentation following product or process changes.',
      },
      {
        title: 'Management Review Facilitation',
        description:
          'Preparing structured management review inputs, quality objective tracking, and action-item follow-up.',
      },
      {
        title: 'Regulatory Change Monitoring',
        description:
          'Tracking updates to ISO standards, CDSCO notices, and EU/US guidance relevant to your product portfolio.',
      },
      {
        title: 'Continuous Improvement Initiatives',
        description:
          'Refining quality workflows to reduce administrative friction while strengthening compliance traceability.',
      },
    ],
    standards: [
      { code: 'ISO 13485:2016', name: 'Surveillance & Maintenance', scope: 'Ongoing QMS effectiveness & continual improvement' },
      { code: 'ISO 14971:2019', name: 'Production & Post-Production', scope: 'Ongoing risk file updates from field data' },
      { code: 'EU MDR / IVDR', name: 'Post-Market Surveillance', scope: 'Periodic safety updates & vigilance alignment' },
    ],
    faqs: [
      {
        question: 'Is Ongoing QMS Support suitable for early-stage MedTech startups?',
        answer:
          'Yes. Many startups and lean manufacturers use ongoing consulting support to maintain QMS discipline and regulatory readiness while scaling their internal teams.',
      },
      {
        question: 'Can we combine Ongoing QMS Support with annual internal audits?',
        answer:
          'Yes. Ongoing support engagements often include scheduled internal audits, management review preparation, and change-control reviews.',
      },
    ],
    relatedSlugs: ['quality-management-systems', 'audit-compliance', 'regulatory-affairs'],
    seo: {
      title: 'Ongoing QMS Support & Maintenance | RelyReg',
      description:
        'Continuous QMS maintenance, documentation updates, regulatory monitoring, and quality review support for medical device and IVD manufacturers.',
    },
  },
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return services.find((s) => s.slug === slug);
}
