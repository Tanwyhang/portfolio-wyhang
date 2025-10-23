
ALTER TABLE projects ADD COLUMN user_id UUID REFERENCES auth.users(id);

CREATE POLICY "Authenticated users can insert projects" ON projects
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Authenticated users can update their own projects" ON projects
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Authenticated users can delete their own projects" ON projects
  FOR DELETE USING (auth.uid() = user_id);
