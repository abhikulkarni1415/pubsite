-- ─────────────────────────────────────────────────────────────────────────────
--  B2BReports – Supabase Row Level Security (RLS) Policies
--  Equivalent of Firebase Storage Rules for Supabase Storage.
--
--  Run this SQL in: Supabase Dashboard → SQL Editor
--
--  Steps before running:
--    1. Create bucket:  Storage → New Bucket → Name: "b2breports-assets" → Public: ON
--    2. Run this SQL script
-- ─────────────────────────────────────────────────────────────────────────────


-- ── 1. Public READ  ──────────────────────────────────────────────────────────
--  Anyone (including anonymous visitors) can download/view files from
--  the b2breports-assets bucket (cover images, logos, PDFs).

CREATE POLICY "b2b_public_read"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'b2breports-assets');


-- ── 3. Client UPLOAD (anon or authenticated)  ───────────────────────────────
--  Allows uploads from browser clients using the anon key.
--  If you later add Supabase Auth or JWT bridging, tighten this to authenticated.
--  File path format: {type}/{folder}/{uid}-{timestamp}.{ext}
--  The uid segment in the path lets us scope delete/update to the owner.

CREATE POLICY "b2b_client_upload"
  ON storage.objects
  FOR INSERT
  WITH CHECK (
    bucket_id = 'b2breports-assets'
    AND auth.role() IN ('authenticated', 'anon')
  );


-- ── 4. Owner UPDATE  ─────────────────────────────────────────────────────────
--  A user can only update (overwrite) files they uploaded.
--  Path convention:  {type}/{folder}/{uid}-{timestamp}.{ext}
--  We extract the uid prefix from the filename segment.

CREATE POLICY "b2b_owner_update"
  ON storage.objects
  FOR UPDATE
  USING (
    bucket_id = 'b2breports-assets'
    AND auth.role() = 'authenticated'
    AND (storage.filename(name) LIKE (auth.uid() || '-%'))
  );


-- ── 5. Owner DELETE  ─────────────────────────────────────────────────────────
--  A user can only delete files they uploaded (same uid-prefix convention).

CREATE POLICY "b2b_owner_delete"
  ON storage.objects
  FOR DELETE
  USING (
    bucket_id = 'b2breports-assets'
    AND auth.role() = 'authenticated'
    AND (storage.filename(name) LIKE (auth.uid() || '-%'))
  );


-- ─────────────────────────────────────────────────────────────────────────────
--  NOTES
-- ─────────────────────────────────────────────────────────────────────────────
--
--  Upload path used in fileStorage.js:
--    {type}/covers/{uid}-{timestamp}.{ext}   ← cover images
--    {type}/logos/{uid}-{timestamp}.{ext}    ← company logos
--    {type}/pdfs/{uid}-{timestamp}.{ext}     ← PDF / eBook files
--
--  The uid is the Firebase Auth UID forwarded as the Supabase JWT subject.
--  Alternatively, if you use Supabase Auth, replace auth.uid() accordingly.
--
--  To verify policies are active:
--    SELECT * FROM pg_policies WHERE tablename = 'objects';
-- ─────────────────────────────────────────────────────────────────────────────
