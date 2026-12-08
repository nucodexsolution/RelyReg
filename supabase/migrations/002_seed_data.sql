-- RelyReg CMS Seed Data
-- Migration 002: Roles, Permissions, Default Settings, Services, Industries, Frameworks, Categories & Pages

-- 1. Roles
insert into public.roles (name, label, description) values
  ('super_admin', 'Super Admin', 'Full system access including users, roles, settings, content, and enquiries.'),
  ('content_manager', 'Content Manager', 'Manage website pages, services, industries, frameworks, articles, media, and SEO.'),
  ('editor', 'Editor', 'Create and edit assigned content and save drafts.'),
  ('enquiry_manager', 'Enquiry Manager', 'View, assign, update, and manage consultation enquiries and lead statuses.')
on conflict (name) do nothing;

-- 2. Permissions
insert into public.permissions (code, module, description) values
  ('dashboard.view', 'Dashboard', 'View analytics dashboard'),
  ('pages.manage', 'Pages', 'Create, edit, publish, and delete website pages'),
  ('services.manage', 'Services', 'Manage consulting services and deliverables'),
  ('industries.manage', 'Industries', 'Manage industry verticals'),
  ('frameworks.manage', 'Frameworks', 'Manage regulatory frameworks and standards'),
  ('articles.manage', 'Articles', 'Create, edit, and publish blog articles'),
  ('media.manage', 'Media', 'Upload and manage media assets'),
  ('enquiries.manage', 'Enquiries', 'View, assign, and update lead enquiries'),
  ('seo.manage', 'SEO', 'Manage page/service/article SEO metadata'),
  ('settings.manage', 'Settings', 'Update website settings and navigation'),
  ('users.manage', 'Users', 'Manage admin users, roles, and activity logs')
on conflict (code) do nothing;

-- 3. Role -> Permission mappings
insert into public.role_permissions (role_id, permission_id)
select r.id, p.id from public.roles r cross join public.permissions p
where r.name = 'super_admin'
on conflict do nothing;

insert into public.role_permissions (role_id, permission_id)
select r.id, p.id from public.roles r join public.permissions p on p.code in (
  'dashboard.view', 'pages.manage', 'services.manage', 'industries.manage', 'frameworks.manage', 'articles.manage', 'media.manage', 'seo.manage'
) where r.name = 'content_manager'
on conflict do nothing;

insert into public.role_permissions (role_id, permission_id)
select r.id, p.id from public.roles r join public.permissions p on p.code in (
  'dashboard.view', 'pages.manage', 'articles.manage', 'media.manage'
) where r.name = 'editor'
on conflict do nothing;

insert into public.role_permissions (role_id, permission_id)
select r.id, p.id from public.roles r join public.permissions p on p.code in (
  'dashboard.view', 'enquiries.manage'
) where r.name = 'enquiry_manager'
on conflict do nothing;

-- 4. Default Website Settings
insert into public.website_settings (
  company_name, website_name, logo_url, favicon_url, company_description,
  official_email, phone_number, address, business_hours, copyright_text,
  header_cta_text, header_cta_url, footer_description, social_linkedin,
  default_seo_title, default_seo_description, default_og_image
)
select
  'RelyReg',
  'RelyReg | Medical Device Regulatory & Quality Consulting',
  '/Logo.png',
  '/Logo.png',
  'Your Trusted Partner in Medical Device Regulatory & Quality Excellence.',
  'contact@relyreg.com',
  '+91 96018 93213',
  'Ahmedabad, Gujarat, India',
  'Monday – Saturday, 9:00 AM – 7:00 PM IST',
  '© 2026 RelyReg. All rights reserved.',
  'Book a Consultation',
  '/consultation',
  'Your trusted partner in medical device and IVD regulatory affairs, quality management systems, validation, and ongoing compliance excellence.',
  'https://www.linkedin.com/company/relyreg',
  'RelyReg | Medical Device Regulatory & Quality Consulting',
  'RelyReg is a medical device regulatory affairs and compliance consultancy providing CDSCO registration, ISO 13485 QMS, process validation IQ/OQ/PQ, and global market access services.',
  '/Logo.png'
where not exists (select 1 from public.website_settings);

-- 5. Default Navigation Items
insert into public.navigation_items (location, label, url, display_order, is_visible) values
  ('header', 'Home', '/', 1, true),
  ('header', 'About Us', '/about', 2, true),
  ('header', 'Services', '/services', 3, true),
  ('header', 'Industries', '/industries', 4, true),
  ('header', 'Blogs', '/blogs', 5, true),
  ('header', 'Contact', '/contact', 6, true)
on conflict do nothing;

-- 6. Service Categories & Initial 5 Services
insert into public.service_categories (name, slug, description, display_order) values
  ('Regulatory Strategy & Submissions', 'regulatory-strategy', 'Global market access and technical file preparation', 1),
  ('Quality & Validation', 'quality-validation', 'ISO 13485 QMS, process validation, and audit readiness', 2)
on conflict (slug) do nothing;

insert into public.services (
  name, slug, tagline, short_description, full_description, icon_name,
  highlights, deliverables, related_standards, related_service_slugs, faqs,
  seo_title, seo_description, status, display_order
) values
(
  'Regulatory Affairs',
  'regulatory-affairs',
  'Strategic pathways, technical documentation, and global submission readiness.',
  'Strategic regulatory support to help medical device and IVD manufacturers understand regulatory pathways, prepare documentation and navigate applicable approval requirements.',
  'Bringing a medical device or in vitro diagnostic (IVD) to market requires aligning product design, clinical or performance evidence, and technical documentation with jurisdiction-specific regulatory frameworks.',
  'FileCheck2',
  '["CDSCO Regulatory Support", "EU MDR & EU IVDR Compliance", "US FDA Regulatory Pathways", "Technical Documentation & Dossiers", "Regulatory Strategy & Classification"]'::jsonb,
  '[{"title": "CDSCO Regulatory Support", "description": "Guidance on Indian Medical Devices Rules, 2017 classification, Sugam portal dossier preparation, and licensing workflows."}, {"title": "EU MDR (2017/745) Compliance", "description": "Gap assessments, GSPR mapping, and Annex II/III technical documentation structuring."}, {"title": "EU IVDR (2017/746) Compliance", "description": "IVD classification review and performance evaluation documentation planning."}, {"title": "US FDA Regulatory Pathways", "description": "Product code identification, predicate comparisons, and 510(k) submission organization."}]'::jsonb,
  '[{"code": "MDR (EU) 2017/745", "name": "European Medical Device Regulation", "scope": "CE marking & technical documentation"}, {"code": "CDSCO MDR 2017", "name": "Medical Devices Rules, 2017 (India)", "scope": "Manufacturing & import licensing"}]'::jsonb,
  '["quality-management-systems", "audit-compliance", "validation-services"]'::jsonb,
  '[{"question": "Does RelyReg issue regulatory approvals or CE certificates?", "answer": "No. RelyReg is an independent regulatory consulting firm, not a government regulator or Notified Body."}]'::jsonb,
  'Regulatory Affairs Consulting | RelyReg',
  'Medical device and IVD regulatory affairs consulting for CDSCO, EU MDR, EU IVDR, and US FDA pathways.',
  'published', 1
),
(
  'Quality Management Systems',
  'quality-management-systems',
  'Practical, audit-ready QMS architecture aligned with ISO 13485 and MDSAP.',
  'Supporting manufacturers in establishing, implementing and maintaining effective quality management systems aligned with applicable medical device standards.',
  'An effective Quality Management System (QMS) is the backbone of medical device safety, traceability, and regulatory compliance.',
  'ShieldCheck',
  '["ISO 13485:2016 Implementation", "QMS Documentation & SOPs", "MDSAP Readiness", "Risk Management (ISO 14971)", "Quality System Improvement"]'::jsonb,
  '[{"title": "ISO 13485:2016 Implementation", "description": "End-to-end QMS setup covering Quality Manual, document control, design, production, CAPA, and management review."}, {"title": "MDSAP Readiness Support", "description": "Aligning QMS processes with Medical Device Single Audit Program expectations."}]'::jsonb,
  '[{"code": "ISO 13485:2016", "name": "Medical Devices – QMS", "scope": "Requirements for regulatory purposes"}, {"code": "ISO 14971:2019", "name": "Risk Management", "scope": "Product lifecycle risk management"}]'::jsonb,
  '["audit-compliance", "ongoing-qms-support", "regulatory-affairs"]'::jsonb,
  '[{"question": "Can RelyReg work with our existing eQMS or paper-based system?", "answer": "Yes. We structure QMS documentation to work cleanly within either electronic QMS platforms or controlled document repositories."}]'::jsonb,
  'Quality Management Systems (ISO 13485) Consulting | RelyReg',
  'ISO 13485:2016 implementation, QMS documentation, SOP development, and MDSAP readiness consulting.',
  'published', 2
),
(
  'Validation Services',
  'validation-services',
  'Documented objective evidence for processes, sterilization, cleaning, and software.',
  'Supporting validation activities to establish documented evidence that relevant processes and systems meet their intended requirements.',
  'Regulatory standards require manufacturers to validate processes whose outputs cannot be fully verified by subsequent inspection or testing.',
  'FlaskConical',
  '["Process Validation (IQ / OQ / PQ)", "Cleaning Validation", "Sterilization Validation", "Software Validation (CSV / QMS)", "Validation Protocols & Reports"]'::jsonb,
  '[{"title": "Process Validation (IQ / OQ / PQ)", "description": "Protocol and report development for molding, sealing, assembly, and packaging processes."}, {"title": "Sterilization Validation Support", "description": "Documentation and technical coordination for EO, radiation, or steam sterilization frameworks."}]'::jsonb,
  '[{"code": "ISO 13485 Clause 7.5.6", "name": "Validation of Processes", "scope": "Process & software validation"}, {"code": "ISO 11607", "name": "Sterile Packaging", "scope": "Packaging & sealing validation"}]'::jsonb,
  '["quality-management-systems", "audit-compliance", "regulatory-affairs"]'::jsonb,
  '[{"question": "Does RelyReg perform physical laboratory testing?", "answer": "RelyReg provides validation consulting, protocol authoring, and technical report review. Physical testing is conducted by accredited external laboratories."}]'::jsonb,
  'Medical Device Validation Services | RelyReg',
  'Process validation (IQ/OQ/PQ), cleaning validation, sterilization validation support, and QMS software validation.',
  'published', 3
),
(
  'Audit & Compliance',
  'audit-compliance',
  'Objective gap assessments, internal audits, and CAPA remediation support.',
  'Helping medical device manufacturers prepare for regulatory inspections, certification audits and internal quality reviews.',
  'Objective internal auditing and structured root-cause remediation keep your quality system and technical files audit-ready.',
  'ClipboardCheck',
  '["Internal Quality Audits", "Supplier Audits", "Regulatory Gap Assessments", "Audit Readiness & Mock Audits", "CAPA & Nonconformity Support"]'::jsonb,
  '[{"title": "Internal QMS Audits", "description": "Scheduled or pre-certification internal audits against ISO 13485:2016 and applicable regulatory requirements."}, {"title": "CAPA & Nonconformity Remediation", "description": "Structured support for addressing major or minor nonconformities with verifiable evidence of closure."}]'::jsonb,
  '[{"code": "ISO 19011:2018", "name": "Auditing Management Systems", "scope": "Audit planning and execution"}]'::jsonb,
  '["quality-management-systems", "ongoing-qms-support", "validation-services"]'::jsonb,
  '[{"question": "Can RelyReg act as our independent internal auditor?", "answer": "Yes. Engaging RelyReg provides an objective, qualified external perspective for your internal audit program."}]'::jsonb,
  'Medical Device Audit & Compliance Consulting | RelyReg',
  'Internal quality audits, supplier audits, regulatory gap assessments, mock inspections, and CAPA remediation.',
  'published', 4
),
(
  'Ongoing QMS Support',
  'ongoing-qms-support',
  'Continuous quality stewardship, regulatory monitoring, and QMS maintenance.',
  'Providing continuing quality and regulatory support to help manufacturers maintain their quality systems and respond to evolving requirements.',
  'Maintaining compliance requires consistent change control, periodic management reviews, post-market surveillance updates, and adaptation to evolving standards.',
  'RefreshCw',
  '["QMS Maintenance & Reviews", "SOP & Documentation Updates", "Regulatory Change Monitoring", "CAPA & Change Control Support", "Continuous Improvement"]'::jsonb,
  '[{"title": "QMS Maintenance & Health Checks", "description": "Periodic reviews of quality records, KPIs, and operational adherence."}, {"title": "Regulatory Change Monitoring", "description": "Tracking updates to ISO standards, CDSCO notices, and EU/US guidance."}]'::jsonb,
  '[{"code": "ISO 13485:2016", "name": "Surveillance & Maintenance", "scope": "Ongoing QMS effectiveness"}]'::jsonb,
  '["quality-management-systems", "audit-compliance", "regulatory-affairs"]'::jsonb,
  '[{"question": "Is Ongoing QMS Support suitable for early-stage MedTech startups?", "answer": "Yes. Startups use ongoing consulting support to maintain QMS discipline while scaling internal teams."}]'::jsonb,
  'Ongoing QMS Support & Maintenance | RelyReg',
  'Continuous QMS maintenance, documentation updates, regulatory monitoring, and quality review support.',
  'published', 5
)
on conflict (slug) do nothing;

-- 7. Industries
insert into public.industries (
  name, slug, description, image_url, image_alt, icon_name,
  challenges, solutions, applicable_frameworks, status, display_order
) values
(
  'Medical Devices',
  'medical-devices',
  'Comprehensive regulatory strategy, ISO 13485 quality systems, and technical documentation support for Class I/A through Class III/D active, non-active, and implantable medical devices.',
  '/images/validation-lab.jpg',
  'ISO-classified medical device cleanroom and precision equipment qualification',
  'Activity',
  '["Navigating risk-based device classification across CDSCO, EU MDR, and US FDA.", "Maintaining complete Design History Files (DHF) and Device Master Files (DMF).", "Validating special manufacturing and sterilization processes."]'::jsonb,
  '["End-to-end Technical Documentation and GSPR mapping", "ISO 13485:2016 QMS implementation and internal audit readiness", "Process, cleaning, and sterilization validation documentation"]'::jsonb,
  '["CDSCO MDR 2017", "EU MDR 2017/745", "US FDA 510(k)", "ISO 13485", "ISO 14971"]'::jsonb,
  'published', 1
),
(
  'In Vitro Diagnostics (IVD)',
  'ivd',
  'Specialized regulatory and quality consulting for diagnostic reagents, analyzers, point-of-care tests, and companion diagnostics navigating heightened global IVD scrutiny.',
  '/images/industry-ivd.jpg',
  'Automated in vitro diagnostic analyzer and microfluidic test cartridges in clinical laboratory',
  'Microscope',
  '["Transitioning to risk-based classification under EU IVDR.", "Structuring Analytical and Clinical Performance Evaluation documentation.", "Managing reagent lot traceability and stability documentation."]'::jsonb,
  '["EU IVDR and CDSCO IVD classification assessments", "Performance Evaluation Plan (PEP) and Report (PER) structuring", "ISO 13485 QMS tailored to diagnostic manufacturing"]'::jsonb,
  '["EU IVDR 2017/746", "CDSCO MDR 2017", "ISO 13485", "ISO 14971"]'::jsonb,
  'published', 2
),
(
  'Medical Technology Startups',
  'medtech-startups',
  'Right-sized regulatory roadmaps and lean quality management systems designed to help emerging MedTech innovators move from prototype to market readiness without unnecessary overhead.',
  '/images/about-qms.jpg',
  'MedTech regulatory specialists reviewing CAD schematics and technical documentation',
  'Rocket',
  '["Understanding regulatory requirements early enough to avoid costly redesigns.", "Building a compliant QMS with a lean engineering team."]'::jsonb,
  '["Early-stage regulatory pathway & classification roadmapping", "Lean, scalable ISO 13485 QMS implementation", "Design control & ISO 14971 risk management setup"]'::jsonb,
  '["ISO 13485", "ISO 14971", "CDSCO", "US FDA Pre-Sub", "EU MDR"]'::jsonb,
  'published', 3
),
(
  'Healthcare Technology Manufacturers',
  'healthcare-tech',
  'Quality and regulatory guidance for connected medical systems, Software as a Medical Device (SaMD), OEMs, and digital health hardware-software platforms.',
  '/images/hero-medtech.jpg',
  'Quality engineer inspecting connected healthcare hardware in testing laboratory',
  'Cpu',
  '["Determining when healthcare software qualifies as a regulated medical device (SaMD).", "Aligning agile software lifecycles with IEC 62304 and ISO 13485."]'::jsonb,
  '["SaMD regulatory qualification and classification assessments", "Software lifecycle & Computer Software Validation (CSV) documentation", "Integrated QMS and risk management for connected devices"]'::jsonb,
  '["IEC 62304", "ISO 13485", "ISO 14971", "EU MDR", "US FDA"]'::jsonb,
  'published', 4
)
on conflict (slug) do nothing;

-- 8. Regulatory Frameworks
insert into public.regulatory_frameworks (
  code, name, region, description, focus_areas, status, display_order
) values
('CDSCO', 'Central Drugs Standard Control Organisation', 'India', 'Support for India’s Medical Devices Rules, 2017—including risk classification, manufacturing and import licensing pathways, Device Master Files, and Sugam submission readiness.', '["Medical Devices Rules, 2017", "MD-5 / MD-9 / MD-14 / MD-15", "Device Master File"]'::jsonb, 'published', 1),
('EU MDR', 'Medical Device Regulation (EU) 2017/745', 'Europe', 'Technical documentation structuring, GSPR checklists, clinical evaluation alignment, and post-market surveillance documentation for CE marking readiness.', '["Annex II & III Technical Files", "GSPR Compliance", "PMS & PSUR"]'::jsonb, 'published', 2),
('EU IVDR', 'In Vitro Diagnostic Medical Devices Regulation (EU) 2017/746', 'Europe', 'Guidance on IVD risk classification, analytical and clinical performance evaluation documentation, and technical file readiness for diagnostic manufacturers.', '["IVD Classification", "Performance Evaluation", "Technical Documentation"]'::jsonb, 'published', 3),
('US FDA', 'Food and Drug Administration (CDRH)', 'United States', 'Support for US regulatory pathway mapping, predicate device comparisons, 510(k) submission organization, and quality system alignment.', '["510(k) Preparation", "Pre-Submission (Q-Sub)", "21 CFR Part 820 / QMSR"]'::jsonb, 'published', 4),
('ISO 13485', 'Medical Devices – Quality Management Systems', 'International', 'Establishing, documenting, and maintaining a compliant Quality Management System across design, manufacturing, supplier control, and post-market processes.', '["QMS Architecture", "SOPs & Records", "Internal Audit Readiness"]'::jsonb, 'published', 5),
('MDSAP', 'Medical Device Single Audit Program', 'International', 'Aligning quality management documentation and process controls with multi-jurisdiction audit expectations across participating regulatory authorities.', '["Process-Based QMS", "Country-Specific Requirements", "Audit Readiness"]'::jsonb, 'published', 6),
('ISO 14971', 'Application of Risk Management to Medical Devices', 'International', 'Embedding structured hazard identification, risk estimation, control verification, and residual risk evaluation throughout the device lifecycle.', '["Risk Management Plan", "Hazard & FMEA Analysis", "Risk-Benefit Review"]'::jsonb, 'published', 7);

-- 9. Article Categories & Tags
insert into public.article_categories (name, slug) values
  ('Regulatory Affairs', 'regulatory-affairs'),
  ('ISO Standards', 'iso-standards'),
  ('Quality Management', 'quality-management'),
  ('Validation', 'validation'),
  ('Audit & Compliance', 'audit-compliance'),
  ('Medical Devices', 'medical-devices'),
  ('IVD', 'ivd')
on conflict (slug) do nothing;

insert into public.article_tags (name, slug) values
  ('ISO 13485', 'iso-13485'),
  ('CDSCO', 'cdsco'),
  ('EU MDR', 'eu-mdr'),
  ('EU IVDR', 'eu-ivdr'),
  ('ISO 14971', 'iso-14971'),
  ('Validation', 'validation'),
  ('CAPA', 'capa')
on conflict (slug) do nothing;

-- 10. Default Pages
insert into public.pages (title, slug, status, seo_title, seo_description) values
  ('Home', 'home', 'published', 'RelyReg | Medical Device Regulatory & Quality Consulting', 'RelyReg helps medical device and IVD manufacturers navigate CDSCO, EU MDR, EU IVDR, US FDA, ISO 13485, validation, and compliance.'),
  ('About RelyReg', 'about', 'published', 'About RelyReg | Medical Device Regulatory & Quality Consulting', 'Learn about RelyReg’s mission, consulting philosophy, and structured approach.'),
  ('Services', 'services', 'published', 'Regulatory & Quality Consulting Services | RelyReg', 'Explore RelyReg’s five core consulting areas.'),
  ('Industries', 'industries', 'published', 'Industries We Support | RelyReg', 'Regulatory affairs and quality management consulting tailored for MedTech.'),
  ('Blogs', 'blogs', 'published', 'Regulatory Blogs & Insights | RelyReg', 'Technical blog posts on medical device regulations and quality systems.'),
  ('Contact Us', 'contact', 'published', 'Contact Us | RelyReg', 'Get in touch with RelyReg for medical device regulatory consulting.')
on conflict (slug) do nothing;
