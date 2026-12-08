export interface RegulatoryFrameworkItem {
  id: string;
  region: string;
  code: string;
  fullName: string;
  description: string;
  focusAreas: string[];
}

export const regulatoryFrameworks: RegulatoryFrameworkItem[] = [
  {
    id: 'cdsco',
    region: 'India',
    code: 'CDSCO',
    fullName: 'Central Drugs Standard Control Organisation',
    description:
      'Support for India’s Medical Devices Rules, 2017—including risk classification, manufacturing and import licensing pathways, Device Master Files, and Sugam submission readiness.',
    focusAreas: ['Medical Devices Rules, 2017', 'MD-5 / MD-9 / MD-14 / MD-15', 'Device Master File'],
  },
  {
    id: 'eu-mdr',
    region: 'Europe',
    code: 'EU MDR',
    fullName: 'Medical Device Regulation (EU) 2017/745',
    description:
      'Technical documentation structuring, GSPR checklists, clinical evaluation alignment, and post-market surveillance documentation for CE marking readiness.',
    focusAreas: ['Annex II & III Technical Files', 'GSPR Compliance', 'PMS & PSUR'],
  },
  {
    id: 'eu-ivdr',
    region: 'Europe',
    code: 'EU IVDR',
    fullName: 'In Vitro Diagnostic Medical Devices Regulation (EU) 2017/746',
    description:
      'Guidance on IVD risk classification, analytical and clinical performance evaluation documentation, and technical file readiness for diagnostic manufacturers.',
    focusAreas: ['IVD Classification', 'Performance Evaluation', 'Technical Documentation'],
  },
  {
    id: 'us-fda',
    region: 'United States',
    code: 'US FDA',
    fullName: 'Food and Drug Administration (CDRH)',
    description:
      'Support for US regulatory pathway mapping, predicate device comparisons, 510(k) submission organization, and quality system alignment.',
    focusAreas: ['510(k) Preparation', 'Pre-Submission (Q-Sub)', '21 CFR Part 820 / QMSR'],
  },
  {
    id: 'iso-13485',
    region: 'International',
    code: 'ISO 13485',
    fullName: 'Medical Devices – Quality Management Systems',
    description:
      'Establishing, documenting, and maintaining a compliant Quality Management System across design, manufacturing, supplier control, and post-market processes.',
    focusAreas: ['QMS Architecture', 'SOPs & Records', 'Internal Audit Readiness'],
  },
  {
    id: 'mdsap',
    region: 'International',
    code: 'MDSAP',
    fullName: 'Medical Device Single Audit Program',
    description:
      'Aligning quality management documentation and process controls with multi-jurisdiction audit expectations across participating regulatory authorities.',
    focusAreas: ['Process-Based QMS', 'Country-Specific Requirements', 'Audit Readiness'],
  },
  {
    id: 'iso-14971',
    region: 'International',
    code: 'ISO 14971',
    fullName: 'Application of Risk Management to Medical Devices',
    description:
      'Embedding structured hazard identification, risk estimation, control verification, and residual risk evaluation throughout the device lifecycle.',
    focusAreas: ['Risk Management Plan', 'Hazard & FMEA Analysis', 'Risk-Benefit Review'],
  },
];
