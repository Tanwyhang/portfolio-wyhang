DO $$
BEGIN
  ALTER TABLE commits ENABLE ROW LEVEL SECURITY;
EXCEPTION
  WHEN duplicate_object THEN
    -- RLS is already enabled, ignore
END;
$$;
DROP POLICY IF EXISTS "Allow public read access" ON commits;
CREATE POLICY "Allow public read access" ON commits
  FOR SELECT USING (true);
DO $$
BEGIN
  ALTER TABLE languages ENABLE ROW LEVEL SECURITY;
EXCEPTION
  WHEN duplicate_object THEN
    -- RLS is already enabled, ignore
END;
$$;
DROP POLICY IF EXISTS "Allow public read access" ON languages;
CREATE POLICY "Allow public read access" ON languages
  FOR SELECT USING (true);
