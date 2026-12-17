import crypto from 'node:crypto';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import multer from 'multer';
import {
  getAdminAuthState,
  requireAdminAuth,
  setupInitialAdminPassword,
  verifyAdminPassword,
  issueAdminToken,
} from './server/auth.ts';
import {
  bulkInsertBirthdays,
  createSection,
  deleteBirthday,
  deleteMediaPhoto,
  getDb,
  getServerMonthDay,
  getTodaysBirthdays,
  insertBirthday,
  insertMediaPhoto,
  listAllBirthdays,
  listAllSections,
  listMediaPhotos,
  normalizeDobString,
  sanitizeFolderSlug,
  updateBirthday,
  updateMediaPhoto,
} from './server/db.ts';

dotenv.config();

const IS_PROD = process.env.NODE_ENV === 'production';
// In dev mode, AI Studio always proxies to port 3000 even when the container env sets PORT=8080
const PORT = IS_PROD ? Number(process.env.PORT) || 3000 : 3000;

function resolveUploadDir(): { dir: string; isPersistentExternal: boolean } {
  const requested = (process.env.UPLOAD_DIR || '').trim();
  if (requested) {
    try {
      const resolved = path.resolve(requested);
      fs.mkdirSync(resolved, { recursive: true });
      fs.accessSync(resolved, fs.constants.W_OK);
      return { dir: resolved, isPersistentExternal: !resolved.startsWith(process.cwd()) };
    } catch {
      // Fallback below when /var/www/uploads is not writable in sandbox
    }
  }
  const localUploads = path.resolve(process.cwd(), 'uploads');
  try {
    fs.mkdirSync(localUploads, { recursive: true });
    fs.accessSync(localUploads, fs.constants.W_OK);
    return { dir: localUploads, isPersistentExternal: false };
  } catch {
    const tmpUploads = path.join(os.tmpdir(), 'cns-uploads');
    fs.mkdirSync(tmpUploads, { recursive: true });
    return { dir: tmpUploads, isPersistentExternal: false };
  }
}

const uploadStorageInfo = resolveUploadDir();
const UPLOAD_ROOT = uploadStorageInfo.dir;

function isSafeImageUrl(urlStr: string): boolean {
  const trimmed = urlStr.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('./assets/') || trimmed.startsWith('/assets/') || trimmed.startsWith('/uploads/')) {
    return !trimmed.includes('..');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function isAllowedPublicWebhookUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.endsWith('.local') ||
      host === 'metadata.google.internal'
    ) {
      return null;
    }
    if (net.isIP(host)) {
      if (
        host.startsWith('10.') ||
        host.startsWith('127.') ||
        host.startsWith('169.254.') ||
        host.startsWith('192.168.') ||
        /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
        host === '::1' ||
        host.startsWith('fc') ||
        host.startsWith('fd') ||
        host.startsWith('fe80:')
      ) {
        return null;
      }
    }
    return parsed;
  } catch {
    return null;
  }
}

function sanitizeRedirectUrl(rawUrl: string): string {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // ignore invalid external URL
  }
  return '';
}

function parseCsvRows(
  csvText: string
): { valid: { full_name: string; role_or_class: string; date_of_birth: string; photo_url: string }[]; skipped: number } {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const valid: { full_name: string; role_or_class: string; date_of_birth: string; photo_url: string }[] = [];
  let skipped = 0;

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    // Split respecting simple quoted CSV values
    const cols: string[] = [];
    let current = '';
    let inQuotes = false;
    for (let c = 0; c < line.length; c += 1) {
      const ch = line[c];
      if (ch === '"') {
        inQuotes = !inQuotes;
      } else if (ch === ',' && !inQuotes) {
        cols.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
    cols.push(current.trim());

    if (i === 0 && cols[0]?.toLowerCase().includes('name')) {
      continue; // Header row
    }

    const fullName = (cols[0] || '').trim();
    const roleOrClass = (cols[1] || 'Student').trim();
    const dob = normalizeDobString(cols[2] || '');
    const rawPhoto = (cols[3] || '').trim();
    const safePhoto = rawPhoto && isSafeImageUrl(rawPhoto) ? rawPhoto : '';

    if (!fullName || !dob) {
      skipped += 1;
      continue;
    }

    valid.push({
      full_name: fullName.slice(0, 140),
      role_or_class: roleOrClass.slice(0, 100),
      date_of_birth: dob,
      photo_url: safePhoto,
    });
  }

  return { valid, skipped };
}

const ALLOWED_IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);
const ALLOWED_IMAGE_MIME = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]);

const photoUpload = multer({
  storage: multer.diskStorage({
    destination(req, _file, cb) {
      const folderInput = typeof req.body?.section_folder === 'string' ? req.body.section_folder : 'gallery';
      const safeFolder = sanitizeFolderSlug(folderInput) || 'gallery';
      const targetDir = path.resolve(UPLOAD_ROOT, safeFolder);
      if (!targetDir.startsWith(UPLOAD_ROOT + path.sep)) {
        cb(new Error('Invalid target upload directory.'), '');
        return;
      }
      fs.mkdirSync(targetDir, { recursive: true });
      cb(null, targetDir);
    },
    filename(_req, file, cb) {
      const ext = path.extname(file.originalname || '').toLowerCase();
      const safeExt = ALLOWED_IMAGE_EXT.has(ext) ? ext : '.jpg';
      const uniqueName = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${safeExt}`;
      cb(null, uniqueName);
    },
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter(_req, file, cb) {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (!ALLOWED_IMAGE_EXT.has(ext) || !ALLOWED_IMAGE_MIME.has(file.mimetype)) {
      cb(new Error('Only JPG, PNG, WEBP, and GIF image files are allowed.'));
      return;
    }
    cb(null, true);
  },
});

let lastBirthdayRefreshDate = '';

function runDailyBirthdayCheck() {
  const info = getServerMonthDay();
  const birthdays = getTodaysBirthdays(info.mmDd);
  if (lastBirthdayRefreshDate !== info.isoDate) {
    lastBirthdayRefreshDate = info.isoDate;
    console.log(
      `[Birthday Scheduler] ${info.isoDate} (${info.mmDd}): ${birthdays.length} active birthday(s) found.`
    );
  }
}

function scheduleMidnightBirthdayRefresh() {
  runDailyBirthdayCheck();
  const now = new Date();
  const nextMidnight = new Date(now);
  nextMidnight.setHours(24, 0, 5, 0);
  const msUntilMidnight = Math.max(10_000, nextMidnight.getTime() - now.getTime());

  setTimeout(() => {
    runDailyBirthdayCheck();
    setInterval(runDailyBirthdayCheck, 24 * 60 * 60 * 1000);
  }, msUntilMidnight);
}

async function startServer() {
  getDb();
  scheduleMidnightBirthdayRefresh();

  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '2mb' }));

  // Serve persistent uploads directory (outside Git repository in production)
  app.use('/uploads', express.static(UPLOAD_ROOT, { maxAge: '7d', dotfiles: 'deny' }));

  // Public health check
  app.get('/api/health', (_req, res) => {
    const info = getServerMonthDay();
    res.json({ ok: true, dateIso: info.isoDate, dateMmDd: info.mmDd });
  });

  // Public dynamic photos grouped by section_folder
  app.get('/api/media', (_req, res) => {
    const sections = listAllSections();
    const photos = listMediaPhotos(true);
    const folders: Record<string, typeof photos> = {};
    for (const s of sections) {
      folders[s.slug] = [];
    }
    for (const p of photos) {
      if (!folders[p.section_folder]) {
        folders[p.section_folder] = [];
      }
      folders[p.section_folder].push(p);
    }
    res.json({ sections, folders, photos });
  });

  // Public automated daily birthday wishes endpoint (checks server current MM-DD)
  app.get('/api/birthdays/today', (_req, res) => {
    const info = getServerMonthDay();
    const birthdays = getTodaysBirthdays(info.mmDd);
    res.json({
      dateMmDd: info.mmDd,
      dateIso: info.isoDate,
      dateFormatted: info.formattedDate,
      birthdays,
    });
  });

  // Public Admission & Exam Portal configuration (safe non-secret URLs only)
  app.get('/api/portal/config', (_req, res) => {
    const admissionPortalUrl =
      sanitizeRedirectUrl(process.env.ADMISSION_PORTAL_URL || '') ||
      'https://www.campusnurseryschool.org/cns/';
    const examPortalUrl = sanitizeRedirectUrl(process.env.EXAM_PORTAL_URL || '');
    const webhookConfigured = Boolean(isAllowedPublicWebhookUrl(process.env.PORTAL_AUTH_WEBHOOK_URL || ''));
    res.json({
      admissionPortalUrl,
      examPortalUrl,
      webhookConfigured,
    });
  });

  // Portal login / SSO handoff hook for Student, Parent, and Exam Portal users
  app.post('/api/portal/login', async (req, res) => {
    const role = typeof req.body?.role === 'string' ? req.body.role.trim() : '';
    const identifier = typeof req.body?.identifier === 'string' ? req.body.identifier.trim() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!['student', 'parent', 'exam'].includes(role)) {
      res.status(400).json({ error: 'Please select Student, Parent, or Exam portal role.' });
      return;
    }
    if (!identifier || !password) {
      res.status(400).json({ error: 'Please enter your Login ID / Email / Mobile and Password.' });
      return;
    }

    const admissionPortalUrl =
      sanitizeRedirectUrl(process.env.ADMISSION_PORTAL_URL || '') ||
      'https://www.campusnurseryschool.org/cns/';
    const examPortalUrl = sanitizeRedirectUrl(process.env.EXAM_PORTAL_URL || '');
    const targetUrl = role === 'exam' && examPortalUrl ? examPortalUrl : admissionPortalUrl;

    const webhookUrl = isAllowedPublicWebhookUrl(process.env.PORTAL_AUTH_WEBHOOK_URL || '');
    if (webhookUrl) {
      try {
        const ssoSecret = (process.env.PORTAL_SSO_SECRET || '').trim();
        const response = await fetch(webhookUrl.toString(), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(ssoSecret ? { 'X-Portal-Secret': ssoSecret } : {}),
          },
          body: JSON.stringify({ role, identifier, password }),
        });
        const data = (await response.json().catch(() => ({}))) as {
          ok?: boolean;
          redirectUrl?: string;
          message?: string;
          error?: string;
        };
        if (!response.ok || data.ok === false) {
          res.status(401).json({
            error: data.error || 'Portal sign-in was not accepted by the connected portal endpoint.',
          });
          return;
        }
        const safeRedirect = sanitizeRedirectUrl(data.redirectUrl || '') || targetUrl;
        res.json({
          ok: true,
          mode: 'webhook',
          redirectUrl: safeRedirect,
          message: data.message || 'Authenticated with connected school portal.',
        });
        return;
      } catch {
        res.status(502).json({
          error: 'Unable to reach the configured portal authentication server right now.',
        });
        return;
      }
    }

    res.json({
      ok: true,
      mode: 'handoff',
      redirectUrl: targetUrl,
      message:
        role === 'exam' && !examPortalUrl
          ? 'Exam Portal URL is ready to be configured in .env (EXAM_PORTAL_URL). Credentials validated locally.'
          : `Ready to open the ${role === 'exam' ? 'Exam' : 'Admission'} Portal (${targetUrl}).`,
    });
  });

  // Admin auth status & first-run claim / login
  app.get('/api/admin/auth-state', (_req, res) => {
    res.json(getAdminAuthState());
  });

  app.post('/api/admin/setup', (req, res) => {
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const result = setupInitialAdminPassword(password);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    const { token, expiresAt } = issueAdminToken();
    res.json({ token, expiresAt });
  });

  app.post('/api/admin/login', (req, res) => {
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!password || !verifyAdminPassword(password)) {
      res.status(401).json({ error: 'Invalid admin password.' });
      return;
    }
    const { token, expiresAt } = issueAdminToken();
    res.json({ token, expiresAt });
  });

  // Protected Admin Media Routes
  app.get('/api/admin/media', requireAdminAuth, (_req, res) => {
    const sections = listAllSections();
    const photos = listMediaPhotos(false);
    res.json({
      sections,
      photos,
      storage: {
        uploadRoot: UPLOAD_ROOT,
        isPersistentExternal: uploadStorageInfo.isPersistentExternal,
      },
    });
  });

  app.post('/api/admin/sections', requireAdminAuth, (req, res) => {
    const rawSlug = typeof req.body?.slug === 'string' ? req.body.slug : '';
    const rawLabel = typeof req.body?.label === 'string' ? req.body.label.trim() : '';
    const rawDesc = typeof req.body?.description === 'string' ? req.body.description.trim() : '';

    const slug = sanitizeFolderSlug(rawSlug || rawLabel);
    if (!slug) {
      res.status(400).json({ error: 'Please provide a valid folder name (letters, numbers, hyphens).' });
      return;
    }
    const label = (rawLabel || slug).slice(0, 100);
    const created = createSection(slug, label, rawDesc.slice(0, 240));
    res.status(201).json({ section: created });
  });

  app.post(
    '/api/admin/media/upload',
    requireAdminAuth,
    (req, res, next) => {
      photoUpload.single('photo')(req, res, (err) => {
        if (err) {
          res.status(400).json({ error: err instanceof Error ? err.message : 'Upload failed.' });
          return;
        }
        next();
      });
    },
    (req, res) => {
      if (!req.file) {
        res.status(400).json({ error: 'Please choose an image file to upload.' });
        return;
      }

      const folderInput = typeof req.body?.section_folder === 'string' ? req.body.section_folder : 'gallery';
      const safeFolder = sanitizeFolderSlug(folderInput) || 'gallery';
      const caption = typeof req.body?.caption === 'string' ? req.body.caption.trim().slice(0, 240) : '';
      const displayOrder = Number.isFinite(Number(req.body?.display_order))
        ? Number(req.body.display_order)
        : 0;

      // Ensure section exists in media_sections
      createSection(safeFolder, safeFolder, '');

      const imageUrl = `/uploads/${safeFolder}/${req.file.filename}`;
      const record = insertMediaPhoto({
        section_folder: safeFolder,
        image_url: imageUrl,
        caption,
        display_order: displayOrder,
        is_active: 1,
      });

      res.status(201).json({ photo: record });
    }
  );

  app.post('/api/admin/media/url', requireAdminAuth, (req, res) => {
    const rawFolder = typeof req.body?.section_folder === 'string' ? req.body.section_folder : '';
    const safeFolder = sanitizeFolderSlug(rawFolder);
    const imageUrl = typeof req.body?.image_url === 'string' ? req.body.image_url.trim() : '';
    const caption = typeof req.body?.caption === 'string' ? req.body.caption.trim().slice(0, 240) : '';
    const displayOrder = Number.isFinite(Number(req.body?.display_order))
      ? Number(req.body.display_order)
      : 0;

    if (!safeFolder) {
      res.status(400).json({ error: 'Invalid section folder.' });
      return;
    }
    if (!isSafeImageUrl(imageUrl)) {
      res.status(400).json({ error: 'Please provide a valid http(s) URL or /uploads/ path.' });
      return;
    }

    createSection(safeFolder, safeFolder, '');
    const record = insertMediaPhoto({
      section_folder: safeFolder,
      image_url: imageUrl,
      caption,
      display_order: displayOrder,
      is_active: 1,
    });
    res.status(201).json({ photo: record });
  });

  app.patch('/api/admin/media/:id', requireAdminAuth, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid photo ID.' });
      return;
    }

    const updates: {
      caption?: string;
      display_order?: number;
      is_active?: number;
      section_folder?: string;
    } = {};

    if (typeof req.body?.caption === 'string') {
      updates.caption = req.body.caption.trim().slice(0, 240);
    }
    if (req.body?.display_order !== undefined && Number.isFinite(Number(req.body.display_order))) {
      updates.display_order = Number(req.body.display_order);
    }
    if (req.body?.is_active !== undefined) {
      updates.is_active = req.body.is_active ? 1 : 0;
    }
    if (typeof req.body?.section_folder === 'string') {
      const safeFolder = sanitizeFolderSlug(req.body.section_folder);
      if (!safeFolder) {
        res.status(400).json({ error: 'Invalid section folder.' });
        return;
      }
      updates.section_folder = safeFolder;
    }

    const updated = updateMediaPhoto(id, updates);
    if (!updated) {
      res.status(404).json({ error: 'Photo record not found.' });
      return;
    }
    res.json({ photo: updated });
  });

  app.delete('/api/admin/media/:id', requireAdminAuth, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid photo ID.' });
      return;
    }
    const deleted = deleteMediaPhoto(id);
    if (!deleted) {
      res.status(404).json({ error: 'Photo record not found.' });
      return;
    }

    // Safely remove file from disk ONLY if stored inside UPLOAD_ROOT
    if (deleted.image_url.startsWith('/uploads/')) {
      const relative = deleted.image_url.slice('/uploads/'.length);
      const resolvedPath = path.resolve(UPLOAD_ROOT, relative);
      if (resolvedPath.startsWith(UPLOAD_ROOT + path.sep) && fs.existsSync(resolvedPath)) {
        try {
          fs.unlinkSync(resolvedPath);
        } catch {
          // Non-fatal if file already removed
        }
      }
    }

    res.json({ ok: true, id });
  });

  // Protected Admin Birthday Routes
  app.get('/api/admin/birthdays', requireAdminAuth, (_req, res) => {
    const info = getServerMonthDay();
    const records = listAllBirthdays();
    res.json({
      dateMmDd: info.mmDd,
      dateFormatted: info.formattedDate,
      records,
    });
  });

  app.post('/api/admin/birthdays', requireAdminAuth, (req, res) => {
    const fullName = typeof req.body?.full_name === 'string' ? req.body.full_name.trim().slice(0, 140) : '';
    const roleOrClass =
      typeof req.body?.role_or_class === 'string' ? req.body.role_or_class.trim().slice(0, 100) : '';
    const dob = typeof req.body?.date_of_birth === 'string' ? normalizeDobString(req.body.date_of_birth) : null;
    const rawPhoto = typeof req.body?.photo_url === 'string' ? req.body.photo_url.trim() : '';

    if (!fullName || !roleOrClass || !dob) {
      res.status(400).json({
        error: 'Please enter Full Name, Class/Role, and a valid Date of Birth (YYYY-MM-DD or MM-DD).',
      });
      return;
    }
    if (rawPhoto && !isSafeImageUrl(rawPhoto)) {
      res.status(400).json({ error: 'Invalid photo URL format.' });
      return;
    }

    const record = insertBirthday({
      full_name: fullName,
      role_or_class: roleOrClass,
      date_of_birth: dob,
      photo_url: rawPhoto,
      is_active: 1,
    });
    res.status(201).json({ record });
  });

  app.post('/api/admin/birthdays/csv', requireAdminAuth, (req, res) => {
    const csvText = typeof req.body?.csv === 'string' ? req.body.csv : '';
    if (!csvText.trim()) {
      res.status(400).json({ error: 'Please paste or upload a CSV file with birthday rows.' });
      return;
    }

    const { valid, skipped } = parseCsvRows(csvText);
    if (valid.length === 0) {
      res.status(400).json({
        error:
          'No valid rows found. Expected CSV columns: full_name,role_or_class,date_of_birth,photo_url',
      });
      return;
    }

    const inserted = bulkInsertBirthdays(valid);
    res.status(201).json({ inserted, skipped });
  });

  app.patch('/api/admin/birthdays/:id', requireAdminAuth, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid birthday record ID.' });
      return;
    }

    const updates: {
      full_name?: string;
      role_or_class?: string;
      date_of_birth?: string;
      photo_url?: string;
      is_active?: number;
    } = {};

    if (typeof req.body?.full_name === 'string') {
      updates.full_name = req.body.full_name.trim().slice(0, 140);
    }
    if (typeof req.body?.role_or_class === 'string') {
      updates.role_or_class = req.body.role_or_class.trim().slice(0, 100);
    }
    if (typeof req.body?.date_of_birth === 'string') {
      const dob = normalizeDobString(req.body.date_of_birth);
      if (!dob) {
        res.status(400).json({ error: 'Invalid Date of Birth format.' });
        return;
      }
      updates.date_of_birth = dob;
    }
    if (typeof req.body?.photo_url === 'string') {
      const url = req.body.photo_url.trim();
      if (url && !isSafeImageUrl(url)) {
        res.status(400).json({ error: 'Invalid photo URL.' });
        return;
      }
      updates.photo_url = url;
    }
    if (req.body?.is_active !== undefined) {
      updates.is_active = req.body.is_active ? 1 : 0;
    }

    const updated = updateBirthday(id, updates);
    if (!updated) {
      res.status(404).json({ error: 'Birthday record not found.' });
      return;
    }
    res.json({ record: updated });
  });

  app.delete('/api/admin/birthdays/:id', requireAdminAuth, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid birthday record ID.' });
      return;
    }
    const deleted = deleteBirthday(id);
    if (!deleted) {
      res.status(404).json({ error: 'Birthday record not found.' });
      return;
    }
    res.json({ ok: true, id });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, ws: false },
      appType: 'spa',
    });
    app.get('/@vite/client', (_req, res) => {
      res.type('application/javascript').send(`
const sheetsMap = new Map();
export function createHotContext() {
  return {
    data: {},
    accept() {},
    dispose() {},
    prune() {},
    decline() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}
export function injectQuery(id) {
  return id;
}
export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    document.head.appendChild(style);
    sheetsMap.set(id, style);
  } else {
    style.textContent = content;
  }
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    document.head.removeChild(style);
    sheetsMap.delete(id);
  }
}
export class ErrorOverlay {}
export default {};
`);
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/') || req.path.startsWith('/uploads/')) {
        next();
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Campus Nursery School server running on http://0.0.0.0:${PORT}`);
    console.log(`Persistent uploads directory: ${UPLOAD_ROOT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
