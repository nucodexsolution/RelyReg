import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';

const DATA_DIR = path.resolve(process.cwd(), 'server', 'data');
const DB_FILE = path.join(DATA_DIR, 'cms-db.json');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function uid() {
  return crypto.randomUUID();
}

function now() {
  return new Date().toISOString();
}

function createInitialData() {
  const adminEmail = (process.env.ADMIN_EMAIL || 'lavanya2026@relyreg.com').trim().toLowerCase();
  const adminPass = process.env.ADMIN_PASSWORD || 'L@v@nya#2026!';
  const passwordHash = bcrypt.hashSync(adminPass, 10);

  const roles = [
    {
      id: 'role-super-admin',
      name: 'super_admin',
      label: 'Super Admin',
      description: 'Full system access including users, roles, settings, content, and enquiries.',
      permissions: [
        'dashboard.view', 'pages.manage', 'services.manage', 'industries.manage',
        'frameworks.manage', 'articles.manage', 'media.manage', 'enquiries.manage',
        'seo.manage', 'settings.manage', 'users.manage',
      ],
    },
    {
      id: 'role-content-manager',
      name: 'content_manager',
      label: 'Content Manager',
      description: 'Manage website pages, services, industries, frameworks, articles, media, and SEO.',
      permissions: [
        'dashboard.view', 'pages.manage', 'services.manage', 'industries.manage',
        'frameworks.manage', 'articles.manage', 'media.manage', 'seo.manage',
      ],
    },
    {
      id: 'role-editor',
      name: 'editor',
      label: 'Editor',
      description: 'Create and edit assigned content and save drafts.',
      permissions: ['dashboard.view', 'pages.manage', 'articles.manage', 'media.manage'],
    },
    {
      id: 'role-enquiry-manager',
      name: 'enquiry_manager',
      label: 'Enquiry Manager',
      description: 'View, assign, update, and manage consultation enquiries and lead statuses.',
      permissions: ['dashboard.view', 'enquiries.manage'],
    },
  ];

  const users = [
    {
      id: uid(),
      full_name: 'RelyReg Super Admin',
      email: adminEmail,
      password_hash: passwordHash,
      role_id: 'role-super-admin',
      is_active: true,
      last_login_at: null,
      created_at: now(),
      updated_at: now(),
    },
  ];

  const website_settings = {
    id: 'default-settings',
    company_name: 'RelyReg',
    website_name: 'RelyReg | Medical Device Regulatory & Quality Consulting',
    logo_url: '/Logo.png',
    favicon_url: '/Logo.png',
    company_description: 'Your Trusted Partner in Medical Device Regulatory & Quality Excellence.',
    official_email: 'contact@relyreg.com',
    phone_number: '+91 96018 93213',
    address: 'Ahmedabad, Gujarat, India',
    business_hours: 'Monday – Saturday, 9:00 AM – 7:00 PM IST',
    copyright_text: '© 2026 RelyReg. All rights reserved.',
    header_cta_text: 'Book a Consultation',
    header_cta_url: '/consultation',
    footer_description:
      'Your trusted partner in medical device and IVD regulatory affairs, quality management systems, validation, and ongoing compliance excellence.',
    social_linkedin: 'https://www.linkedin.com/company/relyreg',
    updated_at: now(),
  };

  const services = [
    {
      id: uid(),
      name: 'Regulatory Affairs',
      slug: 'regulatory-affairs',
      tagline: 'Strategic pathways, technical documentation, and global submission readiness.',
      short_description:
        'Strategic regulatory support to help medical device and IVD manufacturers understand regulatory pathways, prepare documentation and navigate applicable approval requirements.',
      full_description:
        'Bringing a medical device or in vitro diagnostic (IVD) to market requires aligning product design, clinical or performance evidence, and technical documentation with jurisdiction-specific regulatory frameworks.',
      icon_name: 'FileCheck2',
      highlights: [
        'CDSCO Regulatory Support',
        'EU MDR & EU IVDR Compliance',
        'US FDA Regulatory Pathways',
        'Technical Documentation & Dossiers',
        'Regulatory Strategy & Classification',
      ],
      seo_title: 'Regulatory Affairs Consulting | RelyReg',
      seo_description: 'Medical device and IVD regulatory affairs consulting for CDSCO, EU MDR, EU IVDR, and US FDA pathways.',
      status: 'published',
      display_order: 1,
      deleted_at: null,
      updated_at: now(),
    },
    {
      id: uid(),
      name: 'Quality Management Systems',
      slug: 'quality-management-systems',
      tagline: 'Practical, audit-ready QMS architecture aligned with ISO 13485 and MDSAP.',
      short_description:
        'Supporting manufacturers in establishing, implementing and maintaining effective quality management systems aligned with applicable medical device standards.',
      full_description:
        'An effective Quality Management System (QMS) is the backbone of medical device safety, traceability, and regulatory compliance.',
      icon_name: 'ShieldCheck',
      highlights: [
        'ISO 13485:2016 Implementation',
        'QMS Documentation & SOPs',
        'MDSAP Readiness',
        'Risk Management (ISO 14971)',
        'Quality System Improvement',
      ],
      seo_title: 'Quality Management Systems (ISO 13485) Consulting | RelyReg',
      seo_description: 'ISO 13485:2016 implementation, QMS documentation, SOP development, and MDSAP readiness consulting.',
      status: 'published',
      display_order: 2,
      deleted_at: null,
      updated_at: now(),
    },
    {
      id: uid(),
      name: 'Validation Services',
      slug: 'validation-services',
      tagline: 'Documented objective evidence for processes, sterilization, cleaning, and software.',
      short_description:
        'Supporting validation activities to establish documented evidence that relevant processes and systems meet their intended requirements.',
      full_description:
        'Regulatory standards require manufacturers to validate processes whose outputs cannot be fully verified by subsequent inspection or testing.',
      icon_name: 'FlaskConical',
      highlights: [
        'Process Validation (IQ / OQ / PQ)',
        'Cleaning Validation',
        'Sterilization Validation',
        'Software Validation (CSV / QMS)',
        'Validation Protocols & Reports',
      ],
      seo_title: 'Medical Device Validation Services | RelyReg',
      seo_description: 'Process validation (IQ/OQ/PQ), cleaning validation, sterilization validation support, and QMS software validation.',
      status: 'published',
      display_order: 3,
      deleted_at: null,
      updated_at: now(),
    },
    {
      id: uid(),
      name: 'Audit & Compliance',
      slug: 'audit-compliance',
      tagline: 'Objective gap assessments, internal audits, and CAPA remediation support.',
      short_description:
        'Helping medical device manufacturers prepare for regulatory inspections, certification audits and internal quality reviews.',
      full_description:
        'Objective internal auditing and structured root-cause remediation keep your quality system and technical files audit-ready.',
      icon_name: 'ClipboardCheck',
      highlights: [
        'Internal Quality Audits',
        'Supplier Audits',
        'Regulatory Gap Assessments',
        'Audit Readiness & Mock Audits',
        'CAPA & Nonconformity Support',
      ],
      seo_title: 'Medical Device Audit & Compliance Consulting | RelyReg',
      seo_description: 'Internal quality audits, supplier audits, regulatory gap assessments, mock inspections, and CAPA remediation.',
      status: 'published',
      display_order: 4,
      deleted_at: null,
      updated_at: now(),
    },
    {
      id: uid(),
      name: 'Ongoing QMS Support',
      slug: 'ongoing-qms-support',
      tagline: 'Continuous quality stewardship, regulatory monitoring, and QMS maintenance.',
      short_description:
        'Providing continuing quality and regulatory support to help manufacturers maintain their quality systems and respond to evolving requirements.',
      full_description:
        'Maintaining compliance requires consistent change control, periodic management reviews, post-market surveillance updates, and adaptation to evolving standards.',
      icon_name: 'RefreshCw',
      highlights: [
        'QMS Maintenance & Reviews',
        'SOP & Documentation Updates',
        'Regulatory Change Monitoring',
        'CAPA & Change Control Support',
        'Continuous Improvement',
      ],
      seo_title: 'Ongoing QMS Support & Maintenance | RelyReg',
      seo_description: 'Continuous QMS maintenance, documentation updates, regulatory monitoring, and quality review support.',
      status: 'published',
      display_order: 5,
      deleted_at: null,
      updated_at: now(),
    },
  ];

  const industries = [
    {
      id: uid(),
      name: 'Medical Devices',
      slug: 'medical-devices',
      description:
        'Comprehensive regulatory strategy, ISO 13485 quality systems, and technical documentation support for Class I/A through Class III/D active, non-active, and implantable medical devices.',
      image_url: '/images/validation-lab.jpg',
      image_alt: 'ISO-classified medical device cleanroom and precision equipment qualification',
      icon_name: 'Activity',
      challenges: [
        'Navigating risk-based device classification across CDSCO, EU MDR, and US FDA.',
        'Maintaining complete Design History Files (DHF) and Device Master Files (DMF).',
      ],
      solutions: [
        'End-to-end Technical Documentation and GSPR mapping',
        'ISO 13485:2016 QMS implementation and internal audit readiness',
      ],
      applicable_frameworks: ['CDSCO MDR 2017', 'EU MDR 2017/745', 'US FDA 510(k)', 'ISO 13485', 'ISO 14971'],
      status: 'published',
      display_order: 1,
      deleted_at: null,
      updated_at: now(),
    },
    {
      id: 'ind-ivd',
      name: 'In Vitro Diagnostics (IVD)',
      slug: 'ivd',
      description:
        'Specialized regulatory and quality consulting for diagnostic reagents, analyzers, point-of-care tests, and companion diagnostics navigating heightened global IVD scrutiny.',
      image_url: '/images/industry-ivd.jpg',
      image_alt: 'Automated in vitro diagnostic analyzer and microfluidic test cartridges in clinical laboratory',
      icon_name: 'Microscope',
      challenges: [
        'Transitioning to risk-based classification under EU IVDR.',
        'Structuring Analytical and Clinical Performance Evaluation documentation.',
      ],
      solutions: [
        'EU IVDR and CDSCO IVD classification assessments',
        'Performance Evaluation Plan (PEP) and Report (PER) structuring',
      ],
      applicable_frameworks: ['EU IVDR 2017/746', 'CDSCO MDR 2017', 'ISO 13485', 'ISO 14971'],
      status: 'published',
      display_order: 2,
      deleted_at: null,
      updated_at: now(),
    },
    {
      id: 'ind-startups',
      name: 'Medical Technology Startups',
      slug: 'medtech-startups',
      description:
        'Right-sized regulatory roadmaps and lean quality management systems designed to help emerging MedTech innovators move from prototype to market readiness without unnecessary overhead.',
      image_url: '/images/about-qms.jpg',
      image_alt: 'MedTech regulatory specialists reviewing CAD schematics and technical documentation',
      icon_name: 'Rocket',
      challenges: [
        'Understanding regulatory requirements early enough to avoid costly redesigns.',
        'Building a compliant QMS with a lean engineering team.',
      ],
      solutions: [
        'Early-stage regulatory pathway & classification roadmapping',
        'Lean, scalable ISO 13485 QMS implementation',
      ],
      applicable_frameworks: ['ISO 13485', 'ISO 14971', 'CDSCO', 'US FDA Pre-Sub', 'EU MDR'],
      status: 'published',
      display_order: 3,
      deleted_at: null,
      updated_at: now(),
    },
    {
      id: 'ind-healthtech',
      name: 'Healthcare Technology Manufacturers',
      slug: 'healthcare-tech',
      description:
        'Quality and regulatory guidance for connected medical systems, Software as a Medical Device (SaMD), OEMs, and digital health hardware-software platforms.',
      image_url: '/images/hero-medtech.jpg',
      image_alt: 'Quality engineer inspecting connected healthcare hardware in testing laboratory',
      icon_name: 'Cpu',
      challenges: [
        'Determining when healthcare software qualifies as a regulated medical device (SaMD).',
        'Aligning agile software lifecycles with IEC 62304 and ISO 13485.',
      ],
      solutions: [
        'SaMD regulatory qualification and classification assessments',
        'Software lifecycle & Computer Software Validation (CSV) documentation',
      ],
      applicable_frameworks: ['IEC 62304', 'ISO 13485', 'ISO 14971', 'EU MDR', 'US FDA'],
      status: 'published',
      display_order: 4,
      deleted_at: null,
      updated_at: now(),
    },
  ];

  const regulatory_frameworks = [
    { id: uid(), code: 'CDSCO', name: 'Central Drugs Standard Control Organisation', region: 'India', description: 'Support for India’s Medical Devices Rules, 2017—including risk classification, manufacturing and import licensing pathways, Device Master Files, and Sugam submission readiness.', focus_areas: ['Medical Devices Rules, 2017', 'MD-5 / MD-9 / MD-14 / MD-15', 'Device Master File'], status: 'published', display_order: 1, deleted_at: null, updated_at: now() },
    { id: uid(), code: 'EU MDR', name: 'Medical Device Regulation (EU) 2017/745', region: 'Europe', description: 'Technical documentation structuring, GSPR checklists, clinical evaluation alignment, and post-market surveillance documentation for CE marking readiness.', focus_areas: ['Annex II & III Technical Files', 'GSPR Compliance', 'PMS & PSUR'], status: 'published', display_order: 2, deleted_at: null, updated_at: now() },
    { id: uid(), code: 'EU IVDR', name: 'In Vitro Diagnostic Medical Devices Regulation (EU) 2017/746', region: 'Europe', description: 'Guidance on IVD risk classification, analytical and clinical performance evaluation documentation, and technical file readiness for diagnostic manufacturers.', focus_areas: ['IVD Classification', 'Performance Evaluation', 'Technical Documentation'], status: 'published', display_order: 3, deleted_at: null, updated_at: now() },
    { id: uid(), code: 'US FDA', name: 'Food and Drug Administration (CDRH)', region: 'United States', description: 'Support for US regulatory pathway mapping, predicate device comparisons, 510(k) submission organization, and quality system alignment.', focus_areas: ['510(k) Preparation', 'Pre-Submission (Q-Sub)', '21 CFR Part 820 / QMSR'], status: 'published', display_order: 4, deleted_at: null, updated_at: now() },
    { id: uid(), code: 'ISO 13485', name: 'Medical Devices – Quality Management Systems', region: 'International', description: 'Establishing, documenting, and maintaining a compliant Quality Management System across design, manufacturing, supplier control, and post-market processes.', focus_areas: ['QMS Architecture', 'SOPs & Records', 'Internal Audit Readiness'], status: 'published', display_order: 5, deleted_at: null, updated_at: now() },
    { id: uid(), code: 'MDSAP', name: 'Medical Device Single Audit Program', region: 'International', description: 'Aligning quality management documentation and process controls with multi-jurisdiction audit expectations across participating regulatory authorities.', focus_areas: ['Process-Based QMS', 'Country-Specific Requirements', 'Audit Readiness'], status: 'published', display_order: 6, deleted_at: null, updated_at: now() },
    { id: uid(), code: 'ISO 14971', name: 'Application of Risk Management to Medical Devices', region: 'International', description: 'Embedding structured hazard identification, risk estimation, control verification, and residual risk evaluation throughout the device lifecycle.', focus_areas: ['Risk Management Plan', 'Hazard & FMEA Analysis', 'Risk-Benefit Review'], status: 'published', display_order: 7, deleted_at: null, updated_at: now() },
  ];

  const article_categories = [
    { id: uid(), name: 'Regulatory Affairs', slug: 'regulatory-affairs' },
    { id: uid(), name: 'ISO Standards', slug: 'iso-standards' },
    { id: uid(), name: 'Quality Management', slug: 'quality-management' },
    { id: uid(), name: 'Validation', slug: 'validation' },
    { id: uid(), name: 'Audit & Compliance', slug: 'audit-compliance' },
    { id: uid(), name: 'Medical Devices', slug: 'medical-devices' },
    { id: uid(), name: 'IVD', slug: 'ivd' },
  ];

  const article_tags = [
    { id: uid(), name: 'ISO 13485', slug: 'iso-13485' },
    { id: uid(), name: 'CDSCO', slug: 'cdsco' },
    { id: uid(), name: 'EU MDR', slug: 'eu-mdr' },
    { id: uid(), name: 'EU IVDR', slug: 'eu-ivdr' },
  ];

  const pages = [
    { id: uid(), title: 'Home', slug: 'home', status: 'published', seo_title: 'RelyReg | Medical Device Regulatory & Quality Consulting', seo_description: 'RelyReg helps medical device and IVD manufacturers navigate CDSCO, EU MDR, EU IVDR, US FDA, ISO 13485, validation, and compliance.', sections: [], deleted_at: null, updated_at: now() },
    { id: uid(), title: 'About RelyReg', slug: 'about', status: 'published', seo_title: 'About RelyReg | Medical Device Regulatory & Quality Consulting', seo_description: 'Learn about RelyReg’s mission, consulting philosophy, and structured approach.', sections: [], deleted_at: null, updated_at: now() },
    { id: uid(), title: 'Services', slug: 'services', status: 'published', seo_title: 'Regulatory & Quality Consulting Services | RelyReg', seo_description: 'Explore RelyReg’s five core consulting areas.', sections: [], deleted_at: null, updated_at: now() },
    { id: uid(), title: 'Industries', slug: 'industries', status: 'published', seo_title: 'Industries We Support | RelyReg', seo_description: 'Regulatory affairs and quality management consulting tailored for MedTech.', sections: [], deleted_at: null, updated_at: now() },
    { id: uid(), title: 'Blogs', slug: 'blogs', status: 'published', seo_title: 'Regulatory Blogs & Insights | RelyReg', seo_description: 'Technical blog posts on medical device regulations and quality systems.', sections: [], deleted_at: null, updated_at: now() },
    { id: uid(), title: 'Contact Us', slug: 'contact', status: 'published', seo_title: 'Contact Us | RelyReg', seo_description: 'Get in touch with RelyReg for medical device regulatory consulting.', sections: [], deleted_at: null, updated_at: now() },
  ];

  return {
    roles,
    users,
    website_settings,
    pages,
    services,
    industries,
    regulatory_frameworks,
    article_categories,
    article_tags,
    articles: [],
    media_assets: [],
    enquiries: [],
    enquiry_notes: [],
    enquiry_activities: [],
    activity_logs: [],
  };
}

export function readDb() {
  ensureDir(DATA_DIR);
  if (!fs.existsSync(DB_FILE)) {
    const initial = createInitialData();
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
}

export function writeDb(data) {
  ensureDir(DATA_DIR);
  const tmp = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmp, DB_FILE);
}
