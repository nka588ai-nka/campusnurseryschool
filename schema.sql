-- =============================================================================
-- Campus Nursery School — Database Schema (SQLite default + MySQL/PostgreSQL DDL)
-- =============================================================================

-- 1. Folder / Section Categories for Periodic Photo Management
CREATE TABLE IF NOT EXISTS media_sections (
  slug TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 2. Periodic Photo Records (front-page, gallery, nursery, playgroup, kg, prep, campus, custom)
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

-- 3. Automated Daily Birthday Wishes Table
CREATE TABLE IF NOT EXISTS students_birthdays (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  full_name TEXT NOT NULL,
  role_or_class TEXT NOT NULL,
  date_of_birth TEXT NOT NULL, -- YYYY-MM-DD (or MM-DD)
  photo_url TEXT NOT NULL DEFAULT '',
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_students_birthdays_active_dob
  ON students_birthdays (is_active, date_of_birth);

-- 4. Server-Side Admin Credential Store (used only when ADMIN_PASSWORD env var is unset)
CREATE TABLE IF NOT EXISTS admin_credentials (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- =============================================================================
-- Optional MySQL 8+ Equivalent Reference (if migrating from SQLite)
-- =============================================================================
-- CREATE TABLE media_sections (
--   slug VARCHAR(64) PRIMARY KEY,
--   label VARCHAR(120) NOT NULL,
--   description VARCHAR(255) NOT NULL DEFAULT '',
--   created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
-- );
--
-- CREATE TABLE media_photos (
--   id INT AUTO_INCREMENT PRIMARY KEY,
--   section_folder VARCHAR(64) NOT NULL,
--   image_url VARCHAR(512) NOT NULL,
--   caption VARCHAR(255) NOT NULL DEFAULT '',
--   display_order INT NOT NULL DEFAULT 0,
--   is_active TINYINT(1) NOT NULL DEFAULT 1,
--   created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
--   INDEX idx_media_folder_active (section_folder, is_active, display_order)
-- );
--
-- CREATE TABLE students_birthdays (
--   id INT AUTO_INCREMENT PRIMARY KEY,
--   full_name VARCHAR(160) NOT NULL,
--   role_or_class VARCHAR(120) NOT NULL,
--   date_of_birth VARCHAR(16) NOT NULL,
--   photo_url VARCHAR(512) NOT NULL DEFAULT '',
--   is_active TINYINT(1) NOT NULL DEFAULT 1,
--   created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
--   INDEX idx_birthdays_active_dob (is_active, date_of_birth)
-- );
