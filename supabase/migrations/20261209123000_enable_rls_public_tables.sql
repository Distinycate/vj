-- ==============================================================================
-- Forward-only migration: Enable Row-Level Security (RLS) on public tables
-- Fixes ALL 15 Supabase Security Advisor CRITICAL alerts (rls_disabled_in_public)
-- observed on project ljgpljhszzlneawwpcwt, plus Team Battle & server-only tables.
--
-- Security Tiers:
--   Tier 1 (Server-only / No browser access):
--     ENABLE RLS + REVOKE ALL FROM PUBLIC, anon, authenticated + GRANT ALL TO service_role
--     Includes: assignment_progress, assignments, boss_stages, goals,
--     intervention_alerts, reflections, spaced_repetition, vocabulary_categories,
--     wrong_words, student_inventory, item_usage_logs, user_review_words,
--     Team Battle tables, and sensitive core tables.
--
--   Tier 2 (Public read-only catalog / metadata tables):
--     ENABLE RLS + SELECT-only policy for anon, authenticated (ZERO write/delete)
--     Includes: vocabulary, items, classrooms, stages.
--
-- Preserves all existing student scores, progress, balances, and history.
-- ==============================================================================

BEGIN;

-- ============================================================================
-- TIER 1: Server-only tables (zero direct browser access)
-- ============================================================================
ALTER TABLE IF EXISTS public.teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.team_score_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.team_battle_seasons ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Temp read-only teams for legacy main" ON public.teams;
DROP POLICY IF EXISTS "Temp read-only team_members for legacy main" ON public.team_members;
DROP POLICY IF EXISTS "Temp read-only team_score_events for legacy main" ON public.team_score_events;
DROP POLICY IF EXISTS "Temp read-only team_battle_seasons for legacy main" ON public.team_battle_seasons;

DO $$
DECLARE
  v_server_only_tables text[] := ARRAY[
    -- 9 live unprotected tables confirmed unused by browser client
    'assignment_progress',
    'assignments',
    'boss_stages',
    'goals',
    'intervention_alerts',
    'reflections',
    'spaced_repetition',
    'vocabulary_categories',
    'wrong_words',
    -- Gameplay inventory & SRS review tables (served via /api/student/inventory & /api/student/review-words)
    'student_inventory',
    'item_usage_logs',
    'user_review_words',
    -- Team Battle (served via /api/team-battle/*)
    'teams',
    'team_members',
    'team_score_events',
    'team_battle_seasons',
    -- Core sensitive server-only tables
    'students',
    'teachers',
    'user_sessions',
    'learning_paths',
    'analytics_summary',
    'card_inventory',
    'card_admin_actions',
    'card_logs',
    'card_notifications',
    'card_transactions',
    'gacha_pulls',
    'economy_transactions',
    'coins_transactions',
    'shop_purchases',
    'stage_attempts',
    'attempts',
    'attempt_hint_events',
    'student_stage_progress',
    'stage_results',
    'pre_tests',
    'post_tests',
    'live_game_answers',
    'live_game_powerups',
    'remedial_stage_submissions',
    'event_runs',
    'season_reward_distributions',
    'learning_campaign_archives',
    'learning_campaign_resets',
    'semester_campaign_archives',
    'semester_campaign_resets',
    'audit_logs'
  ];
  v_table text;
BEGIN
  FOREACH v_table IN ARRAY v_server_only_tables LOOP
    IF EXISTS (
      SELECT 1
      FROM information_schema.tables
      WHERE table_schema = 'public'
        AND table_name = v_table
        AND table_type = 'BASE TABLE'
    ) THEN
      EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', v_table);
      EXECUTE format('REVOKE ALL ON public.%I FROM PUBLIC, anon, authenticated;', v_table);
      EXECUTE format('GRANT ALL ON public.%I TO service_role;', v_table);
    END IF;
  END LOOP;
END $$;

-- ============================================================================
-- TIER 2: Read-only catalog tables (SELECT only; block INSERT/UPDATE/DELETE)
-- ============================================================================
DO $$
DECLARE
  v_readonly_tables text[] := ARRAY['vocabulary', 'items', 'classrooms', 'stages'];
  v_table text;
BEGIN
  FOREACH v_table IN ARRAY v_readonly_tables LOOP
    IF EXISTS (
      SELECT 1
      FROM information_schema.tables
      WHERE table_schema = 'public'
        AND table_name = v_table
        AND table_type = 'BASE TABLE'
    ) THEN
      EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', v_table);
      EXECUTE format('REVOKE ALL ON public.%I FROM PUBLIC, anon, authenticated;', v_table);
      EXECUTE format('GRANT SELECT ON public.%I TO anon, authenticated;', v_table);
      EXECUTE format('GRANT ALL ON public.%I TO service_role;', v_table);
      EXECUTE format('DROP POLICY IF EXISTS "Read-only catalog access on %s" ON public.%I;', v_table, v_table);
      EXECUTE format(
        'CREATE POLICY "Read-only catalog access on %s" ON public.%I FOR SELECT TO anon, authenticated USING (true);',
        v_table,
        v_table
      );
    END IF;
  END LOOP;
END $$;

-- ============================================================================
-- CLEANUP: Drop any legacy permissive browser policies on newly locked Tier 1 tables
-- (Idempotent in case an earlier draft of this migration was applied.)
-- ============================================================================
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'student_inventory' AND table_type = 'BASE TABLE') THEN
    DROP POLICY IF EXISTS "Legacy browser read student_inventory" ON public.student_inventory;
    DROP POLICY IF EXISTS "Legacy browser consume student_inventory update" ON public.student_inventory;
    DROP POLICY IF EXISTS "Legacy browser consume student_inventory delete" ON public.student_inventory;
  END IF;

  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'item_usage_logs' AND table_type = 'BASE TABLE') THEN
    DROP POLICY IF EXISTS "Legacy browser insert item_usage_logs" ON public.item_usage_logs;
  END IF;

  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'user_review_words' AND table_type = 'BASE TABLE') THEN
    DROP POLICY IF EXISTS "Allow public access for user_review_words" ON public.user_review_words;
    DROP POLICY IF EXISTS "Legacy browser read user_review_words" ON public.user_review_words;
    DROP POLICY IF EXISTS "Legacy browser update user_review_words" ON public.user_review_words;
  END IF;
END $$;

COMMIT;
