import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { getDb } from './db.ts';

const EPHEMERAL_FALLBACK_SECRET = crypto.randomBytes(32).toString('hex');

function getSessionSecret(): string {
  const envSecret = (process.env.SESSION_SECRET || '').trim();
  return envSecret || EPHEMERAL_FALLBACK_SECRET;
}

function getEnvAdminPassword(): string {
  return (process.env.ADMIN_PASSWORD || '').trim();
}

function hashPasswordScrypt(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPasswordScrypt(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const expectedBuf = Buffer.from(keyHex, 'hex');
  const actualBuf = crypto.scryptSync(password, salt, 64);
  if (expectedBuf.length !== actualBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

function constantTimeStringMatch(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function getAdminAuthState(): {
  needsSetup: boolean;
  envPasswordConfigured: boolean;
} {
  const envPassword = getEnvAdminPassword();
  if (envPassword) {
    return { needsSetup: false, envPasswordConfigured: true };
  }
  const db = getDb();
  const row = db.prepare('SELECT id FROM admin_credentials WHERE id = 1').get() as
    | { id: number }
    | undefined;
  return { needsSetup: !row, envPasswordConfigured: false };
}

export function setupInitialAdminPassword(password: string): { ok: boolean; error?: string } {
  if (getEnvAdminPassword()) {
    return { ok: false, error: 'Admin password is already managed by server environment configuration.' };
  }
  if (password.length < 8) {
    return { ok: false, error: 'Please choose an admin password of at least 8 characters.' };
  }

  const db = getDb();
  const hash = hashPasswordScrypt(password);
  const res = db
    .prepare('INSERT OR IGNORE INTO admin_credentials (id, password_hash) VALUES (1, ?)')
    .run(hash);

  if (res.changes === 0) {
    return { ok: false, error: 'Admin password has already been initialized.' };
  }
  return { ok: true };
}

export function verifyAdminPassword(password: string): boolean {
  const envPassword = getEnvAdminPassword();
  if (envPassword) {
    return constantTimeStringMatch(password, envPassword);
  }
  const db = getDb();
  const row = db
    .prepare('SELECT password_hash FROM admin_credentials WHERE id = 1')
    .get() as { password_hash: string } | undefined;
  if (!row) return false;
  return verifyPasswordScrypt(password, row.password_hash);
}

export function issueAdminToken(): { token: string; expiresAt: number } {
  const expiresAt = Date.now() + 8 * 60 * 60 * 1000;
  const payload = Buffer.from(
    JSON.stringify({ role: 'admin', exp: expiresAt, nonce: crypto.randomBytes(8).toString('hex') }),
    'utf8'
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('base64url');
  return { token: `${payload}.${sig}`, expiresAt };
}

export function verifyAdminToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig) return false;
  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('base64url');
  if (!constantTimeStringMatch(sig, expectedSig)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return parsed.role === 'admin' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization || '';
  const match = /^Bearer\s+(.+)$/i.exec(authHeader);
  const token = match ? match[1].trim() : '';
  if (!token || !verifyAdminToken(token)) {
    res.status(401).json({ error: 'Unauthorized. Please sign in to the Admin Panel.' });
    return;
  }
  next();
}
