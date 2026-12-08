import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import { readDb, writeDb } from './store.js';
import { buildProfile, requireAuth, requirePermission, signToken } from './auth.js';

const app = express();
const PORT = Number(process.env.PORT || 3001);
const UPLOADS_ROOT = path.resolve(process.cwd(), 'server', 'uploads');
const DIST_DIR = path.resolve(process.cwd(), 'dist');

if (!fs.existsSync(UPLOADS_ROOT)) {
  fs.mkdirSync(UPLOADS_ROOT, { recursive: true });
}

app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use('/uploads', express.static(UPLOADS_ROOT));

function logActivity(db, user, action, entity_type, entity_id = null, metadata = {}) {
  db.activity_logs.unshift({
    id: crypto.randomUUID(),
    actor_id: user?.id || null,
    actor_email: user?.email || 'System',
    action,
    entity_type,
    entity_id,
    metadata,
    created_at: new Date().toISOString(),
  });
  if (db.activity_logs.length > 500) {
    db.activity_logs = db.activity_logs.slice(0, 500);
  }
}

// ============================================================================
// 1. HEALTH & AUTH ROUTES
// ============================================================================
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, hosting: 'Hostinger Node.js', timestamp: new Date().toISOString() });
});

app.post('/api/analytics/track', (req, res) => {
  const pathStr = String(req.body?.path || '/').slice(0, 200);
  if (pathStr.startsWith('/admin')) return res.json({ ok: true });
  const db = readDb();
  if (!Array.isArray(db.analytics_events)) db.analytics_events = [];
  db.analytics_events.unshift({
    id: crypto.randomUUID(),
    path: pathStr || '/',
    referrer: String(req.body?.referrer || '').slice(0, 250) || 'Direct',
    device: req.body?.device === 'Mobile' ? 'Mobile' : 'Desktop',
    created_at: new Date().toISOString(),
  });
  if (db.analytics_events.length > 2000) db.analytics_events = db.analytics_events.slice(0, 2000);
  writeDb(db);
  res.json({ ok: true });
});

app.get('/api/admin/analytics', requireAuth, (_req, res) => {
  const db = readDb();
  res.json({
    events: db.analytics_events || [],
    ga_measurement_id: db.website_settings?.ga_measurement_id || '',
    ga_embed_url: db.website_settings?.ga_embed_url || '',
  });
});

app.post('/api/auth/login', (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const db = readDb();
  const user = db.users.find((u) => u.email.toLowerCase() === email);
  if (!user || !user.is_active || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  user.last_login_at = new Date().toISOString();
  const profile = buildProfile(user, db);
  logActivity(db, profile, 'User Login', 'auth', user.id);
  writeDb(db);

  res.json({ token: signToken(user), profile });
});

app.get('/api/auth/me', requireAuth, (req, res) => {
  res.json({ profile: req.user });
});

app.post('/api/auth/change-password', requireAuth, (req, res) => {
  const currentPassword = String(req.body?.currentPassword || '');
  const newPassword = String(req.body?.newPassword || '');
  if (newPassword.length < 8) {
    return res.status(400).json({ error: 'New password must be at least 8 characters.' });
  }

  const db = readDb();
  const user = db.users.find((u) => u.id === req.user.id);
  if (!user || !bcrypt.compareSync(currentPassword, user.password_hash)) {
    return res.status(400).json({ error: 'Current password is incorrect.' });
  }

  user.password_hash = bcrypt.hashSync(newPassword, 10);
  user.updated_at = new Date().toISOString();
  logActivity(db, req.user, 'Changed Password', 'auth', user.id);
  writeDb(db);
  res.json({ ok: true });
});

// ============================================================================
// 2. PUBLIC WEBSITE ENDPOINTS (Published content + Enquiry intake)
// ============================================================================
app.get('/api/public/bootstrap', (_req, res) => {
  const db = readDb();
  const nowTs = Date.now();

  const publishedServices = db.services
    .filter((s) => s.status === 'published' && !s.deleted_at)
    .sort((a, b) => (a.display_order || 0) - (b.display_order || 0));

  const publishedIndustries = db.industries
    .filter((i) => i.status === 'published' && !i.deleted_at)
    .sort((a, b) => (a.display_order || 0) - (b.display_order || 0));

  const publishedFrameworks = db.regulatory_frameworks
    .filter((f) => f.status === 'published' && !f.deleted_at)
    .sort((a, b) => (a.display_order || 0) - (b.display_order || 0));

  const publishedArticles = db.articles
    .filter(
      (a) =>
        a.status === 'published' &&
        !a.deleted_at &&
        (!a.published_at || new Date(a.published_at).getTime() <= nowTs)
    )
    .map((a) => {
      const cat = db.article_categories.find((c) => c.id === a.category_id);
      return { ...a, category_name: cat?.name || 'Regulatory Affairs' };
    })
    .sort((a, b) => new Date(b.published_at || 0).getTime() - new Date(a.published_at || 0).getTime());

  const publishedPages = db.pages.filter((p) => p.status === 'published' && !p.deleted_at);

  res.json({
    settings: db.website_settings,
    pages: publishedPages,
    services: publishedServices,
    industries: publishedIndustries,
    frameworks: publishedFrameworks,
    articles: publishedArticles,
  });
});

app.post('/api/enquiries', (req, res) => {
  const body = req.body || {};

  // Anti-spam honeypot
  if (body.website && String(body.website).trim().length > 0) {
    return res.json({ ok: true });
  }

  const full_name = String(body.fullName || '').trim();
  const company_name = String(body.companyName || '').trim();
  const business_email = String(body.businessEmail || '').trim();
  const phone_number = String(body.contactNumber || '').trim();
  const country = String(body.country || '').trim();
  const company_type = String(body.companyType || '').trim();
  const service_required = String(body.serviceRequired || '').trim();
  const product_type = String(body.productType || '').trim();
  const message = String(body.message || '').trim();
  const source = String(body.source || 'Consultation Form').trim();

  if (!full_name || !company_name || !business_email || !phone_number || !country || !service_required || message.length < 10) {
    return res.status(400).json({ error: 'Please complete all required fields.' });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(business_email)) {
    return res.status(400).json({ error: 'Invalid business email address.' });
  }

  const db = readDb();
  const id = crypto.randomUUID();
  const reference_code = `ENQ-${id.slice(0, 8).toUpperCase()}`;
  const ts = new Date().toISOString();

  db.enquiries.unshift({
    id,
    reference_code,
    full_name,
    company_name,
    business_email,
    phone_number,
    country,
    company_type: company_type || null,
    service_required,
    product_type: product_type || null,
    message,
    source,
    status: 'New',
    priority: 'Medium',
    assigned_to: null,
    follow_up_date: null,
    submitted_at: ts,
    updated_at: ts,
  });

  db.enquiry_activities.unshift({
    id: crypto.randomUUID(),
    enquiry_id: id,
    actor_id: null,
    action: 'Enquiry Submitted',
    details: { source, service_required },
    created_at: ts,
  });

  writeDb(db);
  res.status(201).json({ ok: true, referenceCode: reference_code });
});

// ============================================================================
// 3. ADMIN DASHBOARD
// ============================================================================
app.get('/api/admin/dashboard', requireAuth, (_req, res) => {
  const db = readDb();
  const enquiries = db.enquiries;
  const stats = {
    totalEnquiries: enquiries.length,
    newEnquiries: enquiries.filter((e) => e.status === 'New').length,
    pendingEnquiries: enquiries.filter((e) =>
      ['Under Review', 'Contacted', 'In Discussion', 'Qualified'].includes(e.status)
    ).length,
    convertedLeads: enquiries.filter((e) => e.status === 'Converted').length,
    publishedArticles: db.articles.filter((a) => a.status === 'published' && !a.deleted_at).length,
    totalServices: db.services.filter((s) => !s.deleted_at).length,
    totalPages: db.pages.filter((p) => !p.deleted_at).length,
    adminUsers: db.users.filter((u) => u.is_active).length,
  };

  res.json({
    stats,
    enquiries,
    recentActivities: db.activity_logs.slice(0, 10),
  });
});

// ============================================================================
// 4. ADMIN CRUD: PAGES, SERVICES, INDUSTRIES, FRAMEWORKS, ARTICLES, TAXONOMY
// ============================================================================
function registerCrudRoutes(basePath, collectionKey, permission, entityType) {
  app.get(basePath, requireAuth, requirePermission(permission), (_req, res) => {
    const db = readDb();
    const list = (db[collectionKey] || []).filter((item) => !item.deleted_at);
    res.json({ items: list });
  });

  app.get(`${basePath}/:id`, requireAuth, requirePermission(permission), (req, res) => {
    const db = readDb();
    const item = (db[collectionKey] || []).find((i) => i.id === req.params.id && !i.deleted_at);
    if (!item) return res.status(404).json({ error: 'Not found.' });
    res.json({ item });
  });

  app.post(basePath, requireAuth, requirePermission(permission), (req, res) => {
    const db = readDb();
    const item = {
      ...req.body,
      id: crypto.randomUUID(),
      deleted_at: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    db[collectionKey].unshift(item);
    logActivity(db, req.user, `Created ${entityType}`, entityType, item.id, {
      title: item.title || item.name || item.code,
    });
    writeDb(db);
    res.status(201).json({ item });
  });

  app.put(`${basePath}/:id`, requireAuth, requirePermission(permission), (req, res) => {
    const db = readDb();
    const idx = (db[collectionKey] || []).findIndex((i) => i.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Not found.' });

    db[collectionKey][idx] = {
      ...db[collectionKey][idx],
      ...req.body,
      id: req.params.id,
      updated_at: new Date().toISOString(),
    };
    logActivity(db, req.user, `Updated ${entityType}`, entityType, req.params.id, {
      title: db[collectionKey][idx].title || db[collectionKey][idx].name || db[collectionKey][idx].code,
    });
    writeDb(db);
    res.json({ item: db[collectionKey][idx] });
  });

  app.delete(`${basePath}/:id`, requireAuth, requirePermission(permission), (req, res) => {
    const db = readDb();
    const idx = (db[collectionKey] || []).findIndex((i) => i.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Not found.' });

    db[collectionKey][idx].deleted_at = new Date().toISOString();
    logActivity(db, req.user, `Deleted ${entityType}`, entityType, req.params.id);
    writeDb(db);
    res.json({ ok: true });
  });
}

registerCrudRoutes('/api/admin/pages', 'pages', 'pages.manage', 'page');
registerCrudRoutes('/api/admin/services', 'services', 'services.manage', 'service');
registerCrudRoutes('/api/admin/industries', 'industries', 'industries.manage', 'industry');
registerCrudRoutes('/api/admin/frameworks', 'regulatory_frameworks', 'frameworks.manage', 'framework');
registerCrudRoutes('/api/admin/articles', 'articles', 'articles.manage', 'article');
registerCrudRoutes('/api/admin/categories', 'article_categories', 'articles.manage', 'category');
registerCrudRoutes('/api/admin/tags', 'article_tags', 'articles.manage', 'tag');

// ============================================================================
// 5. MEDIA LIBRARY (Hostinger Local Disk Storage via Multer)
// ============================================================================
const uploadStorage = multer.diskStorage({
  destination: (req, _file, cb) => {
    const folder = ['website', 'services', 'articles', 'industries', 'documents', 'branding'].includes(req.body?.folder)
      ? req.body.folder
      : 'website';
    const dest = path.join(UPLOADS_ROOT, folder);
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    cb(null, dest);
  },
  filename: (_req, file, cb) => {
    const safe = `${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    cb(null, safe);
  },
});

const upload = multer({
  storage: uploadStorage,
  limits: { fileSize: 10 * 1024 * 1024 },
});

app.get('/api/admin/media', requireAuth, requirePermission('media.manage'), (_req, res) => {
  const db = readDb();
  res.json({ items: db.media_assets });
});

app.post(
  '/api/admin/media',
  requireAuth,
  requirePermission('media.manage'),
  upload.single('file'),
  (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded.' });
    const folder = ['website', 'services', 'articles', 'industries', 'documents', 'branding'].includes(req.body?.folder)
      ? req.body.folder
      : 'website';

    const public_url = `/uploads/${folder}/${req.file.filename}`;
    const db = readDb();
    const asset = {
      id: crypto.randomUUID(),
      file_name: req.file.originalname,
      storage_path: `${folder}/${req.file.filename}`,
      public_url,
      folder,
      mime_type: req.file.mimetype,
      size_bytes: req.file.size,
      alt_text: req.file.originalname.replace(/\.[^.]+$/, ''),
      uploaded_by: req.user.id,
      created_at: new Date().toISOString(),
    };
    db.media_assets.unshift(asset);
    logActivity(db, req.user, 'Uploaded Media', 'media', asset.id, { fileName: asset.file_name });
    writeDb(db);
    res.status(201).json({ item: asset });
  }
);

app.delete('/api/admin/media/:id', requireAuth, requirePermission('media.manage'), (req, res) => {
  const db = readDb();
  const idx = db.media_assets.findIndex((m) => m.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Media asset not found.' });

  const asset = db.media_assets[idx];
  const fullPath = path.join(UPLOADS_ROOT, asset.storage_path);
  if (fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
  }
  db.media_assets.splice(idx, 1);
  logActivity(db, req.user, 'Deleted Media', 'media', req.params.id, { fileName: asset.file_name });
  writeDb(db);
  res.json({ ok: true });
});

// ============================================================================
// 6. ENQUIRY & LEAD MANAGEMENT
// ============================================================================
app.get('/api/admin/enquiries', requireAuth, requirePermission('enquiries.manage'), (_req, res) => {
  const db = readDb();
  res.json({ items: db.enquiries });
});

app.get('/api/admin/enquiries/:id', requireAuth, requirePermission('enquiries.manage'), (req, res) => {
  const db = readDb();
  const enquiry = db.enquiries.find((e) => e.id === req.params.id);
  if (!enquiry) return res.status(404).json({ error: 'Enquiry not found.' });

  const notes = db.enquiry_notes
    .filter((n) => n.enquiry_id === enquiry.id)
    .map((n) => {
      const author = db.users.find((u) => u.id === n.author_id);
      return { ...n, author_name: author?.full_name || 'Admin' };
    });

  const activities = db.enquiry_activities.filter((a) => a.enquiry_id === enquiry.id);
  const staff = db.users
    .filter((u) => u.is_active)
    .map((u) => ({ id: u.id, full_name: u.full_name }));

  res.json({ enquiry, notes, activities, staff });
});

app.put('/api/admin/enquiries/:id', requireAuth, requirePermission('enquiries.manage'), (req, res) => {
  const db = readDb();
  const idx = db.enquiries.findIndex((e) => e.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Enquiry not found.' });

  const { actionLabel, ...patch } = req.body;
  db.enquiries[idx] = {
    ...db.enquiries[idx],
    ...patch,
    updated_at: new Date().toISOString(),
  };

  db.enquiry_activities.unshift({
    id: crypto.randomUUID(),
    enquiry_id: req.params.id,
    actor_id: req.user.id,
    action: actionLabel || 'Enquiry Updated',
    details: patch,
    created_at: new Date().toISOString(),
  });

  logActivity(db, req.user, actionLabel || 'Updated Enquiry', 'enquiry', req.params.id, patch);
  writeDb(db);
  res.json({ enquiry: db.enquiries[idx] });
});

app.post('/api/admin/enquiries/:id/notes', requireAuth, requirePermission('enquiries.manage'), (req, res) => {
  const noteText = String(req.body?.note || '').trim();
  if (!noteText) return res.status(400).json({ error: 'Note text is required.' });

  const db = readDb();
  const ts = new Date().toISOString();
  const note = {
    id: crypto.randomUUID(),
    enquiry_id: req.params.id,
    author_id: req.user.id,
    note: noteText,
    created_at: ts,
  };
  db.enquiry_notes.unshift(note);
  db.enquiry_activities.unshift({
    id: crypto.randomUUID(),
    enquiry_id: req.params.id,
    actor_id: req.user.id,
    action: 'Internal Note Added',
    created_at: ts,
  });
  writeDb(db);
  res.status(201).json({ note });
});

// ============================================================================
// 7. SETTINGS, USERS, ROLES, LOGS & PROFILE
// ============================================================================
app.get('/api/admin/settings', requireAuth, requirePermission('settings.manage'), (_req, res) => {
  const db = readDb();
  res.json({ settings: db.website_settings });
});

app.put('/api/admin/settings', requireAuth, requirePermission('settings.manage'), (req, res) => {
  const db = readDb();
  db.website_settings = {
    ...db.website_settings,
    ...req.body,
    updated_at: new Date().toISOString(),
  };
  logActivity(db, req.user, 'Updated Website Settings', 'settings', db.website_settings.id);
  writeDb(db);
  res.json({ settings: db.website_settings });
});

app.get('/api/admin/users', requireAuth, requirePermission('users.manage'), (_req, res) => {
  const db = readDb();
  const users = db.users.map((u) => buildProfile(u, db));
  res.json({ users, roles: db.roles });
});

app.post('/api/admin/users', requireAuth, requirePermission('users.manage'), (req, res) => {
  const full_name = String(req.body?.full_name || '').trim();
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  const role_id = String(req.body?.role_id || 'role-editor');

  if (!full_name || !email || password.length < 8) {
    return res.status(400).json({ error: 'Name, valid email, and password (min 8 chars) are required.' });
  }

  const db = readDb();
  if (db.users.some((u) => u.email.toLowerCase() === email)) {
    return res.status(409).json({ error: 'An account with this email already exists.' });
  }

  const newUser = {
    id: crypto.randomUUID(),
    full_name,
    email,
    password_hash: bcrypt.hashSync(password, 10),
    role_id,
    is_active: true,
    last_login_at: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  db.users.unshift(newUser);
  logActivity(db, req.user, 'Created Admin User', 'profile', newUser.id, { email });
  writeDb(db);
  res.status(201).json({ user: buildProfile(newUser, db) });
});

app.put('/api/admin/users/:id', requireAuth, requirePermission('users.manage'), (req, res) => {
  const db = readDb();
  const idx = db.users.findIndex((u) => u.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'User not found.' });

  if (typeof req.body.role_id === 'string') db.users[idx].role_id = req.body.role_id;
  if (typeof req.body.is_active === 'boolean') db.users[idx].is_active = req.body.is_active;
  db.users[idx].updated_at = new Date().toISOString();

  logActivity(db, req.user, 'Updated Admin User', 'profile', req.params.id, req.body);
  writeDb(db);
  res.json({ user: buildProfile(db.users[idx], db) });
});

app.get('/api/admin/roles', requireAuth, requirePermission('users.manage'), (_req, res) => {
  const db = readDb();
  res.json({ roles: db.roles });
});

app.get('/api/admin/activity-logs', requireAuth, requirePermission('users.manage'), (_req, res) => {
  const db = readDb();
  res.json({ logs: db.activity_logs.slice(0, 150) });
});

app.put('/api/admin/profile', requireAuth, (req, res) => {
  const full_name = String(req.body?.full_name || '').trim();
  if (!full_name) return res.status(400).json({ error: 'Full name is required.' });

  const db = readDb();
  const user = db.users.find((u) => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found.' });

  user.full_name = full_name;
  user.updated_at = new Date().toISOString();
  writeDb(db);
  res.json({ profile: buildProfile(user, db) });
});

// ============================================================================
// 8. SERVE FRONTEND BUILD (HOSTINGER PRODUCTION)
// ============================================================================
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.use((_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`RelyReg Hostinger server running on http://0.0.0.0:${PORT}`);
});
