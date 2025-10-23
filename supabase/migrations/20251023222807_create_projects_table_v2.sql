CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  github_url VARCHAR(255),
  live_url VARCHAR(255),
  image_url VARCHAR(255),
  technologies TEXT[]
);
