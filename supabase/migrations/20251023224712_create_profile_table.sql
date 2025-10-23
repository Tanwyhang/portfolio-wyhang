
CREATE TABLE profile (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  name VARCHAR(255),
  title VARCHAR(255),
  bio TEXT,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE
);

ALTER TABLE profile ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access" ON profile
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert their own profile" ON profile
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Authenticated users can update their own profile" ON profile
  FOR UPDATE USING (auth.uid() = user_id);
