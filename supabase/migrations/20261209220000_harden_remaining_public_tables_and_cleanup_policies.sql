-- ==============================================================================
-- Forward-only migration: Harden all remaining public tables, eliminate
-- anon-writable permissive policies (including public.events), clean up
-- redundant legacy RLS policies (resolving multiple_permissive_policies and
-- auth_rls_initplan advisories), and drop 2 exact duplicate indexes.
--
-- Security Model:
--   Tier 2 (Read-only public catalog — 6 tables):
--     vocabulary, items, classrooms, stages, schools, cards
--     -> ENABLE RLS, REVOKE ALL from PUBLIC/anon/authenticated,
--        GRANT SELECT to anon/authenticated, GRANT ALL to service_role,
--        single clean SELECT-only policy.
--
--   Tier 1 (Server-only — ALL other public base tables, including public.events):
--     -> ENABLE RLS, REVOKE ALL from PUBLIC/anon/authenticated,
--        GRANT ALL to service_role, drop stale permissive/auth.uid() policies.
--        (All access goes through authenticated Next.js APIs / Server Actions
--         using supabaseAdmin / service_role.)
--
-- IMPORTANT DEPLOYMENT ORDER:
--   Deploy the application release that routes /events, EventAnalyticsTab,
--   StudyCamp buffs, Dashboard inbox/quests, and legacy Verb Master/Christmas
--   pages through authenticated server routes BEFORE applying this migration.
-- ==============================================================================

BEGIN;

DO $$
DECLARE
  v_readonly_tables text[] := ARRAY[
    'vocabulary',
    'items',
    'classrooms',
    'stages',
    'schools',
    'cards'
  ];
  v_tbl record;
  v_pol record;
BEGIN
  -- 1. Drop stale policies and enforce clean single SELECT-only policy on Tier 2 catalog tables
  FOR v_tbl IN
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
      AND table_type = 'BASE TABLE'
      AND table_name = ANY(v_readonly_tables)
  LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', v_tbl.table_name);
    EXECUTE format('REVOKE ALL ON public.%I FROM PUBLIC, anon, authenticated;', v_tbl.table_name);
    EXECUTE format('GRANT SELECT ON public.%I TO anon, authenticated;', v_tbl.table_name);
    EXECUTE format('GRANT ALL ON public.%I TO service_role;', v_tbl.table_name);

    FOR v_pol IN
      SELECT policyname
      FROM pg_policies
      WHERE schemaname = 'public'
        AND tablename = v_tbl.table_name
    LOOP
      EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I;', v_pol.policyname, v_tbl.table_name);
    END LOOP;

    EXECUTE format(
      'CREATE POLICY %I ON public.%I FOR SELECT TO anon, authenticated USING (true);',
      'Read-only catalog access on ' || v_tbl.table_name,
      v_tbl.table_name
    );
  END LOOP;

  -- 2. Lock ALL other public base tables to Tier 1 (server-only) and remove stale policies
  FOR v_tbl IN
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
      AND table_type = 'BASE TABLE'
      AND NOT (table_name = ANY(v_readonly_tables))
  LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', v_tbl.table_name);
    EXECUTE format('REVOKE ALL ON public.%I FROM PUBLIC, anon, authenticated;', v_tbl.table_name);
    EXECUTE format('GRANT ALL ON public.%I TO service_role;', v_tbl.table_name);

    FOR v_pol IN
      SELECT policyname
      FROM pg_policies
      WHERE schemaname = 'public'
        AND tablename = v_tbl.table_name
    LOOP
      EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I;', v_pol.policyname, v_tbl.table_name);
    END LOOP;
  END LOOP;
END $$;

-- 3. Drop exact duplicate indexes flagged by Supabase Performance Advisor
DROP INDEX IF EXISTS public.idx_ssp_stage_map;
DROP INDEX IF EXISTS public.review_words_due_idx;

COMMIT;
