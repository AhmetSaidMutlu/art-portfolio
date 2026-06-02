-- Portfolio Database Schema
-- Run this file to create all necessary tables

-- Profile table (single row)
CREATE TABLE IF NOT EXISTS profile (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL DEFAULT '',
  title VARCHAR(255) DEFAULT '',
  image_url VARCHAR(500) DEFAULT '',
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Contact table (single row)
CREATE TABLE IF NOT EXISTS contact (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) DEFAULT '',
  location VARCHAR(255) DEFAULT '',
  instagram_url VARCHAR(500) DEFAULT '',
  linkedin_url VARCHAR(500) DEFAULT '',
  behance_url VARCHAR(500) DEFAULT '',
  dribbble_url VARCHAR(500) DEFAULT '',
  updated_at TIMESTAMP DEFAULT NOW()
);

-- About table (single row)
CREATE TABLE IF NOT EXISTS about (
  id SERIAL PRIMARY KEY,
  bio TEXT DEFAULT '',
  years_experience VARCHAR(50) DEFAULT '',
  projects_completed VARCHAR(50) DEFAULT '',
  awards_won VARCHAR(50) DEFAULT '',
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  cover_image VARCHAR(500) DEFAULT '',
  year VARCHAR(10) DEFAULT '',
  location VARCHAR(255) DEFAULT '',
  category VARCHAR(100) DEFAULT '',
  area VARCHAR(50) DEFAULT '',
  description TEXT DEFAULT '',
  details TEXT DEFAULT '',
  gallery TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_projects_is_active ON projects(is_active);
CREATE INDEX IF NOT EXISTS idx_projects_sort_order ON projects(sort_order);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for auto-updating updated_at
DROP TRIGGER IF EXISTS update_profile_updated_at ON profile;
CREATE TRIGGER update_profile_updated_at
    BEFORE UPDATE ON profile
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_contact_updated_at ON contact;
CREATE TRIGGER update_contact_updated_at
    BEFORE UPDATE ON contact
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_about_updated_at ON about;
CREATE TRIGGER update_about_updated_at
    BEFORE UPDATE ON about
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_projects_updated_at ON projects;
CREATE TRIGGER update_projects_updated_at
    BEFORE UPDATE ON projects
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
