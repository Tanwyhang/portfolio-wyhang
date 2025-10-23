
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access" ON projects
  FOR SELECT USING (true);