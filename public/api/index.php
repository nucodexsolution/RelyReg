<?php
// RelyReg Hostinger PHP API Router (Drop-in backend for Hostinger Shared / Vite deployments)
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Authorization, Content-Type');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

define('DATA_DIR', __DIR__ . '/data');
define('DB_FILE', DATA_DIR . '/cms-db.json');
define('SECRET_FILE', DATA_DIR . '/.jwt-secret');
define('UPLOADS_DIR', dirname(__DIR__) . '/uploads');

if (!is_dir(DATA_DIR)) {
    mkdir(DATA_DIR, 0755, true);
}
if (!is_dir(UPLOADS_DIR)) {
    mkdir(UPLOADS_DIR, 0755, true);
}

function uuid4(): string {
    $data = random_bytes(16);
    $data[6] = chr(ord($data[6]) & 0x0f | 0x40);
    $data[8] = chr(ord($data[8]) & 0x3f | 0x80);
    return vsprintf('%s%s-%s-%s-%s-%s%s%s', str_split(bin2hex($data), 4));
}

function nowIso(): string {
    return gmdate('Y-m-d\TH:i:s\Z');
}

function getJwtSecret(): string {
    $env = getenv('JWT_SECRET');
    if ($env) return $env;
    if (!file_exists(SECRET_FILE)) {
        file_put_contents(SECRET_FILE, bin2hex(random_bytes(32)));
    }
    return trim(file_get_contents(SECRET_FILE));
}

function b64url_encode(string $data): string {
    return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

function b64url_decode(string $data): string {
    $pad = strlen($data) % 4;
    if ($pad) $data .= str_repeat('=', 4 - $pad);
    return base64_decode(strtr($data, '-_', '+/'));
}

function signJwt(array $payload): string {
    $header = b64url_encode(json_encode(['alg' => 'HS256', 'typ' => 'JWT']));
    $body = b64url_encode(json_encode($payload));
    $sig = b64url_encode(hash_hmac('sha256', "$header.$body", getJwtSecret(), true));
    return "$header.$body.$sig";
}

function verifyJwt(string $token): ?array {
    $parts = explode('.', $token);
    if (count($parts) !== 3) return null;
    [$h, $b, $s] = $parts;
    $expected = b64url_encode(hash_hmac('sha256', "$h.$b", getJwtSecret(), true));
    if (!hash_equals($expected, $s)) return null;
    $payload = json_decode(b64url_decode($b), true);
    if (!is_array($payload) || ($payload['exp'] ?? 0) < time()) return null;
    return $payload;
}

function defaultPagesSeed(string $ts): array {
    return [
        [
            'id' => uuid4(),
            'title' => 'Home',
            'slug' => 'home',
            'status' => 'published',
            'seo_title' => 'RelyReg | Medical Device Regulatory & Quality Consulting',
            'seo_description' => 'RelyReg helps medical device and IVD manufacturers navigate CDSCO, EU MDR, EU IVDR, US FDA, ISO 13485, validation, and compliance.',
            'sections' => [
                [
                    'section_type' => 'hero',
                    'title' => 'Hero Banner',
                    'display_order' => 1,
                    'is_enabled' => true,
                    'content' => [
                        'eyebrow' => 'Medical Device Regulatory & Quality Partner • Global Markets',
                        'heading' => 'Navigate Regulatory Complexity. Achieve Quality Excellence.',
                        'description' => 'Delivering structured regulatory strategy, ISO 13485 quality systems, and compliance support to medical device and IVD manufacturers across global markets.',
                        'primaryCtaText' => 'Explore Our Services',
                        'primaryCtaUrl' => '/services',
                        'secondaryCtaText' => 'Schedule a Consultation',
                        'secondaryCtaUrl' => '/consultation',
                        'imageUrl' => '/images/hero-medtech.jpg',
                    ],
                ],
                [
                    'section_type' => 'text_image',
                    'title' => 'Introduction to RelyReg',
                    'display_order' => 2,
                    'is_enabled' => true,
                    'content' => [
                        'eyebrow' => 'About RelyReg',
                        'heading' => 'Regulatory Expertise. Quality Excellence. Trusted Partnership.',
                        'body' => 'RelyReg is an independent regulatory affairs and quality management consulting practice dedicated exclusively to medical device and in vitro diagnostic (IVD) manufacturers. We support organizations in establishing clear regulatory strategies, building compliant quality management systems, and preparing technical documentation for global market access.',
                        'body2' => 'Our consulting philosophy centers on clarity and operational practicality. Rather than burdening teams with generic templates or excessive bureaucracy, we work alongside your internal stakeholders to design lean, traceable compliance frameworks that withstand regulatory scrutiny.',
                        'ctaText' => 'Discover RelyReg',
                        'ctaUrl' => '/about',
                        'imageUrl' => '/images/about-qms.jpg',
                    ],
                ],
                [
                    'section_type' => 'service_cards',
                    'title' => 'Services Overview',
                    'display_order' => 3,
                    'is_enabled' => true,
                    'content' => [
                        'eyebrow' => 'Our Services',
                        'heading' => 'Comprehensive Regulatory & Quality Solutions',
                    ],
                ],
                [
                    'section_type' => 'industry_cards',
                    'title' => 'Industries We Support',
                    'display_order' => 4,
                    'is_enabled' => true,
                    'content' => [
                        'eyebrow' => 'Industries We Support',
                        'heading' => 'Supporting Innovation Across Medical Technology.',
                        'description' => 'We partner with manufacturers, OEMs, and emerging innovators across the medical device and diagnostic ecosystem.',
                    ],
                ],
                [
                    'section_type' => 'regulatory_frameworks',
                    'title' => 'Regulatory Expertise',
                    'display_order' => 5,
                    'is_enabled' => true,
                    'content' => [
                        'eyebrow' => 'Regulatory Expertise',
                        'heading' => 'Navigating Global Medical Device Regulatory Frameworks.',
                    ],
                ],
                [
                    'section_type' => 'process_timeline',
                    'title' => 'Our Consulting Approach',
                    'display_order' => 6,
                    'is_enabled' => true,
                    'content' => [
                        'eyebrow' => 'Our Consulting Approach',
                        'heading' => 'A Structured Approach to Regulatory & Quality Excellence.',
                    ],
                ],
                [
                    'section_type' => 'article_listing',
                    'title' => 'Featured Blogs',
                    'display_order' => 7,
                    'is_enabled' => true,
                    'content' => [
                        'eyebrow' => 'Regulatory Blogs',
                        'heading' => 'Knowledge That Supports Better Compliance.',
                        'description' => 'Technical blog posts and introductory guides on medical device regulations, quality systems, and validation.',
                    ],
                ],
                [
                    'section_type' => 'cta',
                    'title' => 'Final Call to Action',
                    'display_order' => 8,
                    'is_enabled' => true,
                    'content' => [
                        'eyebrow' => 'Partner With RelyReg',
                        'heading' => "Let's Strengthen Your Regulatory & Quality Journey.",
                        'description' => 'Whether you are establishing a quality management system, preparing for regulatory submissions or improving compliance, RelyReg can help you move forward with clarity and confidence.',
                        'primaryCtaText' => 'Schedule a Consultation',
                        'primaryCtaUrl' => '/consultation',
                        'secondaryCtaText' => 'Contact Our Team',
                        'secondaryCtaUrl' => '/contact',
                    ],
                ],
            ],
            'deleted_at' => null,
            'updated_at' => $ts,
        ],
        [
            'id' => uuid4(),
            'title' => 'About RelyReg',
            'slug' => 'about',
            'status' => 'published',
            'seo_title' => 'About RelyReg | Medical Device Regulatory & Quality Consulting',
            'seo_description' => 'Learn about RelyReg’s mission, consulting philosophy, and structured approach.',
            'sections' => [
                [
                    'section_type' => 'hero',
                    'title' => 'About Hero',
                    'display_order' => 1,
                    'is_enabled' => true,
                    'content' => [
                        'eyebrow' => 'About RelyReg',
                        'heading' => 'Your Trusted Partner in Medical Device Regulatory & Quality Excellence.',
                        'description' => 'RelyReg supports medical device and IVD manufacturers in navigating complex regulatory requirements, establishing effective quality management systems, and maintaining ongoing compliance.',
                    ],
                ],
                [
                    'section_type' => 'text_image',
                    'title' => 'Company Philosophy',
                    'display_order' => 2,
                    'is_enabled' => true,
                    'content' => [
                        'heading' => 'Built for Clarity in a Highly Regulated Industry',
                        'body' => 'Medical device and diagnostic manufacturers operate in an environment where regulatory expectations continuously evolve. Whether preparing a first market submission or maintaining an established ISO 13485 quality management system, teams need clear, structured guidance rather than abstract theory.',
                        'body2' => 'RelyReg works as a hands-on consulting partner—translating regulatory standards into practical procedures, traceable technical documentation, and repeatable quality processes tailored to your organization’s operations.',
                        'imageUrl' => '/images/about-qms.jpg',
                    ],
                ],
            ],
            'deleted_at' => null,
            'updated_at' => $ts,
        ],
        [
            'id' => uuid4(),
            'title' => 'Services',
            'slug' => 'services',
            'status' => 'published',
            'seo_title' => 'Regulatory & Quality Consulting Services | RelyReg',
            'seo_description' => 'Explore RelyReg’s five core consulting areas.',
            'sections' => [
                [
                    'section_type' => 'hero',
                    'title' => 'Services Hero',
                    'display_order' => 1,
                    'is_enabled' => true,
                    'content' => [
                        'eyebrow' => 'Consulting Services',
                        'heading' => 'Comprehensive Regulatory & Quality Solutions',
                        'description' => 'Structured, practical consulting across every stage of the medical device and IVD regulatory lifecycle.',
                    ],
                ],
            ],
            'deleted_at' => null,
            'updated_at' => $ts,
        ],
        [
            'id' => uuid4(),
            'title' => 'Industries',
            'slug' => 'industries',
            'status' => 'published',
            'seo_title' => 'Industries We Support | RelyReg',
            'seo_description' => 'Regulatory affairs and quality management consulting tailored for MedTech.',
            'sections' => [
                [
                    'section_type' => 'hero',
                    'title' => 'Industries Hero',
                    'display_order' => 1,
                    'is_enabled' => true,
                    'content' => [
                        'eyebrow' => 'Industries We Support',
                        'heading' => 'Supporting Innovation Across Medical Technology.',
                        'description' => 'Tailored regulatory and quality consulting aligned to the specific risk profile, technology, and commercial stage of your organization.',
                    ],
                ],
            ],
            'deleted_at' => null,
            'updated_at' => $ts,
        ],
        [
            'id' => uuid4(),
            'title' => 'Blogs',
            'slug' => 'blogs',
            'status' => 'published',
            'seo_title' => 'Regulatory Blogs & Insights | RelyReg',
            'seo_description' => 'Technical blog posts on medical device regulations and quality systems.',
            'sections' => [
                [
                    'section_type' => 'hero',
                    'title' => 'Blogs Hero',
                    'display_order' => 1,
                    'is_enabled' => true,
                    'content' => [
                        'eyebrow' => 'Regulatory Blogs & Technical Insights',
                        'heading' => 'Knowledge That Supports Better Compliance.',
                        'description' => 'Technical notes, regulatory overviews, and practical quality management guides for medical device and IVD professionals.',
                    ],
                ],
            ],
            'deleted_at' => null,
            'updated_at' => $ts,
        ],
        [
            'id' => uuid4(),
            'title' => 'Contact Us',
            'slug' => 'contact',
            'status' => 'published',
            'seo_title' => 'Contact Us | RelyReg',
            'seo_description' => 'Get in touch with RelyReg for medical device regulatory consulting.',
            'sections' => [
                [
                    'section_type' => 'hero',
                    'title' => 'Contact Hero',
                    'display_order' => 1,
                    'is_enabled' => true,
                    'content' => [
                        'eyebrow' => 'Contact Us',
                        'heading' => 'Connect With Our Consulting Team',
                        'description' => 'Reach out to discuss your regulatory pathway, quality management system requirements, or upcoming audit readiness needs.',
                    ],
                ],
            ],
            'deleted_at' => null,
            'updated_at' => $ts,
        ],
    ];
}

function createInitialDb(): array {
    $adminEmail = strtolower(trim(getenv('ADMIN_EMAIL') ?: 'lavanya2026@relyreg.com'));
    $adminPass = getenv('ADMIN_PASSWORD') ?: 'L@v@nya#2026!';
    $ts = nowIso();

    $roles = [
        [
            'id' => 'role-super-admin',
            'name' => 'super_admin',
            'label' => 'Super Admin',
            'description' => 'Full system access including users, roles, settings, content, and enquiries.',
            'permissions' => ['dashboard.view', 'pages.manage', 'services.manage', 'industries.manage', 'frameworks.manage', 'articles.manage', 'media.manage', 'enquiries.manage', 'seo.manage', 'settings.manage', 'users.manage'],
        ],
        [
            'id' => 'role-content-manager',
            'name' => 'content_manager',
            'label' => 'Content Manager',
            'description' => 'Manage website pages, services, industries, frameworks, articles, media, and SEO.',
            'permissions' => ['dashboard.view', 'pages.manage', 'services.manage', 'industries.manage', 'frameworks.manage', 'articles.manage', 'media.manage', 'seo.manage'],
        ],
        [
            'id' => 'role-editor',
            'name' => 'editor',
            'label' => 'Editor',
            'description' => 'Create and edit assigned content and save drafts.',
            'permissions' => ['dashboard.view', 'pages.manage', 'articles.manage', 'media.manage'],
        ],
        [
            'id' => 'role-enquiry-manager',
            'name' => 'enquiry_manager',
            'label' => 'Enquiry Manager',
            'description' => 'View, assign, update, and manage consultation enquiries and lead statuses.',
            'permissions' => ['dashboard.view', 'enquiries.manage'],
        ],
    ];

    $users = [
        [
            'id' => uuid4(),
            'full_name' => 'Lavanya (Super Admin)',
            'email' => $adminEmail,
            'password_hash' => password_hash($adminPass, PASSWORD_BCRYPT),
            'role_id' => 'role-super-admin',
            'is_active' => true,
            'last_login_at' => null,
            'created_at' => $ts,
            'updated_at' => $ts,
        ],
    ];

    $website_settings = [
        'id' => 'default-settings',
        'company_name' => 'RelyReg',
        'website_name' => 'RelyReg | Medical Device Regulatory & Quality Consulting',
        'logo_url' => '/Logo.png',
        'favicon_url' => '/Logo.png',
        'company_description' => 'Your Trusted Partner in Medical Device Regulatory & Quality Excellence.',
        'official_email' => 'contact@relyreg.com',
        'phone_number' => '+91 96018 93213',
        'address' => 'Ahmedabad, Gujarat, India',
        'business_hours' => 'Monday – Saturday, 9:00 AM – 7:00 PM IST',
        'copyright_text' => '© 2026 RelyReg. All rights reserved.',
        'header_cta_text' => 'Book a Consultation',
        'header_cta_url' => '/consultation',
        'footer_description' => 'Your trusted partner in medical device and IVD regulatory affairs, quality management systems, validation, and ongoing compliance excellence.',
        'social_linkedin' => 'https://www.linkedin.com/company/relyreg',
        'ga_measurement_id' => 'G-VW5QQ2WNB0',
        'ga_embed_url' => '',
        'updated_at' => $ts,
    ];

    $services = [
        ['id' => uuid4(), 'name' => 'Regulatory Affairs', 'slug' => 'regulatory-affairs', 'tagline' => 'Strategic pathways, technical documentation, and global submission readiness.', 'short_description' => 'Strategic regulatory support to help medical device and IVD manufacturers understand regulatory pathways, prepare documentation and navigate applicable approval requirements.', 'icon_name' => 'FileCheck2', 'highlights' => ['CDSCO Regulatory Support', 'EU MDR & EU IVDR Compliance', 'US FDA Regulatory Pathways', 'Technical Documentation & Dossiers', 'Regulatory Strategy & Classification'], 'status' => 'published', 'display_order' => 1, 'deleted_at' => null, 'updated_at' => $ts],
        ['id' => uuid4(), 'name' => 'Quality Management Systems', 'slug' => 'quality-management-systems', 'tagline' => 'Practical, audit-ready QMS architecture aligned with ISO 13485 and MDSAP.', 'short_description' => 'Supporting manufacturers in establishing, implementing and maintaining effective quality management systems aligned with applicable medical device standards.', 'icon_name' => 'ShieldCheck', 'highlights' => ['ISO 13485:2016 Implementation', 'QMS Documentation & SOPs', 'MDSAP Readiness', 'Risk Management (ISO 14971)', 'Quality System Improvement'], 'status' => 'published', 'display_order' => 2, 'deleted_at' => null, 'updated_at' => $ts],
        ['id' => uuid4(), 'name' => 'Validation Services', 'slug' => 'validation-services', 'tagline' => 'Documented objective evidence for processes, sterilization, cleaning, and software.', 'short_description' => 'Supporting validation activities to establish documented evidence that relevant processes and systems meet their intended requirements.', 'icon_name' => 'FlaskConical', 'highlights' => ['Process Validation (IQ / OQ / PQ)', 'Cleaning Validation', 'Sterilization Validation', 'Software Validation (CSV / QMS)', 'Validation Protocols & Reports'], 'status' => 'published', 'display_order' => 3, 'deleted_at' => null, 'updated_at' => $ts],
        ['id' => uuid4(), 'name' => 'Audit & Compliance', 'slug' => 'audit-compliance', 'tagline' => 'Objective gap assessments, internal audits, and CAPA remediation support.', 'short_description' => 'Helping medical device manufacturers prepare for regulatory inspections, certification audits and internal quality reviews.', 'icon_name' => 'ClipboardCheck', 'highlights' => ['Internal Quality Audits', 'Supplier Audits', 'Regulatory Gap Assessments', 'Audit Readiness & Mock Audits', 'CAPA & Nonconformity Support'], 'status' => 'published', 'display_order' => 4, 'deleted_at' => null, 'updated_at' => $ts],
        ['id' => uuid4(), 'name' => 'Ongoing QMS Support', 'slug' => 'ongoing-qms-support', 'tagline' => 'Continuous quality stewardship, regulatory monitoring, and QMS maintenance.', 'short_description' => 'Providing continuing quality and regulatory support to help manufacturers maintain their quality systems and respond to evolving requirements.', 'icon_name' => 'RefreshCw', 'highlights' => ['QMS Maintenance & Reviews', 'SOP & Documentation Updates', 'Regulatory Change Monitoring', 'CAPA & Change Control Support', 'Continuous Improvement'], 'status' => 'published', 'display_order' => 5, 'deleted_at' => null, 'updated_at' => $ts],
    ];

    $industries = [
        ['id' => uuid4(), 'name' => 'Medical Devices', 'slug' => 'medical-devices', 'description' => 'Comprehensive regulatory strategy, ISO 13485 quality systems, and technical documentation support for Class I/A through Class III/D active, non-active, and implantable medical devices.', 'image_url' => '/images/validation-lab.jpg', 'image_alt' => 'ISO-classified medical device cleanroom', 'icon_name' => 'Activity', 'challenges' => ['Navigating risk-based device classification across CDSCO, EU MDR, and US FDA.'], 'solutions' => ['End-to-end Technical Documentation and GSPR mapping'], 'applicable_frameworks' => ['CDSCO MDR 2017', 'EU MDR 2017/745', 'US FDA 510(k)', 'ISO 13485'], 'status' => 'published', 'display_order' => 1, 'deleted_at' => null, 'updated_at' => $ts],
        ['id' => uuid4(), 'name' => 'In Vitro Diagnostics (IVD)', 'slug' => 'ivd', 'description' => 'Specialized regulatory and quality consulting for diagnostic reagents, analyzers, point-of-care tests, and companion diagnostics.', 'image_url' => '/images/industry-ivd.jpg', 'image_alt' => 'Automated in vitro diagnostic analyzer', 'icon_name' => 'Microscope', 'challenges' => ['Transitioning to risk-based classification under EU IVDR.'], 'solutions' => ['EU IVDR and CDSCO IVD classification assessments'], 'applicable_frameworks' => ['EU IVDR 2017/746', 'CDSCO MDR 2017', 'ISO 13485'], 'status' => 'published', 'display_order' => 2, 'deleted_at' => null, 'updated_at' => $ts],
        ['id' => uuid4(), 'name' => 'Medical Technology Startups', 'slug' => 'medtech-startups', 'description' => 'Right-sized regulatory roadmaps and lean quality management systems for emerging MedTech innovators.', 'image_url' => '/images/about-qms.jpg', 'image_alt' => 'MedTech regulatory specialists', 'icon_name' => 'Rocket', 'challenges' => ['Understanding regulatory requirements early enough to avoid costly redesigns.'], 'solutions' => ['Early-stage regulatory pathway & classification roadmapping'], 'applicable_frameworks' => ['ISO 13485', 'ISO 14971', 'CDSCO', 'EU MDR'], 'status' => 'published', 'display_order' => 3, 'deleted_at' => null, 'updated_at' => $ts],
        ['id' => uuid4(), 'name' => 'Healthcare Technology Manufacturers', 'slug' => 'healthcare-tech', 'description' => 'Quality and regulatory guidance for connected medical systems, SaMD, and OEMs.', 'image_url' => '/images/hero-medtech.jpg', 'image_alt' => 'Healthcare hardware testing laboratory', 'icon_name' => 'Cpu', 'challenges' => ['Determining when healthcare software qualifies as SaMD.'], 'solutions' => ['SaMD regulatory qualification and CSV documentation'], 'applicable_frameworks' => ['IEC 62304', 'ISO 13485', 'EU MDR', 'US FDA'], 'status' => 'published', 'display_order' => 4, 'deleted_at' => null, 'updated_at' => $ts],
    ];

    $regulatory_frameworks = [
        ['id' => uuid4(), 'code' => 'CDSCO', 'name' => 'Central Drugs Standard Control Organisation', 'region' => 'India', 'description' => 'Support for India’s Medical Devices Rules, 2017—including risk classification, manufacturing and import licensing pathways, and Sugam submission readiness.', 'focus_areas' => ['Medical Devices Rules, 2017', 'MD-5 / MD-9 / MD-14 / MD-15', 'Device Master File'], 'status' => 'published', 'display_order' => 1, 'deleted_at' => null, 'updated_at' => $ts],
        ['id' => uuid4(), 'code' => 'EU MDR', 'name' => 'Medical Device Regulation (EU) 2017/745', 'region' => 'Europe', 'description' => 'Technical documentation structuring, GSPR checklists, and clinical evaluation alignment.', 'focus_areas' => ['Annex II & III Technical Files', 'GSPR Compliance', 'PMS & PSUR'], 'status' => 'published', 'display_order' => 2, 'deleted_at' => null, 'updated_at' => $ts],
        ['id' => uuid4(), 'code' => 'EU IVDR', 'name' => 'In Vitro Diagnostic Medical Devices Regulation (EU) 2017/746', 'region' => 'Europe', 'description' => 'Guidance on IVD risk classification and performance evaluation documentation.', 'focus_areas' => ['IVD Classification', 'Performance Evaluation', 'Technical Documentation'], 'status' => 'published', 'display_order' => 3, 'deleted_at' => null, 'updated_at' => $ts],
        ['id' => uuid4(), 'code' => 'US FDA', 'name' => 'Food and Drug Administration (CDRH)', 'region' => 'United States', 'description' => 'Support for US regulatory pathway mapping, predicate comparisons, and 510(k) organization.', 'focus_areas' => ['510(k) Preparation', 'Pre-Submission (Q-Sub)', '21 CFR Part 820 / QMSR'], 'status' => 'published', 'display_order' => 4, 'deleted_at' => null, 'updated_at' => $ts],
        ['id' => uuid4(), 'code' => 'ISO 13485', 'name' => 'Medical Devices – Quality Management Systems', 'region' => 'International', 'description' => 'Establishing, documenting, and maintaining a compliant QMS.', 'focus_areas' => ['QMS Architecture', 'SOPs & Records', 'Internal Audit Readiness'], 'status' => 'published', 'display_order' => 5, 'deleted_at' => null, 'updated_at' => $ts],
        ['id' => uuid4(), 'code' => 'MDSAP', 'name' => 'Medical Device Single Audit Program', 'region' => 'International', 'description' => 'Aligning QMS processes with multi-jurisdiction audit expectations.', 'focus_areas' => ['Process-Based QMS', 'Country-Specific Requirements', 'Audit Readiness'], 'status' => 'published', 'display_order' => 6, 'deleted_at' => null, 'updated_at' => $ts],
        ['id' => uuid4(), 'code' => 'ISO 14971', 'name' => 'Application of Risk Management to Medical Devices', 'region' => 'International', 'description' => 'Structured hazard identification, risk estimation, and control verification.', 'focus_areas' => ['Risk Management Plan', 'Hazard & FMEA Analysis', 'Risk-Benefit Review'], 'status' => 'published', 'display_order' => 7, 'deleted_at' => null, 'updated_at' => $ts],
    ];

    $article_categories = [
        ['id' => uuid4(), 'name' => 'Regulatory Affairs', 'slug' => 'regulatory-affairs'],
        ['id' => uuid4(), 'name' => 'ISO Standards', 'slug' => 'iso-standards'],
        ['id' => uuid4(), 'name' => 'Quality Management', 'slug' => 'quality-management'],
        ['id' => uuid4(), 'name' => 'Validation', 'slug' => 'validation'],
        ['id' => uuid4(), 'name' => 'Audit & Compliance', 'slug' => 'audit-compliance'],
        ['id' => uuid4(), 'name' => 'Medical Devices', 'slug' => 'medical-devices'],
        ['id' => uuid4(), 'name' => 'IVD', 'slug' => 'ivd'],
    ];

    $pages = defaultPagesSeed($ts);

    return [
        'roles' => $roles,
        'users' => $users,
        'website_settings' => $website_settings,
        'pages' => $pages,
        'services' => $services,
        'industries' => $industries,
        'regulatory_frameworks' => $regulatory_frameworks,
        'article_categories' => $article_categories,
        'article_tags' => [],
        'articles' => [],
        'media_assets' => [],
        'enquiries' => [],
        'enquiry_notes' => [],
        'enquiry_activities' => [],
        'activity_logs' => [],
        'analytics_events' => [],
    ];
}

function readDb(): array {
    if (!file_exists(DB_FILE)) {
        $initial = createInitialDb();
        file_put_contents(DB_FILE, json_encode($initial, JSON_PRETTY_PRINT));
        return $initial;
    }
    $db = json_decode(file_get_contents(DB_FILE), true) ?: createInitialDb();
    // Non-destructive backfill: if existing default pages have empty sections, populate default sections
    $defaults = defaultPagesSeed(nowIso());
    $defaultBySlug = [];
    foreach ($defaults as $dp) { $defaultBySlug[$dp['slug']] = $dp['sections']; }
    $changed = false;
    foreach ($db['pages'] as &$p) {
        if (empty($p['sections']) && isset($defaultBySlug[$p['slug']])) {
            $p['sections'] = $defaultBySlug[$p['slug']];
            $changed = true;
        }
    }
    if (!isset($db['analytics_events'])) {
        $db['analytics_events'] = [];
        $changed = true;
    }
    if (!isset($db['website_settings']['ga_measurement_id'])) {
        $db['website_settings']['ga_measurement_id'] = 'G-VW5QQ2WNB0';
        $db['website_settings']['ga_embed_url'] = '';
        $changed = true;
    }
    if ($changed) writeDb($db);
    return $db;
}

function writeDb(array $db): void {
    $tmp = DB_FILE . '.tmp';
    file_put_contents($tmp, json_encode($db, JSON_PRETTY_PRINT));
    rename($tmp, DB_FILE);
}

function buildProfile(array $user, array $db): array {
    $role = null;
    foreach ($db['roles'] as $r) {
        if ($r['id'] === $user['role_id']) { $role = $r; break; }
    }
    return [
        'id' => $user['id'],
        'full_name' => $user['full_name'],
        'email' => $user['email'],
        'role_id' => $user['role_id'],
        'role_name' => $role['name'] ?? null,
        'role_label' => $role['label'] ?? null,
        'is_active' => $user['is_active'],
        'permissions' => $role['permissions'] ?? [],
    ];
}

function getBearerToken(): ?string {
    $auth = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';
    if (!$auth && function_exists('apache_request_headers')) {
        $headers = apache_request_headers();
        $auth = $headers['Authorization'] ?? $headers['authorization'] ?? '';
    }
    if (str_starts_with($auth, 'Bearer ')) return substr($auth, 7);
    return null;
}

function requireAuth(array $db): array {
    $token = getBearerToken();
    if (!$token) {
        http_response_code(401);
        echo json_encode(['error' => 'Authentication required.']);
        exit;
    }
    $payload = verifyJwt($token);
    if (!$payload) {
        http_response_code(401);
        echo json_encode(['error' => 'Invalid or expired session token.']);
        exit;
    }
    foreach ($db['users'] as $u) {
        if ($u['id'] === $payload['sub'] && $u['is_active']) {
            return buildProfile($u, $db);
        }
    }
    http_response_code(401);
    echo json_encode(['error' => 'Account inactive or not found.']);
    exit;
}

function requirePermission(array $profile, string $perm): void {
    if ($profile['role_name'] === 'super_admin' || in_array($perm, $profile['permissions'], true)) return;
    http_response_code(403);
    echo json_encode(['error' => 'Insufficient permissions.']);
    exit;
}

function logActivity(array &$db, ?array $user, string $action, string $entityType, ?string $entityId = null, array $meta = []): void {
    array_unshift($db['activity_logs'], [
        'id' => uuid4(),
        'actor_id' => $user['id'] ?? null,
        'actor_email' => $user['email'] ?? 'System',
        'action' => $action,
        'entity_type' => $entityType,
        'entity_id' => $entityId,
        'metadata' => $meta,
        'created_at' => nowIso(),
    ]);
    if (count($db['activity_logs']) > 500) {
        $db['activity_logs'] = array_slice($db['activity_logs'], 0, 500);
    }
}

function jsonBody(): array {
    $raw = file_get_contents('php://input');
    return json_decode($raw ?: '{}', true) ?: [];
}

$uriPath = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?: '/';
$route = preg_replace('#^/api#', '', $uriPath);
$method = $_SERVER['REQUEST_METHOD'];

// Health
if ($route === '/health' && $method === 'GET') {
    echo json_encode(['ok' => true, 'hosting' => 'Hostinger PHP API', 'timestamp' => nowIso()]);
    exit;
}

// Public Analytics Track
if ($route === '/analytics/track' && $method === 'POST') {
    $body = jsonBody();
    $path = substr(trim($body['path'] ?? '/'), 0, 200);
    if (str_starts_with($path, '/admin')) {
        echo json_encode(['ok' => true]);
        exit;
    }
    $db = readDb();
    array_unshift($db['analytics_events'], [
        'id' => uuid4(),
        'path' => $path ?: '/',
        'referrer' => substr(trim($body['referrer'] ?? ''), 0, 250) ?: 'Direct',
        'device' => ($body['device'] ?? 'Desktop') === 'Mobile' ? 'Mobile' : 'Desktop',
        'created_at' => nowIso(),
    ]);
    if (count($db['analytics_events']) > 2000) {
        $db['analytics_events'] = array_slice($db['analytics_events'], 0, 2000);
    }
    writeDb($db);
    echo json_encode(['ok' => true]);
    exit;
}

// Admin Live Analytics
if ($route === '/admin/analytics' && $method === 'GET') {
    $db = readDb();
    requireAuth($db);
    $events = $db['analytics_events'] ?? [];
    echo json_encode([
        'events' => $events,
        'ga_measurement_id' => $db['website_settings']['ga_measurement_id'] ?? '',
        'ga_embed_url' => $db['website_settings']['ga_embed_url'] ?? '',
    ]);
    exit;
}

// Login
if ($route === '/auth/login' && $method === 'POST') {
    $body = jsonBody();
    $email = strtolower(trim($body['email'] ?? ''));
    $password = (string)($body['password'] ?? '');
    $db = readDb();
    foreach ($db['users'] as &$u) {
        if (strtolower($u['email']) === $email && $u['is_active'] && password_verify($password, $u['password_hash'])) {
            $u['last_login_at'] = nowIso();
            $profile = buildProfile($u, $db);
            $token = signJwt(['sub' => $u['id'], 'email' => $u['email'], 'exp' => time() + 604800]);
            logActivity($db, $profile, 'User Login', 'auth', $u['id']);
            writeDb($db);
            echo json_encode(['token' => $token, 'profile' => $profile]);
            exit;
        }
    }
    http_response_code(401);
    echo json_encode(['error' => 'Invalid email or password.']);
    exit;
}

// Auth Me
if ($route === '/auth/me' && $method === 'GET') {
    $db = readDb();
    $profile = requireAuth($db);
    echo json_encode(['profile' => $profile]);
    exit;
}

// Change Password
if ($route === '/auth/change-password' && $method === 'POST') {
    $db = readDb();
    $profile = requireAuth($db);
    $body = jsonBody();
    $cur = (string)($body['currentPassword'] ?? '');
    $next = (string)($body['newPassword'] ?? '');
    if (strlen($next) < 8) {
        http_response_code(400);
        echo json_encode(['error' => 'New password must be at least 8 characters.']);
        exit;
    }
    foreach ($db['users'] as &$u) {
        if ($u['id'] === $profile['id']) {
            if (!password_verify($cur, $u['password_hash'])) {
                http_response_code(400);
                echo json_encode(['error' => 'Current password is incorrect.']);
                exit;
            }
            $u['password_hash'] = password_hash($next, PASSWORD_BCRYPT);
            $u['updated_at'] = nowIso();
            logActivity($db, $profile, 'Changed Password', 'auth', $u['id']);
            writeDb($db);
            echo json_encode(['ok' => true]);
            exit;
        }
    }
    exit;
}

// Public Bootstrap
if ($route === '/public/bootstrap' && $method === 'GET') {
    $db = readDb();
    $services = array_values(array_filter($db['services'], fn($s) => ($s['status'] ?? '') === 'published' && empty($s['deleted_at'])));
    usort($services, fn($a, $b) => ($a['display_order'] ?? 0) <=> ($b['display_order'] ?? 0));
    $industries = array_values(array_filter($db['industries'], fn($i) => ($i['status'] ?? '') === 'published' && empty($i['deleted_at'])));
    usort($industries, fn($a, $b) => ($a['display_order'] ?? 0) <=> ($b['display_order'] ?? 0));
    $frameworks = array_values(array_filter($db['regulatory_frameworks'], fn($f) => ($f['status'] ?? '') === 'published' && empty($f['deleted_at'])));
    usort($frameworks, fn($a, $b) => ($a['display_order'] ?? 0) <=> ($b['display_order'] ?? 0));
    $pages = array_values(array_filter($db['pages'], fn($p) => ($p['status'] ?? '') === 'published' && empty($p['deleted_at'])));
    $catMap = [];
    foreach ($db['article_categories'] as $c) { $catMap[$c['id']] = $c['name']; }
    $articles = array_values(array_map(function($a) use ($catMap) {
        $a['category_name'] = $catMap[$a['category_id'] ?? ''] ?? 'Regulatory Affairs';
        return $a;
    }, array_filter($db['articles'], fn($a) => ($a['status'] ?? '') === 'published' && empty($a['deleted_at']))));
    echo json_encode([
        'settings' => $db['website_settings'],
        'pages' => $pages,
        'services' => $services,
        'industries' => $industries,
        'frameworks' => $frameworks,
        'articles' => $articles,
    ]);
    exit;
}

// Public Enquiry Submission
if ($route === '/enquiries' && $method === 'POST') {
    $body = jsonBody();
    if (!empty(trim($body['website'] ?? ''))) {
        echo json_encode(['ok' => true]);
        exit;
    }
    $fullName = trim($body['fullName'] ?? '');
    $companyName = trim($body['companyName'] ?? '');
    $email = trim($body['businessEmail'] ?? '');
    $phone = trim($body['contactNumber'] ?? '');
    $country = trim($body['country'] ?? '');
    $service = trim($body['serviceRequired'] ?? '');
    $message = trim($body['message'] ?? '');

    if (!$fullName || !$companyName || !$email || !$phone || !$country || !$service || strlen($message) < 10) {
        http_response_code(400);
        echo json_encode(['error' => 'Please complete all required fields.']);
        exit;
    }

    $db = readDb();
    $id = uuid4();
    $ref = 'ENQ-' . strtoupper(substr($id, 0, 8));
    $ts = nowIso();
    array_unshift($db['enquiries'], [
        'id' => $id,
        'reference_code' => $ref,
        'full_name' => $fullName,
        'company_name' => $companyName,
        'business_email' => $email,
        'phone_number' => $phone,
        'country' => $country,
        'company_type' => trim($body['companyType'] ?? '') ?: null,
        'service_required' => $service,
        'product_type' => trim($body['productType'] ?? '') ?: null,
        'message' => $message,
        'source' => trim($body['source'] ?? 'Consultation Form'),
        'status' => 'New',
        'priority' => 'Medium',
        'assigned_to' => null,
        'follow_up_date' => null,
        'submitted_at' => $ts,
        'updated_at' => $ts,
    ]);
    array_unshift($db['enquiry_activities'], [
        'id' => uuid4(),
        'enquiry_id' => $id,
        'actor_id' => null,
        'action' => 'Enquiry Submitted',
        'created_at' => $ts,
    ]);
    writeDb($db);

    // Send email notification to official email (default: contact@relyreg.com)
    $recipient = trim($db['website_settings']['official_email'] ?? '') ?: 'contact@relyreg.com';
    $subject = "[RelyReg Enquiry $ref] $service - $companyName";
    $emailBody = "New Consultation / Contact Enquiry Received\r\n"
        . "--------------------------------------------\r\n"
        . "Reference Code: $ref\r\n"
        . "Source: " . trim($body['source'] ?? 'Consultation Form') . "\r\n"
        . "Full Name: $fullName\r\n"
        . "Company Name: $companyName\r\n"
        . "Business Email: $email\r\n"
        . "Contact Number: $phone\r\n"
        . "Country: $country\r\n"
        . "Company Type: " . (trim($body['companyType'] ?? '') ?: 'N/A') . "\r\n"
        . "Service Required: $service\r\n"
        . "Product Type: " . (trim($body['productType'] ?? '') ?: 'N/A') . "\r\n"
        . "\r\nMessage:\r\n$message\r\n";

    $headers = "From: RelyReg Website <noreply@relyreg.com>\r\n"
        . "Reply-To: $email\r\n"
        . "Content-Type: text/plain; charset=UTF-8\r\n";

    $mailSent = @mail($recipient, $subject, $emailBody, $headers);

    http_response_code(201);
    echo json_encode(['ok' => true, 'referenceCode' => $ref, 'emailSent' => $mailSent]);
    exit;
}

// Admin Dashboard
if ($route === '/admin/dashboard' && $method === 'GET') {
    $db = readDb();
    requireAuth($db);
    $enq = $db['enquiries'];
    $stats = [
        'totalEnquiries' => count($enq),
        'newEnquiries' => count(array_filter($enq, fn($e) => $e['status'] === 'New')),
        'pendingEnquiries' => count(array_filter($enq, fn($e) => in_array($e['status'], ['Under Review', 'Contacted', 'In Discussion', 'Qualified'], true))),
        'convertedLeads' => count(array_filter($enq, fn($e) => $e['status'] === 'Converted')),
        'publishedArticles' => count(array_filter($db['articles'], fn($a) => ($a['status'] ?? '') === 'published' && empty($a['deleted_at']))),
        'totalServices' => count(array_filter($db['services'], fn($s) => empty($s['deleted_at']))),
        'totalPages' => count(array_filter($db['pages'], fn($p) => empty($p['deleted_at']))),
        'adminUsers' => count(array_filter($db['users'], fn($u) => !empty($u['is_active']))),
    ];
    echo json_encode(['stats' => $stats, 'enquiries' => $enq, 'recentActivities' => array_slice($db['activity_logs'], 0, 10)]);
    exit;
}

// Generic Admin CRUD Collections
$crudMap = [
    'pages' => ['key' => 'pages', 'perm' => 'pages.manage', 'label' => 'page'],
    'services' => ['key' => 'services', 'perm' => 'services.manage', 'label' => 'service'],
    'industries' => ['key' => 'industries', 'perm' => 'industries.manage', 'label' => 'industry'],
    'frameworks' => ['key' => 'regulatory_frameworks', 'perm' => 'frameworks.manage', 'label' => 'framework'],
    'articles' => ['key' => 'articles', 'perm' => 'articles.manage', 'label' => 'article'],
    'categories' => ['key' => 'article_categories', 'perm' => 'articles.manage', 'label' => 'category'],
    'tags' => ['key' => 'article_tags', 'perm' => 'articles.manage', 'label' => 'tag'],
];

if (preg_match('#^/admin/([a-z-]+)(?:/([^/]+))?$#', $route, $m)) {
    $resource = $m[1];
    $itemId = $m[2] ?? null;

    if (isset($crudMap[$resource])) {
        $cfg = $crudMap[$resource];
        $db = readDb();
        $profile = requireAuth($db);
        requirePermission($profile, $cfg['perm']);
        $key = $cfg['key'];

        if ($method === 'GET' && !$itemId) {
            $items = array_values(array_filter($db[$key], fn($i) => empty($i['deleted_at'])));
            echo json_encode(['items' => $items]);
            exit;
        }
        if ($method === 'GET' && $itemId) {
            foreach ($db[$key] as $i) {
                if ($i['id'] === $itemId && empty($i['deleted_at'])) {
                    echo json_encode(['item' => $i]);
                    exit;
                }
            }
            http_response_code(404);
            echo json_encode(['error' => 'Not found.']);
            exit;
        }
        if ($method === 'POST' && !$itemId) {
            $body = jsonBody();
            $item = array_merge($body, ['id' => uuid4(), 'deleted_at' => null, 'created_at' => nowIso(), 'updated_at' => nowIso()]);
            array_unshift($db[$key], $item);
            logActivity($db, $profile, 'Created ' . $cfg['label'], $cfg['label'], $item['id']);
            writeDb($db);
            http_response_code(201);
            echo json_encode(['item' => $item]);
            exit;
        }
        if ($method === 'PUT' && $itemId) {
            $body = jsonBody();
            foreach ($db[$key] as &$i) {
                if ($i['id'] === $itemId) {
                    $i = array_merge($i, $body, ['id' => $itemId, 'updated_at' => nowIso()]);
                    logActivity($db, $profile, 'Updated ' . $cfg['label'], $cfg['label'], $itemId);
                    writeDb($db);
                    echo json_encode(['item' => $i]);
                    exit;
                }
            }
            http_response_code(404);
            echo json_encode(['error' => 'Not found.']);
            exit;
        }
        if ($method === 'DELETE' && $itemId) {
            foreach ($db[$key] as &$i) {
                if ($i['id'] === $itemId) {
                    $i['deleted_at'] = nowIso();
                    logActivity($db, $profile, 'Deleted ' . $cfg['label'], $cfg['label'], $itemId);
                    writeDb($db);
                    echo json_encode(['ok' => true]);
                    exit;
                }
            }
        }
    }
}

// Media Library
if ($route === '/admin/media' && $method === 'GET') {
    $db = readDb();
    $profile = requireAuth($db);
    requirePermission($profile, 'media.manage');
    echo json_encode(['items' => $db['media_assets']]);
    exit;
}

if ($route === '/admin/media' && $method === 'POST') {
    $db = readDb();
    $profile = requireAuth($db);
    requirePermission($profile, 'media.manage');
    if (empty($_FILES['file'])) {
        http_response_code(400);
        echo json_encode(['error' => 'No file uploaded.']);
        exit;
    }
    $folder = in_array($_POST['folder'] ?? 'website', ['website', 'services', 'articles', 'industries', 'documents', 'branding'], true)
        ? $_POST['folder']
        : 'website';
    $destDir = UPLOADS_DIR . '/' . $folder;
    if (!is_dir($destDir)) mkdir($destDir, 0755, true);

    $origName = basename($_FILES['file']['name']);
    $safeName = time() . '-' . preg_replace('/[^a-zA-Z0-9._-]/', '_', $origName);
    move_uploaded_file($_FILES['file']['tmp_name'], $destDir . '/' . $safeName);

    $asset = [
        'id' => uuid4(),
        'file_name' => $origName,
        'storage_path' => $folder . '/' . $safeName,
        'public_url' => '/uploads/' . $folder . '/' . $safeName,
        'folder' => $folder,
        'mime_type' => $_FILES['file']['type'] ?: 'application/octet-stream',
        'size_bytes' => (int)$_FILES['file']['size'],
        'alt_text' => pathinfo($origName, PATHINFO_FILENAME),
        'uploaded_by' => $profile['id'],
        'created_at' => nowIso(),
    ];
    array_unshift($db['media_assets'], $asset);
    logActivity($db, $profile, 'Uploaded Media', 'media', $asset['id'], ['fileName' => $origName]);
    writeDb($db);
    http_response_code(201);
    echo json_encode(['item' => $asset]);
    exit;
}

if (preg_match('#^/admin/media/([^/]+)$#', $route, $m) && $method === 'DELETE') {
    $db = readDb();
    $profile = requireAuth($db);
    requirePermission($profile, 'media.manage');
    $targetId = $m[1];
    foreach ($db['media_assets'] as $idx => $asset) {
        if ($asset['id'] === $targetId) {
            $path = UPLOADS_DIR . '/' . $asset['storage_path'];
            if (file_exists($path)) unlink($path);
            array_splice($db['media_assets'], $idx, 1);
            logActivity($db, $profile, 'Deleted Media', 'media', $targetId);
            writeDb($db);
            echo json_encode(['ok' => true]);
            exit;
        }
    }
    http_response_code(404);
    echo json_encode(['error' => 'Not found.']);
    exit;
}

// Enquiries Admin
if ($route === '/admin/enquiries' && $method === 'GET') {
    $db = readDb();
    $profile = requireAuth($db);
    requirePermission($profile, 'enquiries.manage');
    echo json_encode(['items' => $db['enquiries']]);
    exit;
}

if (preg_match('#^/admin/enquiries/([^/]+)$#', $route, $m)) {
    $db = readDb();
    $profile = requireAuth($db);
    requirePermission($profile, 'enquiries.manage');
    $eid = $m[1];

    if ($method === 'GET') {
        foreach ($db['enquiries'] as $e) {
            if ($e['id'] === $eid) {
                $notes = array_values(array_filter($db['enquiry_notes'], fn($n) => $n['enquiry_id'] === $eid));
                $acts = array_values(array_filter($db['enquiry_activities'], fn($a) => $a['enquiry_id'] === $eid));
                $staff = array_values(array_map(fn($u) => ['id' => $u['id'], 'full_name' => $u['full_name']], array_filter($db['users'], fn($u) => $u['is_active'])));
                echo json_encode(['enquiry' => $e, 'notes' => $notes, 'activities' => $acts, 'staff' => $staff]);
                exit;
            }
        }
        http_response_code(404);
        echo json_encode(['error' => 'Not found.']);
        exit;
    }

    if ($method === 'PUT') {
        $body = jsonBody();
        $actionLabel = $body['actionLabel'] ?? 'Updated Enquiry';
        unset($body['actionLabel']);
        foreach ($db['enquiries'] as &$e) {
            if ($e['id'] === $eid) {
                $e = array_merge($e, $body, ['updated_at' => nowIso()]);
                array_unshift($db['enquiry_activities'], ['id' => uuid4(), 'enquiry_id' => $eid, 'actor_id' => $profile['id'], 'action' => $actionLabel, 'created_at' => nowIso()]);
                logActivity($db, $profile, $actionLabel, 'enquiry', $eid, $body);
                writeDb($db);
                echo json_encode(['enquiry' => $e]);
                exit;
            }
        }
    }
}

if (preg_match('#^/admin/enquiries/([^/]+)/notes$#', $route, $m) && $method === 'POST') {
    $db = readDb();
    $profile = requireAuth($db);
    requirePermission($profile, 'enquiries.manage');
    $eid = $m[1];
    $body = jsonBody();
    $noteText = trim($body['note'] ?? '');
    if (!$noteText) {
        http_response_code(400);
        echo json_encode(['error' => 'Note text is required.']);
        exit;
    }
    $note = ['id' => uuid4(), 'enquiry_id' => $eid, 'author_id' => $profile['id'], 'author_name' => $profile['full_name'], 'note' => $noteText, 'created_at' => nowIso()];
    array_unshift($db['enquiry_notes'], $note);
    array_unshift($db['enquiry_activities'], ['id' => uuid4(), 'enquiry_id' => $eid, 'actor_id' => $profile['id'], 'action' => 'Internal Note Added', 'created_at' => nowIso()]);
    writeDb($db);
    http_response_code(201);
    echo json_encode(['note' => $note]);
    exit;
}

// Settings, Users, Roles, Activity Logs, Profile
if ($route === '/admin/settings') {
    $db = readDb();
    $profile = requireAuth($db);
    requirePermission($profile, 'settings.manage');
    if ($method === 'GET') {
        echo json_encode(['settings' => $db['website_settings']]);
        exit;
    }
    if ($method === 'PUT') {
        $db['website_settings'] = array_merge($db['website_settings'], jsonBody(), ['updated_at' => nowIso()]);
        logActivity($db, $profile, 'Updated Website Settings', 'settings');
        writeDb($db);
        echo json_encode(['settings' => $db['website_settings']]);
        exit;
    }
}

if ($route === '/admin/users') {
    $db = readDb();
    $profile = requireAuth($db);
    requirePermission($profile, 'users.manage');
    if ($method === 'GET') {
        $users = array_map(fn($u) => buildProfile($u, $db), $db['users']);
        echo json_encode(['users' => $users, 'roles' => $db['roles']]);
        exit;
    }
    if ($method === 'POST') {
        $body = jsonBody();
        $fullName = trim($body['full_name'] ?? '');
        $email = strtolower(trim($body['email'] ?? ''));
        $pass = (string)($body['password'] ?? '');
        $roleId = $body['role_id'] ?? 'role-editor';
        if (!$fullName || !$email || strlen($pass) < 8) {
            http_response_code(400);
            echo json_encode(['error' => 'Name, email, and password (min 8 chars) are required.']);
            exit;
        }
        $newUser = [
            'id' => uuid4(),
            'full_name' => $fullName,
            'email' => $email,
            'password_hash' => password_hash($pass, PASSWORD_BCRYPT),
            'role_id' => $roleId,
            'is_active' => true,
            'last_login_at' => null,
            'created_at' => nowIso(),
            'updated_at' => nowIso(),
        ];
        array_unshift($db['users'], $newUser);
        logActivity($db, $profile, 'Created Admin User', 'profile', $newUser['id'], ['email' => $email]);
        writeDb($db);
        http_response_code(201);
        echo json_encode(['user' => buildProfile($newUser, $db)]);
        exit;
    }
}

if (preg_match('#^/admin/users/([^/]+)$#', $route, $m) && $method === 'PUT') {
    $db = readDb();
    $profile = requireAuth($db);
    requirePermission($profile, 'users.manage');
    $uid = $m[1];
    $body = jsonBody();
    foreach ($db['users'] as &$u) {
        if ($u['id'] === $uid) {
            if (isset($body['role_id'])) $u['role_id'] = $body['role_id'];
            if (isset($body['is_active'])) $u['is_active'] = (bool)$body['is_active'];
            $u['updated_at'] = nowIso();
            logActivity($db, $profile, 'Updated Admin User', 'profile', $uid);
            writeDb($db);
            echo json_encode(['user' => buildProfile($u, $db)]);
            exit;
        }
    }
}

if ($route === '/admin/roles' && $method === 'GET') {
    $db = readDb();
    $profile = requireAuth($db);
    requirePermission($profile, 'users.manage');
    echo json_encode(['roles' => $db['roles']]);
    exit;
}

if ($route === '/admin/activity-logs' && $method === 'GET') {
    $db = readDb();
    $profile = requireAuth($db);
    requirePermission($profile, 'users.manage');
    echo json_encode(['logs' => array_slice($db['activity_logs'], 0, 150)]);
    exit;
}

if ($route === '/admin/profile' && $method === 'PUT') {
    $db = readDb();
    $profile = requireAuth($db);
    $body = jsonBody();
    $fullName = trim($body['full_name'] ?? '');
    if (!$fullName) {
        http_response_code(400);
        echo json_encode(['error' => 'Full name is required.']);
        exit;
    }
    foreach ($db['users'] as &$u) {
        if ($u['id'] === $profile['id']) {
            $u['full_name'] = $fullName;
            $u['updated_at'] = nowIso();
            writeDb($db);
            echo json_encode(['profile' => buildProfile($u, $db)]);
            exit;
        }
    }
}

http_response_code(404);
echo json_encode(['error' => 'API endpoint not found.']);
