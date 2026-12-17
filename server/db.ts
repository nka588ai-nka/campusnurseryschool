import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import Database from 'better-sqlite3';

export interface MediaSectionRecord {
  slug: string;
  label: string;
  description: string;
  created_at: string;
}

export interface MediaPhotoRecord {
  id: number;
  section_folder: string;
  image_url: string;
  caption: string;
  display_order: number;
  is_active: number;
  created_at: string;
}

export interface StudentBirthdayRecord {
  id: number;
  full_name: string;
  role_or_class: string;
  date_of_birth: string;
  photo_url: string;
  is_active: number;
  created_at: string;
}

const DEFAULT_SECTIONS: { slug: string; label: string; description: string }[] = [
  {
    slug: 'front-page',
    label: 'Front Page Carousel (front-page)',
    description: 'Hero carousel images featured on the main Campus Nursery School landing page.',
  },
  {
    slug: 'gallery',
    label: 'School Photo Gallery (gallery)',
    description: 'Celebrations, Active Learning, and Community Visits & Demonstrations photos.',
  },
  {
    slug: 'nursery',
    label: 'Nursery Class (nursery)',
    description: 'Photos displayed on the Nursery class page and class highlight card.',
  },
  {
    slug: 'playgroup',
    label: 'Play Group / Phulwari (playgroup)',
    description: 'Photos displayed on the Play Group (Phulwari) class page.',
  },
  {
    slug: 'kg',
    label: 'KG Class (kg)',
    description: 'Photos displayed on the KG class page.',
  },
  {
    slug: 'prep',
    label: 'Prep Class (prep)',
    description: 'Photos displayed on the Prep class page.',
  },
  {
    slug: 'campus',
    label: 'Building & Infrastructure (campus)',
    description: 'Campus lawns, swings, activity rooms, and nature garden photos.',
  },
];

/** Initial verified school photos from /public/assets/images/* */
const INITIAL_MEDIA_SEED: {
  section_folder: string;
  image_url: string;
  caption: string;
  display_order: number;
}[] = [
  {
    section_folder: 'front-page',
    image_url: './assets/images/gallery/celebrations-1.jpg',
    caption: 'Annual Function & Cultural Showcase',
    display_order: 1,
  },
  {
    section_folder: 'front-page',
    image_url: './assets/images/hero/campus-building-collage.jpg',
    caption: 'School Building, Jungle Gym & Outdoor Swings',
    display_order: 2,
  },
  {
    section_folder: 'front-page',
    image_url: './assets/images/hero/outdoor-hula-hoops.jpg',
    caption: 'Open Green Lawn & Outdoor Play Area',
    display_order: 3,
  },
  {
    section_folder: 'front-page',
    image_url: '/assets/aistudio/DSC_7907_ebc53116.JPG',
    caption: 'Indoor Yoga, Meditation & Mindfulness Session',
    display_order: 4,
  },
  {
    section_folder: 'front-page',
    image_url: '/assets/aistudio/CNS-0-2023-11-05-21-08-33_4d391f0f.jpg',
    caption: 'Annual Function Faculty & Staff Group',
    display_order: 5,
  },
  {
    section_folder: 'front-page',
    image_url: '/assets/aistudio/DSC_7840_30106712.JPG',
    caption: 'Morning Assembly & Prayer on Campus Lawn',
    display_order: 6,
  },
  {
    section_folder: 'front-page',
    image_url: '/assets/aistudio/NUR6-min_ed885655.jpg',
    caption: 'Festive Floral Rangoli & Celebration in Hall',
    display_order: 7,
  },
  {
    section_folder: 'front-page',
    image_url: '/assets/aistudio/DSC_7939_41f46587.JPG',
    caption: 'Outdoor Tyre Play in Front of School Building',
    display_order: 8,
  },
  {
    section_folder: 'front-page',
    image_url: '/assets/aistudio/DSC_8259_ac3c65ac.JPG',
    caption: 'Director & Faculty Team at Campus Entrance',
    display_order: 9,
  },
  {
    section_folder: 'front-page',
    image_url: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.23.37_38d77657.jpeg',
    caption: 'Hands-On Sensory & Culinary Activity Outdoors',
    display_order: 10,
  },
  {
    section_folder: 'gallery',
    image_url: './assets/images/gallery/celebrations-1.jpg',
    caption: 'Annual Function Stage Performance',
    display_order: 1,
  },
  {
    section_folder: 'gallery',
    image_url: './assets/images/gallery/celebrations-2.jpg',
    caption: 'Cultural Group Showcase',
    display_order: 2,
  },
  {
    section_folder: 'gallery',
    image_url: './assets/images/gallery/celebrations-3.jpg',
    caption: 'Janmashtami Celebration in School Hall',
    display_order: 3,
  },
  {
    section_folder: 'gallery',
    image_url: './assets/images/gallery/active-1.jpg',
    caption: 'Sorting & Motor Readiness Activity',
    display_order: 4,
  },
  {
    section_folder: 'gallery',
    image_url: './assets/images/gallery/active-2.jpg',
    caption: 'Thick Soft Colour & Alphabet Practice',
    display_order: 5,
  },
  {
    section_folder: 'gallery',
    image_url: './assets/images/gallery/active-3-hula-hoops.jpg',
    caption: 'Outdoor Lawn & Movement Games',
    display_order: 6,
  },
  {
    section_folder: 'gallery',
    image_url: './assets/images/gallery/visits-1.jpg',
    caption: 'Jaipur Fire Service Engine Visit',
    display_order: 7,
  },
  {
    section_folder: 'gallery',
    image_url: './assets/images/gallery/visits-2.jpg',
    caption: 'Fire Safety Gear Demonstration',
    display_order: 8,
  },
  {
    section_folder: 'gallery',
    image_url: './assets/images/gallery/visits-3.jpg',
    caption: '108 Emergency Ambulance Orientation',
    display_order: 9,
  },
  {
    section_folder: 'playgroup',
    image_url: './assets/images/classes/class-playgroup.jpg',
    caption: 'Play Group (Phulwari) Classroom & Activity Space',
    display_order: 1,
  },
  {
    section_folder: 'nursery',
    image_url: './assets/images/classes/class-nursery.jpg',
    caption: 'Nursery Pre-Arithmetic & Motor Readiness',
    display_order: 1,
  },
  {
    section_folder: 'kg',
    image_url: './assets/images/classes/class-kg.jpg',
    caption: 'KG Active Learning & Splash Pool Activity',
    display_order: 1,
  },
  {
    section_folder: 'prep',
    image_url: './assets/images/classes/class-prep.jpg',
    caption: 'Prep Classroom Readiness & Craft Work',
    display_order: 1,
  },
  {
    section_folder: 'campus',
    image_url: './assets/images/campus/campus-building-collage.jpg',
    caption: 'Campus Nursery School stone building and outdoor jungle gym and swings',
    display_order: 1,
  },
  {
    section_folder: 'campus',
    image_url: './assets/images/campus/outdoor-hula-hoops.jpg',
    caption: 'Children engaged in outdoor physical play with hula hoops on the school lawn',
    display_order: 2,
  },
  {
    section_folder: 'campus',
    image_url: './assets/images/campus/plantation-garden.jpg',
    caption: 'Children standing beside potted saplings during a campus plantation activity',
    display_order: 3,
  },
  {
    section_folder: 'campus',
    image_url: './assets/images/campus/magnifying-nature.jpg',
    caption: 'Children exploring plants and soil on the campus lawn using magnifying glasses',
    display_order: 4,
  },
];

let dbInstance: Database.Database | null = null;

export function getDb(): Database.Database {
  if (dbInstance) return dbInstance;

  const configuredPath = (process.env.SQLITE_PATH || './data/campus_school.db').trim();
  const primaryPath = path.resolve(process.cwd(), configuredPath);
  let db: Database.Database;
  try {
    fs.mkdirSync(path.dirname(primaryPath), { recursive: true });
    db = new Database(primaryPath);
  } catch {
    const fallbackPath = path.join(os.tmpdir(), 'campus_school.db');
    db = new Database(fallbackPath);
  }
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  db.exec(`
    CREATE TABLE IF NOT EXISTS media_sections (
      slug TEXT PRIMARY KEY,
      label TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS media_photos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      section_folder TEXT NOT NULL,
      image_url TEXT NOT NULL,
      caption TEXT NOT NULL DEFAULT '',
      display_order INTEGER NOT NULL DEFAULT 0,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS idx_media_photos_folder_active
      ON media_photos (section_folder, is_active, display_order, id);

    CREATE TABLE IF NOT EXISTS students_birthdays (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      role_or_class TEXT NOT NULL,
      date_of_birth TEXT NOT NULL,
      photo_url TEXT NOT NULL DEFAULT '',
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS idx_students_birthdays_active_dob
      ON students_birthdays (is_active, date_of_birth);

    CREATE TABLE IF NOT EXISTS admin_credentials (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS app_migrations (
      name TEXT PRIMARY KEY,
      applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const insertSection = db.prepare(
    'INSERT OR IGNORE INTO media_sections (slug, label, description) VALUES (?, ?, ?)'
  );
  const seedSectionsTx = db.transaction(() => {
    for (const sec of DEFAULT_SECTIONS) {
      insertSection.run(sec.slug, sec.label, sec.description);
    }
  });
  seedSectionsTx();

  const existingPhotoCount = db
    .prepare('SELECT COUNT(*) AS count FROM media_photos')
    .get() as { count: number };

  if (existingPhotoCount.count === 0) {
    const insertPhoto = db.prepare(
      'INSERT INTO media_photos (section_folder, image_url, caption, display_order, is_active) VALUES (?, ?, ?, ?, 1)'
    );
    const seedPhotosTx = db.transaction(() => {
      for (const item of INITIAL_MEDIA_SEED) {
        insertPhoto.run(item.section_folder, item.image_url, item.caption, item.display_order);
      }
    });
    seedPhotosTx();
    db.prepare('INSERT OR IGNORE INTO app_migrations (name) VALUES (?)').run('front_page_10_slides_v1');
  } else {
    // Keep previously seeded front-page photos aligned after leadership update
    db.prepare(
      `UPDATE media_photos
       SET image_url = './assets/images/gallery/celebrations-1.jpg',
           caption = 'Annual Function & Cultural Showcase'
       WHERE section_folder = 'front-page'
         AND image_url = './assets/images/hero/annual-function-leadership.jpg'`
    ).run();
    db.prepare(
      `UPDATE media_photos
       SET caption = 'School Building, Jungle Gym & Outdoor Swings'
       WHERE section_folder = 'front-page'
         AND image_url = './assets/images/hero/campus-building-collage.jpg'
         AND caption LIKE '%infrastructure.php%'`
    ).run();
    db.prepare(
      `UPDATE media_photos
       SET caption = 'Open Green Lawn & Outdoor Play Area'
       WHERE section_folder = 'front-page'
         AND image_url = './assets/images/hero/outdoor-hula-hoops.jpg'`
    ).run();

    const migrationDone = db
      .prepare('SELECT 1 FROM app_migrations WHERE name = ?')
      .get('front_page_10_slides_v1');
    if (!migrationDone) {
      const hasUrl = db.prepare(
        'SELECT 1 FROM media_photos WHERE section_folder = ? AND image_url = ?'
      );
      const insertFrontPhoto = db.prepare(
        'INSERT INTO media_photos (section_folder, image_url, caption, display_order, is_active) VALUES (?, ?, ?, ?, 1)'
      );
      const migrateTx = db.transaction(() => {
        for (const item of INITIAL_MEDIA_SEED.filter((s) => s.section_folder === 'front-page')) {
          if (!hasUrl.get(item.section_folder, item.image_url)) {
            insertFrontPhoto.run(item.section_folder, item.image_url, item.caption, item.display_order);
          }
        }
        db.prepare('INSERT OR IGNORE INTO app_migrations (name) VALUES (?)').run('front_page_10_slides_v1');
      });
      migrateTx();
    }
  }

  dbInstance = db;
  return db;
}

export function sanitizeFolderSlug(raw: string): string | null {
  const normalized = raw.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
  if (!normalized || normalized.length > 48) return null;
  if (!/^[a-z0-9][a-z0-9-]*$/.test(normalized)) return null;
  return normalized;
}

export function getServerMonthDay(now = new Date()): {
  mmDd: string;
  isoDate: string;
  formattedDate: string;
} {
  const tz = (process.env.TZ || 'Asia/Kolkata').trim();
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: tz,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(now);
    const year = parts.find((p) => p.type === 'year')?.value ?? String(now.getFullYear());
    const month = parts.find((p) => p.type === 'month')?.value ?? String(now.getMonth() + 1).padStart(2, '0');
    const day = parts.find((p) => p.type === 'day')?.value ?? String(now.getDate()).padStart(2, '0');
    const formattedDate = new Intl.DateTimeFormat('en-IN', {
      timeZone: tz,
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(now);
    return {
      mmDd: `${month}-${day}`,
      isoDate: `${year}-${month}-${day}`,
      formattedDate,
    };
  } catch {
    const year = String(now.getFullYear());
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return {
      mmDd: `${month}-${day}`,
      isoDate: `${year}-${month}-${day}`,
      formattedDate: `${day}-${month}-${year}`,
    };
  }
}

export function normalizeDobString(raw: string): string | null {
  const cleaned = raw.trim();
  // Accept YYYY-MM-DD
  const isoMatch = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/.exec(cleaned);
  if (isoMatch) {
    const [, y, m, d] = isoMatch;
    const mm = Number(m);
    const dd = Number(d);
    if (mm >= 1 && mm <= 12 && dd >= 1 && dd <= 31) {
      return `${y}-${String(mm).padStart(2, '0')}-${String(dd).padStart(2, '0')}`;
    }
    return null;
  }
  // Accept DD-MM-YYYY or DD/MM/YYYY
  const dmyMatch = /^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/.exec(cleaned);
  if (dmyMatch) {
    const [, d, m, y] = dmyMatch;
    const mm = Number(m);
    const dd = Number(d);
    if (mm >= 1 && mm <= 12 && dd >= 1 && dd <= 31) {
      return `${y}-${String(mm).padStart(2, '0')}-${String(dd).padStart(2, '0')}`;
    }
    return null;
  }
  // Accept MM-DD
  const mmddMatch = /^(\d{1,2})[-/](\d{1,2})$/.exec(cleaned);
  if (mmddMatch) {
    const [, m, d] = mmddMatch;
    const mm = Number(m);
    const dd = Number(d);
    if (mm >= 1 && mm <= 12 && dd >= 1 && dd <= 31) {
      return `${String(mm).padStart(2, '0')}-${String(dd).padStart(2, '0')}`;
    }
  }
  return null;
}

export function listAllSections(): MediaSectionRecord[] {
  const db = getDb();
  return db
    .prepare('SELECT slug, label, description, created_at FROM media_sections ORDER BY rowid ASC')
    .all() as MediaSectionRecord[];
}

export function createSection(slug: string, label: string, description: string): MediaSectionRecord {
  const db = getDb();
  db.prepare(
    'INSERT OR IGNORE INTO media_sections (slug, label, description) VALUES (?, ?, ?)'
  ).run(slug, label, description);
  return db
    .prepare('SELECT slug, label, description, created_at FROM media_sections WHERE slug = ?')
    .get(slug) as MediaSectionRecord;
}

export function listMediaPhotos(onlyActive: boolean): MediaPhotoRecord[] {
  const db = getDb();
  if (onlyActive) {
    return db
      .prepare(
        'SELECT id, section_folder, image_url, caption, display_order, is_active, created_at FROM media_photos WHERE is_active = 1 ORDER BY display_order ASC, id DESC'
      )
      .all() as MediaPhotoRecord[];
  }
  return db
    .prepare(
      'SELECT id, section_folder, image_url, caption, display_order, is_active, created_at FROM media_photos ORDER BY section_folder ASC, display_order ASC, id DESC'
    )
    .all() as MediaPhotoRecord[];
}

export function insertMediaPhoto(input: {
  section_folder: string;
  image_url: string;
  caption: string;
  display_order: number;
  is_active: number;
}): MediaPhotoRecord {
  const db = getDb();
  const result = db
    .prepare(
      'INSERT INTO media_photos (section_folder, image_url, caption, display_order, is_active) VALUES (?, ?, ?, ?, ?)'
    )
    .run(
      input.section_folder,
      input.image_url,
      input.caption,
      input.display_order,
      input.is_active ? 1 : 0
    );
  return db
    .prepare(
      'SELECT id, section_folder, image_url, caption, display_order, is_active, created_at FROM media_photos WHERE id = ?'
    )
    .get(result.lastInsertRowid) as MediaPhotoRecord;
}

export function updateMediaPhoto(
  id: number,
  updates: {
    caption?: string;
    display_order?: number;
    is_active?: number;
    section_folder?: string;
  }
): MediaPhotoRecord | null {
  const db = getDb();
  const existing = db
    .prepare(
      'SELECT id, section_folder, image_url, caption, display_order, is_active, created_at FROM media_photos WHERE id = ?'
    )
    .get(id) as MediaPhotoRecord | undefined;
  if (!existing) return null;

  const nextCaption = updates.caption !== undefined ? updates.caption : existing.caption;
  const nextOrder =
    updates.display_order !== undefined ? updates.display_order : existing.display_order;
  const nextActive = updates.is_active !== undefined ? (updates.is_active ? 1 : 0) : existing.is_active;
  const nextFolder =
    updates.section_folder !== undefined ? updates.section_folder : existing.section_folder;

  db.prepare(
    'UPDATE media_photos SET caption = ?, display_order = ?, is_active = ?, section_folder = ? WHERE id = ?'
  ).run(nextCaption, nextOrder, nextActive, nextFolder, id);

  return db
    .prepare(
      'SELECT id, section_folder, image_url, caption, display_order, is_active, created_at FROM media_photos WHERE id = ?'
    )
    .get(id) as MediaPhotoRecord;
}

export function deleteMediaPhoto(id: number): MediaPhotoRecord | null {
  const db = getDb();
  const existing = db
    .prepare(
      'SELECT id, section_folder, image_url, caption, display_order, is_active, created_at FROM media_photos WHERE id = ?'
    )
    .get(id) as MediaPhotoRecord | undefined;
  if (!existing) return null;
  db.prepare('DELETE FROM media_photos WHERE id = ?').run(id);
  return existing;
}

export function getTodaysBirthdays(mmDd?: string): StudentBirthdayRecord[] {
  const db = getDb();
  const targetMmDd = mmDd || getServerMonthDay().mmDd;
  return db
    .prepare(
      `SELECT id, full_name, role_or_class, date_of_birth, photo_url, is_active, created_at
       FROM students_birthdays
       WHERE is_active = 1
         AND (date_of_birth = ? OR substr(date_of_birth, 6, 5) = ?)
       ORDER BY full_name ASC`
    )
    .all(targetMmDd, targetMmDd) as StudentBirthdayRecord[];
}

export function listAllBirthdays(): StudentBirthdayRecord[] {
  const db = getDb();
  return db
    .prepare(
      'SELECT id, full_name, role_or_class, date_of_birth, photo_url, is_active, created_at FROM students_birthdays ORDER BY date_of_birth ASC, full_name ASC'
    )
    .all() as StudentBirthdayRecord[];
}

export function insertBirthday(input: {
  full_name: string;
  role_or_class: string;
  date_of_birth: string;
  photo_url: string;
  is_active: number;
}): StudentBirthdayRecord {
  const db = getDb();
  const res = db
    .prepare(
      'INSERT INTO students_birthdays (full_name, role_or_class, date_of_birth, photo_url, is_active) VALUES (?, ?, ?, ?, ?)'
    )
    .run(
      input.full_name,
      input.role_or_class,
      input.date_of_birth,
      input.photo_url,
      input.is_active ? 1 : 0
    );
  return db
    .prepare(
      'SELECT id, full_name, role_or_class, date_of_birth, photo_url, is_active, created_at FROM students_birthdays WHERE id = ?'
    )
    .get(res.lastInsertRowid) as StudentBirthdayRecord;
}

export function bulkInsertBirthdays(
  rows: {
    full_name: string;
    role_or_class: string;
    date_of_birth: string;
    photo_url: string;
  }[]
): number {
  const db = getDb();
  const stmt = db.prepare(
    'INSERT INTO students_birthdays (full_name, role_or_class, date_of_birth, photo_url, is_active) VALUES (?, ?, ?, ?, 1)'
  );
  const tx = db.transaction(() => {
    let inserted = 0;
    for (const row of rows) {
      stmt.run(row.full_name, row.role_or_class, row.date_of_birth, row.photo_url);
      inserted += 1;
    }
    return inserted;
  });
  return tx();
}

export function updateBirthday(
  id: number,
  updates: {
    full_name?: string;
    role_or_class?: string;
    date_of_birth?: string;
    photo_url?: string;
    is_active?: number;
  }
): StudentBirthdayRecord | null {
  const db = getDb();
  const existing = db
    .prepare(
      'SELECT id, full_name, role_or_class, date_of_birth, photo_url, is_active, created_at FROM students_birthdays WHERE id = ?'
    )
    .get(id) as StudentBirthdayRecord | undefined;
  if (!existing) return null;

  const nextName = updates.full_name !== undefined ? updates.full_name : existing.full_name;
  const nextRole = updates.role_or_class !== undefined ? updates.role_or_class : existing.role_or_class;
  const nextDob = updates.date_of_birth !== undefined ? updates.date_of_birth : existing.date_of_birth;
  const nextPhoto = updates.photo_url !== undefined ? updates.photo_url : existing.photo_url;
  const nextActive = updates.is_active !== undefined ? (updates.is_active ? 1 : 0) : existing.is_active;

  db.prepare(
    'UPDATE students_birthdays SET full_name = ?, role_or_class = ?, date_of_birth = ?, photo_url = ?, is_active = ? WHERE id = ?'
  ).run(nextName, nextRole, nextDob, nextPhoto, nextActive, id);

  return db
    .prepare(
      'SELECT id, full_name, role_or_class, date_of_birth, photo_url, is_active, created_at FROM students_birthdays WHERE id = ?'
    )
    .get(id) as StudentBirthdayRecord;
}

export function deleteBirthday(id: number): boolean {
  const db = getDb();
  const res = db.prepare('DELETE FROM students_birthdays WHERE id = ?').run(id);
  return res.changes > 0;
}
