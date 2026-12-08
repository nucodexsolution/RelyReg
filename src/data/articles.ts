export type ArticleCategory =
  | 'Regulatory Affairs'
  | 'ISO Standards'
  | 'Quality Management'
  | 'Validation'
  | 'Audit & Compliance'
  | 'Medical Devices'
  | 'IVD';

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: ArticleCategory;
  excerpt: string;
  readingTime: string;
  publishedDate: string;
  author: {
    name: string;
    role: string;
  };
  isDraft: boolean;
  featured?: boolean;
  contentHtml?: string;
  featuredImage?: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  relatedSlugs: string[];
}

export const articleCategories: ArticleCategory[] = [
  'Regulatory Affairs',
  'ISO Standards',
  'Quality Management',
  'Validation',
  'Audit & Compliance',
  'Medical Devices',
  'IVD',
];

export const articles: Article[] = [
  {
    id: '1',
    slug: 'understanding-iso-13485-requirements-medical-device-manufacturers',
    title: 'Understanding ISO 13485 Requirements for Medical Device Manufacturers',
    category: 'ISO Standards',
    excerpt:
      'An overview of how ISO 13485:2016 structures quality management requirements, documentation controls, and risk-based thinking for medical device organizations.',
    readingTime: '6 min read',
    publishedDate: 'Draft Technical Note',
    author: {
      name: '[Author Name Placeholder]',
      role: 'Quality Management Consultant, RelyReg',
    },
    isDraft: true,
    featured: true,
    keyTakeaways: [
      'ISO 13485:2016 focuses on consistent ability to provide medical devices meeting customer and applicable regulatory requirements.',
      'Risk-based approaches apply across QMS processes, including supplier control, software validation, and change management.',
      'Clear, practical documentation—rather than excessive paperwork—supports both operational efficiency and audit readiness.',
    ],
    sections: [
      {
        heading: 'Why ISO 13485 Matters Across Global Markets',
        paragraphs: [
          'ISO 13485:2016 is the internationally recognized standard for Quality Management Systems (QMS) in the medical device sector. While certification is conducted by accredited third-party bodies, establishing a QMS aligned with ISO 13485 is a foundational expectation across India (CDSCO), Europe (EU MDR/IVDR), and MDSAP jurisdictions.',
          'Unlike general quality standards, ISO 13485 places specific emphasis on regulatory compliance, product safety, traceability, and risk management throughout the product lifecycle.',
        ],
      },
      {
        heading: 'Core Structural Pillars of the Standard',
        paragraphs: [
          'Key operational clauses include Management Responsibility (Clause 5), Resource Management (Clause 6), Product Realization (Clause 7), and Measurement, Analysis, and Improvement (Clause 8). Together, these clauses require manufacturers to control design inputs and outputs, qualify suppliers, validate special processes, and maintain effective CAPA workflows.',
          'Manufacturers should pay particular attention to Clause 4.1.6 (validation of QMS software) and Clause 7.3 (design and development), as these are frequent focus areas during regulatory and certification audits.',
        ],
      },
      {
        heading: 'Practical Approach to Implementation',
        paragraphs: [
          'Successful implementation starts with an honest gap assessment against existing workflows. Rather than adopting generic templates wholesale, procedures should reflect how engineering, production, and quality teams actually operate while closing traceability and control gaps.',
        ],
      },
    ],
    relatedSlugs: [
      'iso-14971-risk-management-medical-device-development',
      'medical-device-internal-audit-practical-guide',
    ],
  },
  {
    id: '2',
    slug: 'eu-mdr-key-regulatory-considerations-medical-devices',
    title: 'EU MDR: Key Regulatory Considerations for Medical Devices',
    category: 'Regulatory Affairs',
    excerpt:
      'Key documentation, GSPR, and post-market surveillance considerations manufacturers should evaluate when preparing for European Union MDR compliance.',
    readingTime: '7 min read',
    publishedDate: 'Draft Technical Note',
    author: {
      name: '[Author Name Placeholder]',
      role: 'Regulatory Affairs Specialist, RelyReg',
    },
    isDraft: true,
    featured: true,
    keyTakeaways: [
      'Regulation (EU) 2017/745 expands technical documentation expectations under Annex II and Annex III.',
      'General Safety and Performance Requirements (GSPR) must be systematically mapped to objective evidence.',
      'Post-Market Surveillance (PMS) and clinical evaluation are continuous lifecycle obligations.',
    ],
    sections: [
      {
        heading: 'Shift from Directives to Regulation',
        paragraphs: [
          'The European Medical Device Regulation (EU MDR 2017/745) introduced stricter rules for device classification, clinical evidence, supply chain traceability (UDI/EUDAMED), and Notified Body oversight.',
          'Manufacturers targeting the European Economic Area must ensure their Technical Documentation clearly demonstrates conformity with every applicable General Safety and Performance Requirement (GSPR) in Annex I.',
        ],
      },
      {
        heading: 'Structuring Annex II and Annex III Documentation',
        paragraphs: [
          'Annex II covers device description, labeling/IFU, design and manufacturing information, GSPR checklist, benefit-risk analysis, and verification/validation data. Annex III governs Post-Market Surveillance (PMS) planning and reporting.',
          'Keeping these files well-organized, cross-referenced, and synchronized with the ISO 13485 QMS significantly reduces review friction.',
        ],
      },
    ],
    relatedSlugs: [
      'understanding-eu-ivdr-requirements-ivd-manufacturers',
      'understanding-iso-13485-requirements-medical-device-manufacturers',
    ],
  },
  {
    id: '3',
    slug: 'understanding-eu-ivdr-requirements-ivd-manufacturers',
    title: 'Understanding EU IVDR Requirements for IVD Manufacturers',
    category: 'IVD',
    excerpt:
      'How risk-based classification and performance evaluation requirements under EU IVDR 2017/746 impact in vitro diagnostic manufacturers.',
    readingTime: '6 min read',
    publishedDate: 'Draft Technical Note',
    author: {
      name: '[Author Name Placeholder]',
      role: 'IVD Regulatory Consultant, RelyReg',
    },
    isDraft: true,
    keyTakeaways: [
      'EU IVDR replaces list-based classification with a four-tier risk-based system (Classes A, B, C, and D).',
      'Most Class B, C, and D IVDs require Notified Body conformity assessment.',
      'Performance Evaluation requires scientific validity, analytical performance, and clinical performance evidence.',
    ],
    sections: [
      {
        heading: 'Risk-Based Classification Under Annex VIII',
        paragraphs: [
          'Under the In Vitro Diagnostic Regulation (EU) 2017/746, devices are classified from Class A (lowest risk) to Class D (highest individual and public health risk) based on intended purpose and Annex VIII rules.',
          'This shift means a much larger proportion of diagnostic manufacturers now require Notified Body involvement and formal QMS alignment.',
        ],
      },
      {
        heading: 'Performance Evaluation Documentation',
        paragraphs: [
          'Manufacturers must maintain a Performance Evaluation Plan (PEP) and Performance Evaluation Report (PER) demonstrating scientific validity, analytical performance, and clinical performance throughout the device lifecycle.',
        ],
      },
    ],
    relatedSlugs: [
      'eu-mdr-key-regulatory-considerations-medical-devices',
      'cdsco-medical-device-regulatory-requirements-india',
    ],
  },
  {
    id: '4',
    slug: 'iso-14971-risk-management-medical-device-development',
    title: 'ISO 14971: Risk Management in Medical Device Development',
    category: 'Medical Devices',
    excerpt:
      'Integrating hazard identification, risk evaluation, and risk control verification into design controls and post-production monitoring.',
    readingTime: '5 min read',
    publishedDate: 'Draft Technical Note',
    author: {
      name: '[Author Name Placeholder]',
      role: 'Quality & Risk Consultant, RelyReg',
    },
    isDraft: true,
    keyTakeaways: [
      'Risk management under ISO 14971 is a continuous lifecycle process, not a one-time design phase checklist.',
      'Risk control options follow a strict priority: inherently safe design, protective measures, and information for safety.',
      'Post-production feedback must feed back into the risk management file.',
    ],
    sections: [
      {
        heading: 'Lifecycle Integration',
        paragraphs: [
          'ISO 14971:2019 establishes a structured framework for identifying hazards, estimating and evaluating associated risks, controlling those risks, and monitoring control effectiveness.',
          'Rather than treating risk management as an isolated spreadsheet created right before submission, leading manufacturers integrate it directly into Design & Development, Supplier Quality, and Post-Market Surveillance.',
        ],
      },
    ],
    relatedSlugs: [
      'understanding-iso-13485-requirements-medical-device-manufacturers',
      'understanding-capa-medical-device-quality-systems',
    ],
  },
  {
    id: '5',
    slug: 'understanding-medical-device-sterilization-validation',
    title: 'Understanding Medical Device Sterilization Validation',
    category: 'Validation',
    excerpt:
      'Foundational principles of sterilization and packaging validation documentation for terminally sterilized medical devices.',
    readingTime: '6 min read',
    publishedDate: 'Draft Technical Note',
    author: {
      name: '[Author Name Placeholder]',
      role: 'Validation Specialist, RelyReg',
    },
    isDraft: true,
    keyTakeaways: [
      'Sterility cannot be verified by final product inspection alone—process validation is mandatory.',
      'Sterilization validation must be paired with sterile barrier packaging validation (ISO 11607).',
      'Ongoing routine monitoring and periodic requalification maintain validated state.',
    ],
    sections: [
      {
        heading: 'Why Sterilization Validation Is Critical',
        paragraphs: [
          'For sterile medical devices, establishing a validated Sterility Assurance Level (SAL) requires documented objective evidence across Installation, Operational, and Performance Qualification (IQ/OQ/PQ).',
          'Whether utilizing Ethylene Oxide (ISO 11135), radiation (ISO 11137), or moist heat, manufacturers must align product family definitions, bioburden controls, and laboratory testing protocols with their QMS.',
        ],
      },
    ],
    relatedSlugs: [
      'understanding-iso-13485-requirements-medical-device-manufacturers',
      'medical-device-internal-audit-practical-guide',
    ],
  },
  {
    id: '6',
    slug: 'cdsco-medical-device-regulatory-requirements-india',
    title: 'CDSCO Medical Device Regulatory Requirements in India',
    category: 'Regulatory Affairs',
    excerpt:
      'A structured overview of India’s Medical Devices Rules, 2017, risk classification (Class A–D), and key licensing pathways under CDSCO.',
    readingTime: '6 min read',
    publishedDate: 'Draft Technical Note',
    author: {
      name: '[Author Name Placeholder]',
      role: 'India Regulatory Lead, RelyReg',
    },
    isDraft: true,
    featured: true,
    keyTakeaways: [
      'Medical devices in India are regulated under the Medical Devices Rules, 2017 by CDSCO and State Licensing Authorities.',
      'Devices are classified into Class A, B, C, and D based on intended use and risk.',
      'Manufacturing and import pathways depend on device class and require aligned QMS and Device Master File documentation.',
    ],
    sections: [
      {
        heading: 'Regulatory Framework in India',
        paragraphs: [
          'Under the Medical Devices Rules, 2017, the Central Drugs Standard Control Organisation (CDSCO) oversees the regulation of medical devices and IVDs in India. Devices are grouped into four risk classes—Class A (low risk) through Class D (high risk).',
          'Depending on classification and whether the product is manufactured domestically or imported, manufacturers navigate distinct licensing pathways (such as MD-5, MD-9, or MD-14/MD-15) through the online Sugam portal.',
        ],
      },
      {
        heading: 'Documentation Readiness',
        paragraphs: [
          'Key submission elements typically include the Plant Master File, Device Master File, Essential Principles checklist, performance/testing data, and ISO 13485 QMS compliance evidence.',
        ],
      },
    ],
    relatedSlugs: [
      'understanding-iso-13485-requirements-medical-device-manufacturers',
      'eu-mdr-key-regulatory-considerations-medical-devices',
    ],
  },
  {
    id: '7',
    slug: 'medical-device-internal-audit-practical-guide',
    title: 'Medical Device Internal Audit: A Practical Guide',
    category: 'Audit & Compliance',
    excerpt:
      'How to plan, execute, and follow up on impartial internal quality audits that strengthen compliance ahead of external inspections.',
    readingTime: '5 min read',
    publishedDate: 'Draft Technical Note',
    author: {
      name: '[Author Name Placeholder]',
      role: 'Lead Auditor & Consultant, RelyReg',
    },
    isDraft: true,
    keyTakeaways: [
      'Internal audits verify both QMS conformity and effective implementation.',
      'Auditors must be independent of the activities they audit.',
      'Audit findings should link cleanly to CAPA and Management Review.',
    ],
    sections: [
      {
        heading: 'Moving Beyond Checkbox Auditing',
        paragraphs: [
          'An effective internal audit program does more than satisfy Clause 8.2.4 of ISO 13485. It tests whether procedures are understood, records are traceable, and risks are controlled before a Notified Body or regulatory inspector arrives.',
          'Using a process-based audit approach—tracing linkages between design, purchasing, production, and CAPA—uncovers systemic gaps early.',
        ],
      },
    ],
    relatedSlugs: [
      'understanding-capa-medical-device-quality-systems',
      'understanding-iso-13485-requirements-medical-device-manufacturers',
    ],
  },
  {
    id: '8',
    slug: 'understanding-capa-medical-device-quality-systems',
    title: 'Understanding CAPA in Medical Device Quality Systems',
    category: 'Quality Management',
    excerpt:
      'Building a disciplined Corrective and Preventive Action (CAPA) process focused on true root-cause analysis and effectiveness verification.',
    readingTime: '5 min read',
    publishedDate: 'Draft Technical Note',
    author: {
      name: '[Author Name Placeholder]',
      role: 'Quality Systems Specialist, RelyReg',
    },
    isDraft: true,
    keyTakeaways: [
      'CAPA addresses systemic issues rather than isolated, one-off corrections.',
      'Thorough root-cause investigation prevents recurring nonconformities.',
      'Effectiveness verification must confirm the action worked without introducing new risks.',
    ],
    sections: [
      {
        heading: 'Correction vs. Corrective Action',
        paragraphs: [
          'One of the most frequent audit observations involves confusing immediate containment or correction with systemic corrective action. A robust CAPA system investigates why a nonconformity occurred, implements targeted process or design changes, and verifies over time that the issue does not recur.',
        ],
      },
    ],
    relatedSlugs: [
      'medical-device-internal-audit-practical-guide',
      'iso-14971-risk-management-medical-device-development',
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
