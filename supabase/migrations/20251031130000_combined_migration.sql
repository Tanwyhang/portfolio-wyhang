CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  github_url VARCHAR(255),
  live_url VARCHAR(255),
  image_url VARCHAR(255),
  technologies TEXT[]
);
DO $$
BEGIN
  ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
EXCEPTION
  WHEN duplicate_object THEN
    -- RLS is already enabled, ignore
END;
$$;
DROP POLICY IF EXISTS "Allow public read access" ON projects;
CREATE POLICY "Allow public read access" ON projects
  FOR SELECT USING (true);
DO $$
BEGIN
  ALTER TABLE projects ADD COLUMN user_id UUID REFERENCES auth.users(id);
EXCEPTION
  WHEN duplicate_column THEN
    -- column already exists, ignore
END;
$$;
DROP POLICY IF EXISTS "Authenticated users can insert projects" ON projects;
CREATE POLICY "Authenticated users can insert projects" ON projects
  FOR INSERT WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Authenticated users can update their own projects" ON projects;
CREATE POLICY "Authenticated users can update their own projects" ON projects
  FOR UPDATE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Authenticated users can delete their own projects" ON projects;
CREATE POLICY "Authenticated users can delete their own projects" ON projects
  FOR DELETE USING (auth.uid() = user_id);
CREATE TABLE IF NOT EXISTS profile (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  name VARCHAR(255),
  title VARCHAR(255),
  bio TEXT,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE
);
DO $$
BEGIN
  ALTER TABLE profile ENABLE ROW LEVEL SECURITY;
EXCEPTION
  WHEN duplicate_object THEN
    -- RLS is already enabled, ignore
END;
$$;
DROP POLICY IF EXISTS "Allow public read access" ON profile;
CREATE POLICY "Allow public read access" ON profile
  FOR SELECT USING (true);
DROP POLICY IF EXISTS "Authenticated users can insert their own profile" ON profile;
CREATE POLICY "Authenticated users can insert their own profile" ON profile
  FOR INSERT WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Authenticated users can update their own profile" ON profile;
CREATE POLICY "Authenticated users can update their own profile" ON profile
  FOR UPDATE USING (auth.uid() = user_id);
DO $$
BEGIN
  ALTER TABLE profile ADD COLUMN github_url TEXT;
EXCEPTION
  WHEN duplicate_column THEN
    -- column already exists, ignore
END;
$$;
DO $$
BEGIN
  ALTER TABLE profile ADD COLUMN linkedin_url TEXT;
EXCEPTION
  WHEN duplicate_column THEN
    -- column already exists, ignore
END;
$$;
DO $$
BEGIN
  ALTER TABLE profile DROP COLUMN IF EXISTS linkedin_url;
END;
$$;
CREATE TABLE IF NOT EXISTS commits (
  id SERIAL PRIMARY KEY,
  date TIMESTAMP NOT NULL,
  message TEXT NOT NULL,
  author TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS languages (
  id SERIAL PRIMARY KEY,
  language TEXT NOT NULL,
  bytes INTEGER NOT NULL
);
