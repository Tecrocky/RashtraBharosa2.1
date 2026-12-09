-- ============================================================================
-- RASHTRA BHAROSA GROUP — HARDENED SUPABASE RLS SECURITY MIGRATION
-- Run this in Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Ensure existing authenticated administrator is registered in admin_profiles
INSERT INTO public.admin_profiles (user_id, email, full_name, role, designation, department)
SELECT id, email, 'Rashtra Bharosa Group Secretariat', 'Super Admin', 'Executive Administrator', 'Directorate General'
FROM auth.users
WHERE email = 'rashtrabharosagroup@gmail.com'
ON CONFLICT (email) DO UPDATE
SET user_id = EXCLUDED.user_id,
    role = 'Super Admin';

-- 2. Drop all overly permissive policies across public schema tables
DO $$
DECLARE
  pol RECORD;
BEGIN
  FOR pol IN
    SELECT schemaname, tablename, policyname
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename IN (
        'admin_profiles', 'articles', 'bids', 'candidate_applications',
        'email_notifications_log', 'inquiries', 'jobs', 'media_assets',
        'media_posts', 'news', 'projects', 'suppliers', 'tenders',
        'tender_applications', 'career_applications', 'media_coverage'
      )
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON %I.%I', pol.policyname, pol.schemaname, pol.tablename);
  END LOOP;
END $$;

-- 3. Admin Profiles: Authenticated users can ONLY read their own admin record
CREATE POLICY "Admins read own profile"
  ON public.admin_profiles
  FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

-- 4. Public Content Tables: Read-only for public (published/active rows); Write strictly for verified Admins
CREATE POLICY "Public read published articles"
  ON public.articles FOR SELECT TO anon, authenticated
  USING (status = 'Published' OR EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())));

CREATE POLICY "Admins manage articles"
  ON public.articles FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())));

CREATE POLICY "Public read published news"
  ON public.news FOR SELECT TO anon, authenticated
  USING (status = 'Published' OR EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())));

CREATE POLICY "Admins manage news"
  ON public.news FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())));

CREATE POLICY "Public read published media_posts"
  ON public.media_posts FOR SELECT TO anon, authenticated
  USING (status = 'Published' OR EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())));

CREATE POLICY "Admins manage media_posts"
  ON public.media_posts FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())));

CREATE POLICY "Public read media_assets"
  ON public.media_assets FOR SELECT TO anon, authenticated
  USING (true);

CREATE POLICY "Admins manage media_assets"
  ON public.media_assets FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())));

CREATE POLICY "Public read published tenders"
  ON public.tenders FOR SELECT TO anon, authenticated
  USING (status IN ('Active', 'Closed') OR EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())));

CREATE POLICY "Admins manage tenders"
  ON public.tenders FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())));

CREATE POLICY "Public read active jobs"
  ON public.jobs FOR SELECT TO anon, authenticated
  USING (status IN ('Active', 'Closed') OR EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())));

CREATE POLICY "Admins manage jobs"
  ON public.jobs FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())));

CREATE POLICY "Public read projects"
  ON public.projects FOR SELECT TO anon, authenticated
  USING (true);

CREATE POLICY "Admins manage projects"
  ON public.projects FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())));

-- 5. Sensitive PII & Submission Tables: Public INSERT only; Admin-only SELECT/UPDATE/DELETE
CREATE POLICY "Public submit inquiry"
  ON public.inquiries FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins manage inquiries"
  ON public.inquiries FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())));

CREATE POLICY "Public submit candidate application"
  ON public.candidate_applications FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins manage candidate applications"
  ON public.candidate_applications FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())));

CREATE POLICY "Public submit bid"
  ON public.bids FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins manage bids"
  ON public.bids FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())));

CREATE POLICY "Public submit supplier registration"
  ON public.suppliers FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins manage suppliers"
  ON public.suppliers FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())));

CREATE POLICY "Public log outbound notification"
  ON public.email_notifications_log FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins manage notification logs"
  ON public.email_notifications_log FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_profiles ap WHERE ap.user_id = (SELECT auth.uid())));

-- 6. Fix Supabase Security Advisor function warnings
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public' AND p.proname = 'generate_rbg_reference_id'
  ) THEN
    ALTER FUNCTION public.generate_rbg_reference_id(text, text) SET search_path = public, pg_temp;
  END IF;

  IF EXISTS (
    SELECT 1 FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public' AND p.proname = 'rls_auto_enable'
  ) THEN
    REVOKE ALL ON FUNCTION public.rls_auto_enable() FROM PUBLIC, anon, authenticated;
  END IF;
END $$;
