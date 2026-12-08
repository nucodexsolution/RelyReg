import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { readDb } from './store.js';

const SECRET_FILE = path.resolve(process.cwd(), 'server', 'data', '.jwt-secret');

function getJwtSecret() {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
  const dir = path.dirname(SECRET_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(SECRET_FILE)) {
    fs.writeFileSync(SECRET_FILE, crypto.randomBytes(48).toString('hex'), 'utf8');
  }
  return fs.readFileSync(SECRET_FILE, 'utf8').trim();
}

export function signToken(user) {
  return jwt.sign({ sub: user.id, email: user.email }, getJwtSecret(), { expiresIn: '7d' });
}

export function buildProfile(user, db) {
  const role = db.roles.find((r) => r.id === user.role_id) || null;
  return {
    id: user.id,
    full_name: user.full_name,
    email: user.email,
    role_id: user.role_id,
    role_name: role?.name || null,
    role_label: role?.label || null,
    is_active: user.is_active,
    permissions: role?.permissions || [],
  };
}

export function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) {
    return res.status(401).json({ error: 'Authentication required.' });
  }

  try {
    const payload = jwt.verify(token, getJwtSecret());
    const db = readDb();
    const user = db.users.find((u) => u.id === payload.sub && u.is_active);
    if (!user) {
      return res.status(401).json({ error: 'Account inactive or not found.' });
    }
    req.user = buildProfile(user, db);
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired session token.' });
  }
}

export function requirePermission(permission) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized.' });
    if (req.user.role_name === 'super_admin' || req.user.permissions.includes(permission)) {
      return next();
    }
    return res.status(403).json({ error: 'Insufficient permissions for this action.' });
  };
}
